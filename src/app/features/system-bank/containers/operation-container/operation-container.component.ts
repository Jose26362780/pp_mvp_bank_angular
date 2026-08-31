import { Component, computed, input, output } from '@angular/core';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';

import { Conta } from '../../../../core/models/account.model';
import { Movimentacao } from '../../../../core/models/transaction.model';
import { AccountCardComponent } from '../../components/account-card/account-card.component';
import { OperationFormComponent, OperationFormValues, OperationType } from '../../components/operation-form/operation-form.component';
import { QuickActionsComponent, QuickActionType } from '../../components/quick-actions/quick-actions.component';
import { StatementTableComponent } from '../../components/statement-table/statement-table.component';

@Component({
  selector: 'app-operation-container',
  standalone: true,
  imports: [
    AccountCardComponent,
    OperationFormComponent,
    QuickActionsComponent,
    StatementTableComponent,
    HlmSpinnerImports,
    HlmBadgeImports,
  ],
  templateUrl: './operation-container.component.html',
})
export class OperationContainerComponent {
  readonly loading = input(false);
  readonly accounts = input<Conta[]>([]);
  readonly selectedAccount = input<Conta | null>(null);
  readonly accountMovements = input<Movimentacao[]>([]);
  readonly selectedAction = input<QuickActionType | null>(null);
  readonly isSubmitting = input(false);
  readonly initialAction = input<QuickActionType | null>(null);

  readonly accountSelected = output<Conta>();
  readonly quickActionSelected = output<QuickActionType>();
  readonly submitOperation = output<OperationFormValues>();
  readonly cancelOperation = output<void>();

  readonly formTitle = computed(() => {
    const action = this.selectedAction() ?? this.initialAction();

    if (!action) {
      return 'Nova operação';
    }

    const labels: Record<QuickActionType, string> = {
      deposito: 'Depósito',
      saque: 'Saque',
      transferencia: 'Transferência',
      pagamento: 'Pagamento',
    };

    return labels[action];
  });

  onAccountSelected(account: Conta): void {
    this.accountSelected.emit(account);
  }

  onQuickAction(action: QuickActionType): void {
    this.quickActionSelected.emit(action);
  }

  onSubmitOperation(values: OperationFormValues): void {
    this.submitOperation.emit(values);
  }

  onCancelOperation(): void {
    this.cancelOperation.emit();
  }

  operationTypeForForm(): OperationType {
    return (this.selectedAction() ?? this.initialAction() ?? 'deposito') as OperationType;
  }
}
