import { Component, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowLeftRight,
  lucideCircleMinus,
  lucideCirclePlus,
  lucideCreditCard,
} from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';

export type QuickActionType = 'deposito' | 'saque' | 'transferencia' | 'pagamento';

@Component({
  selector: 'app-quick-actions',
  standalone: true,
  imports: [NgIcon, HlmCardImports, HlmButtonImports],
  providers: [
    provideIcons({
      lucideCirclePlus,
      lucideCircleMinus,
      lucideArrowLeftRight,
      lucideCreditCard,
    }),
  ],
  templateUrl: './quick-actions.component.html',
})
export class QuickActionsComponent {
  readonly disabled = input(false);

  readonly actionSelected = output<QuickActionType>();

  readonly actions: Array<{
    type: QuickActionType;
    label: string;
    icon: string;
    colorClass: string;
  }> = [
    {
      type: 'deposito',
      label: 'Depósito',
      icon: 'lucideCirclePlus',
      colorClass: 'bg-emerald-100 text-emerald-700',
    },
    {
      type: 'saque',
      label: 'Saque',
      icon: 'lucideCircleMinus',
      colorClass: 'bg-amber-100 text-amber-700',
    },
    {
      type: 'transferencia',
      label: 'Transferir',
      icon: 'lucideArrowLeftRight',
      colorClass: 'bg-sky-100 text-sky-700',
    },
    {
      type: 'pagamento',
      label: 'Pagar',
      icon: 'lucideCreditCard',
      colorClass: 'bg-violet-100 text-violet-700',
    },
  ];

  selectAction(type: QuickActionType): void {
    if (this.disabled()) {
      return;
    }

    this.actionSelected.emit(type);
  }
}
