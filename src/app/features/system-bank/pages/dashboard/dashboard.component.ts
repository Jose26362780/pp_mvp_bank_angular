import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';

import { Conta } from '../../../../core/models/account.model';
import { Movimentacao } from '../../../../core/models/transaction.model';
import { OperationFormComponent, OperationFormValues } from '../../components/operation-form/operation-form.component';
import { QuickActionType } from '../../components/quick-actions/quick-actions.component';
import { DashboardContainerComponent } from '../../containers/dashboard-container/dashboard-container.component';
import { AccountService } from '../../services/account.service';
import { TransactionService } from '../../services/transaction.service';
import { ModalComponent } from '../../../../shared/components/modal/modal.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [DashboardContainerComponent, OperationFormComponent, ModalComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  private readonly accountService = inject(AccountService);
  private readonly transactionService = inject(TransactionService);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly accounts = signal<Conta[]>([]);
  readonly selectedAccount = signal<Conta | null>(null);
  readonly accountMovements = signal<Movimentacao[]>([]);
  readonly activeAction = signal<QuickActionType | null>(null);
  readonly isOperationModalOpen = signal(false);
  readonly isSubmitting = signal(false);

  readonly modalTitle = computed(() => {
    const action = this.activeAction();

    const labels: Record<QuickActionType, string> = {
      deposito: 'Depósito',
      saque: 'Saque',
      transferencia: 'Transferência',
      pagamento: 'Pagamento',
    };

    return this.selectedAccount() ? `${labels[action ?? 'deposito']} em conta` : 'Nova operação';
  });

  readonly summaryLabel = computed(() => {
    const selected = this.selectedAccount();

    return selected ? `Resumo da conta ${selected.numeroConta}` : 'Nenhuma conta selecionada';
  });

  constructor() {
    this.loadAccounts();
  }

  onAccountSelected(account: Conta): void {
    this.selectedAccount.set(account);

    if (this.activeAction()) {
      this.isOperationModalOpen.set(true);
    } else {
      this.activeAction.set(null);
    }

    this.loadMovements(account.id);
  }

  onQuickAction(action: QuickActionType): void {
    this.activeAction.set(action);
    this.isOperationModalOpen.set(true);
  }

  onOperationSubmit(values: OperationFormValues): void {
    const currentAccount = this.selectedAccount();

    if (!currentAccount) {
      this.closeOperationModal();
      return;
    }

    const amount = Number(values.amount ?? 0);
    const destinationAccountId = this.resolveDestinationAccount(values.destination);

    if (!amount || amount <= 0) {
      this.isSubmitting.set(false);
      this.closeOperationModal();
      return;
    }

    this.isSubmitting.set(true);

    const sourceOperation$ = this.accountService.applyOperation(
      currentAccount.id,
      values.operationType,
      amount,
    );

    const transferFlow$ = values.operationType === 'transferencia' && destinationAccountId
      ? forkJoin({
          source: sourceOperation$,
          destination: this.accountService.applyIncomingTransfer(destinationAccountId, amount),
          movements: this.transactionService.registerOperation(
            currentAccount.id,
            values.operationType,
            amount,
            values.description,
            destinationAccountId,
          ),
        })
      : forkJoin({
          source: sourceOperation$,
          movements: this.transactionService.registerOperation(
            currentAccount.id,
            values.operationType,
            amount,
            values.description,
          ),
        });

    transferFlow$.subscribe({
      next: () => {
        this.loadAccounts();
        this.closeOperationModal();
      },
      error: () => {
        this.accountMovements.set([]);
        this.isSubmitting.set(false);
        this.closeOperationModal();
      },
    });
  }

  onOperationCancel(): void {
    this.closeOperationModal();
  }

  onOpenDetails(): void {
    const currentAccount = this.selectedAccount();

    if (currentAccount) {
      this.loadMovements(currentAccount.id);
      this.router.navigate(['/statement'], {
        queryParams: { accountId: currentAccount.id },
      });
    }
  }

  closeOperationModal(): void {
    this.isOperationModalOpen.set(false);
    this.isSubmitting.set(false);
    this.activeAction.set(null);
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
