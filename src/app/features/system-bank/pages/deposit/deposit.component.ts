import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Conta } from '../../../../core/models/account.model';
import { Movimentacao } from '../../../../core/models/transaction.model';
import { OperationFormComponent, OperationFormValues } from '../../components/operation-form/operation-form.component';
import { QuickActionType } from '../../components/quick-actions/quick-actions.component';
import { OperationContainerComponent } from '../../containers/operation-container/operation-container.component';
import { AccountService } from '../../services/account.service';
import { TransactionService } from '../../services/transaction.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-deposit',
  standalone: true,
  imports: [OperationContainerComponent, OperationFormComponent, ModalComponent],
  templateUrl: './deposit.component.html',
})
export class DepositComponent {
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly accounts = signal<Conta[]>([]);
  readonly selectedAccount = signal<Conta | null>(null);
  readonly accountMovements = signal<Movimentacao[]>([]);
  readonly selectedAction = signal<QuickActionType | null>('deposito');
  readonly isSubmitting = signal(false);
  readonly isModalOpen = signal(false);

  constructor() {
    const action = this.route.snapshot.queryParamMap.get('action') as QuickActionType | null;
    if (action && ['deposito', 'saque', 'transferencia', 'pagamento'].includes(action)) {
      this.selectedAction.set(action);
    }

    this.loadAccounts();
  }

  onAccountSelected(account: Conta): void {
    this.selectedAccount.set(account);
    this.loadMovements(account.id);

    if (this.selectedAction()) {
      this.isModalOpen.set(true);
    }
  }

  onQuickAction(action: QuickActionType): void {
    this.selectedAction.set(action);
    this.isModalOpen.set(true);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { action },
      queryParamsHandling: 'merge',
    });
  }

  onSubmitOperation(values: OperationFormValues): void {
    const account = this.selectedAccount();

    if (!account) {
      this.closeModal();
      return;
    }

    const amount = Number(values.amount ?? 0);
    if (!amount || amount <= 0) {
      this.isSubmitting.set(false);
      this.closeModal();
      return;
    }

    this.isSubmitting.set(true);

    const destinationAccountId = this.resolveDestinationAccount(values.destination);
    const operation$ =
      values.operationType === 'transferencia' && destinationAccountId
        ? forkJoin({
            source: this.accountService.applyOperation(account.id, 'transferencia', amount),
            destination: this.accountService.applyIncomingTransfer(destinationAccountId, amount),
            moves: this.transactionService.registerOperation(
              account.id,
              values.operationType,
              amount,
              values.description,
              destinationAccountId,
            ),
          })
        : forkJoin({
            source: this.accountService.applyOperation(account.id, values.operationType, amount),
            moves: this.transactionService.registerOperation(
              account.id,
              values.operationType,
              amount,
              values.description,
            ),
          });

    operation$.subscribe({
      next: () => {
        this.loadAccounts();
        this.isSubmitting.set(false);
        this.closeModal();
      },
      error: () => {
        this.accountMovements.set([]);
        this.isSubmitting.set(false);
        this.closeModal();
      },
    });

    if (values.operationType !== 'transferencia' && values.destination) {
      this.selectedAction.set('deposito');
    }
  }

  onCancelOperation(): void {
    this.closeModal();
  }

  closeModal(): void {
    this.isSubmitting.set(false);
    this.isModalOpen.set(false);
    this.selectedAction.set('deposito');
  }

  private loadAccounts(): void {
    this.loading.set(true);

    this.accountService.getContas().subscribe({
      next: (accounts) => {
        this.accounts.set(accounts);

        if (accounts.length > 0) {
          const first = accounts[0];
          this.selectedAccount.set(first);
          this.loadMovements(first.id);
        } else {
          this.selectedAccount.set(null);
          this.accountMovements.set([]);
        }

        this.loading.set(false);
      },
      error: () => {
        this.accounts.set([]);
        this.selectedAccount.set(null);
        this.accountMovements.set([]);
        this.loading.set(false);
      },
    });
  }

  private loadMovements(accountId: string): void {
    this.transactionService.getMovimentacoesPorConta(accountId).subscribe({
      next: (movements) => this.accountMovements.set(movements),
      error: () => this.accountMovements.set([]),
    });
  }

  private resolveDestinationAccount(destination?: string): string | undefined {
    const normalized = destination?.trim();

    if (!normalized) {
      return undefined;
    }

    const matched = this.accounts().find(
      (account) =>
        account.id === normalized ||
        account.numeroConta === normalized ||
        account.nomeTitular.toLowerCase().includes(normalized.toLowerCase()) ||
        account.chavesPix.some((pix) => pix.toLowerCase().includes(normalized.toLowerCase())),
    );

    return matched?.id;
  }
}
