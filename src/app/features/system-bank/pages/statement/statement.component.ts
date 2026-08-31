import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { Conta } from '../../../../core/models/account.model';
import { Movimentacao } from '../../../../core/models/transaction.model';
import { QuickActionType } from '../../components/quick-actions/quick-actions.component';
import { StatementContainerComponent } from '../../containers/statement-container/statement-container.component';
import { AccountService } from '../../services/account.service';
import { StatementService } from '../../services/statement.service';

@Component({
  selector: 'app-statement',
  standalone: true,
  imports: [StatementContainerComponent],
  templateUrl: './statement.component.html',
})
export class StatementComponent {
  private readonly accountService = inject(AccountService);
  private readonly statementService = inject(StatementService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  readonly loading = signal(false);
  readonly accounts = signal<Conta[]>([]);
  readonly selectedAccount = signal<Conta | null>(null);
  readonly statementItems = signal<Movimentacao[]>([]);
  readonly selectedAction = signal<QuickActionType | null>(null);

  readonly headerTitle = computed(() => {
    const selected = this.selectedAccount();

    return selected ? `Extrato da conta ${selected.numeroConta}` : 'Extrato bancário';
  });

  readonly summaryText = computed(() => {
    const account = this.selectedAccount();

    return account
      ? `Visualizando movimentações da conta ${account.nomeBanco} - ${account.numeroConta}`
      : 'Selecione uma conta para consultar o extrato.';
  });

  constructor() {
    const actionFromQuery = this.route.snapshot.queryParamMap.get('action') as QuickActionType | null;
    if (actionFromQuery && ['deposito', 'saque', 'transferencia', 'pagamento'].includes(actionFromQuery)) {
      this.selectedAction.set(actionFromQuery);
    }

    const accountId = this.route.snapshot.queryParamMap.get('accountId');
    this.loadAccounts(accountId ?? undefined);
  }

  onAccountSelected(account: Conta): void {
    this.selectedAccount.set(account);
    this.loadStatement(account.id);
  }

  onQuickAction(action: QuickActionType): void {
    this.selectedAction.set(action);
    const routeByAction: Record<QuickActionType, string> = {
      deposito: '/deposit',
      saque: '/withdraw',
      transferencia: '/transfer',
      pagamento: '/deposit',
    };

    this.router.navigate([routeByAction[action]], {
      queryParams: { action },
    });
  }

  private loadAccounts(preselectedAccountId?: string): void {
    this.loading.set(true);

    this.accountService.getContas().subscribe({
      next: (accounts) => {
        this.accounts.set(accounts);

        const fallbackAccount = accounts.find((account) => account.id === preselectedAccountId) ?? accounts[0];

        if (fallbackAccount) {
          this.selectedAccount.set(fallbackAccount);
          this.loadStatement(fallbackAccount.id);
        } else {
          this.selectedAccount.set(null);
          this.statementItems.set([]);
        }

        this.loading.set(false);
      },
      error: () => {
        this.accounts.set([]);
        this.selectedAccount.set(null);
        this.statementItems.set([]);
        this.loading.set(false);
      },
    });
  }

  private loadStatement(accountId: string): void {
    this.statementService.getMovimentacoesDoExtrato(accountId).subscribe({
      next: (movements) => this.statementItems.set(movements),
      error: () => this.statementItems.set([]),
    });
  }
}

