import { Component, input, output } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';

import { Conta } from '../../../../core/models/account.model';
import { Movimentacao } from '../../../../core/models/transaction.model';
import { AccountCardComponent } from '../../components/account-card/account-card.component';
import { QuickActionsComponent, QuickActionType } from '../../components/quick-actions/quick-actions.component';
import { StatementTableComponent } from '../../components/statement-table/statement-table.component';

@Component({
  selector: 'app-statement-container',
  standalone: true,
  imports: [
    AccountCardComponent,
    QuickActionsComponent,
    StatementTableComponent,
    HlmSpinnerImports,
    HlmBadgeImports,
  ],
  templateUrl: './statement-container.component.html',
})
export class StatementContainerComponent {
  readonly loading = input(false);
  readonly accounts = input<Conta[]>([]);
  readonly selectedAccount = input<Conta | null>(null);
  readonly statementItems = input<Movimentacao[]>([]);
  readonly selectedAction = input<QuickActionType | null>(null);
  readonly headerTitle = input('Extrato bancário');
  readonly summaryText = input('Selecione uma conta para consultar o extrato.');

  readonly accountSelected = output<Conta>();
  readonly quickActionSelected = output<QuickActionType>();

  onAccountSelected(account: Conta): void {
    this.accountSelected.emit(account);
  }

  onQuickAction(action: QuickActionType): void {
    this.quickActionSelected.emit(action);
  }
}
