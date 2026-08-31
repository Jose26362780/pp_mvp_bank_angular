import { Component, computed, input, output } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';

import { Conta } from '../../../../core/models/account.model';
import { Movimentacao } from '../../../../core/models/transaction.model';
import { AccountCardComponent } from '../../components/account-card/account-card.component';
import { BalanceCardComponent } from '../../components/balance-card/balance-card.component';
import { QuickActionsComponent, QuickActionType } from '../../components/quick-actions/quick-actions.component';
import { StatementTableComponent } from '../../components/statement-table/statement-table.component';

@Component({
  selector: 'app-dashboard-container',
  standalone: true,
  imports: [
    AccountCardComponent,
    BalanceCardComponent,
    QuickActionsComponent,
    StatementTableComponent,
    HlmSpinnerImports,
    HlmBadgeImports,
  ],
  templateUrl: './dashboard-container.component.html',
})
export class DashboardContainerComponent {
  readonly loading = input(false);
  readonly accounts = input<Conta[]>([]);
  readonly selectedAccount = input<Conta | null>(null);
  readonly accountMovements = input<Movimentacao[]>([]);
  readonly activeAction = input<QuickActionType | null>(null);

  readonly accountSelected = output<Conta>();
  readonly quickActionSelected = output<QuickActionType>();
  readonly detailsRequested = output<void>();

  readonly summaryLabel = computed(() => {
    const selected = this.selectedAccount();

    if (!selected) {
      return 'Nenhuma conta selecionada';
    }

    return `Resumo da conta ${selected.numeroConta}`;
  });

  onAccountSelected(account: Conta): void {
    this.accountSelected.emit(account);
  }

  onQuickAction(action: QuickActionType): void {
    this.quickActionSelected.emit(action);
  }

  onOpenDetails(): void {
    this.detailsRequested.emit();
  }
}
