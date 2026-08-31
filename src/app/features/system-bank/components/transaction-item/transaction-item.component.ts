import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideArrowDownLeft,
  lucideArrowUpRight,
  lucideBanknote,
  lucideCircleMinus,
  lucideCirclePlus,
  lucideReceipt,
  lucideUser,
} from '@ng-icons/lucide';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmItemImports } from '@spartan-ng/helm/item';

import { Movimentacao } from '../../../../core/models/transaction.model';

@Component({
  selector: 'app-transaction-item',
  standalone: true,
  imports: [
    CurrencyPipe,
    DatePipe,
    NgIcon,
    HlmCardImports,
    HlmButtonImports,
    HlmBadgeImports,
    HlmItemImports,
    HlmEmptyImports,
  ],
  providers: [
    provideIcons({
      lucideCirclePlus,
      lucideCircleMinus,
      lucideArrowDownLeft,
      lucideArrowUpRight,
      lucideBanknote,
      lucideReceipt,
      lucideUser,
    }),
  ],
  templateUrl: './transaction-item.component.html',
})
export class TransactionItemComponent {
  readonly transaction = input<Movimentacao | null>(null);
  readonly detailsRequested = output<Movimentacao>();

  readonly typeLabel = computed(() => {
    const currentType = this.transaction()?.tipo ?? 'deposito';

    const labels: Record<string, string> = {
      deposito: 'Depósito',
      saque: 'Saque',
      transferencia_entrada: 'Transferência recebida',
      transferencia_saida: 'Transferência enviada',
      pagamento: 'Pagamento',
    };

    return labels[currentType] ?? currentType;
  });

  readonly statusLabel = computed(() => {
    const currentStatus = this.transaction()?.status ?? 'concluida';

    const labels: Record<string, string> = {
      concluida: 'Concluída',
      pendente: 'Pendente',
      falhou: 'Falhou',
    };

    return labels[currentStatus] ?? currentStatus;
  });

  readonly statusClass = computed(() => {
    const currentStatus = this.transaction()?.status ?? 'concluida';

    const classes: Record<string, string> = {
      concluida: 'bg-emerald-100 text-emerald-700',
      pendente: 'bg-amber-100 text-amber-700',
      falhou: 'bg-red-100 text-red-700',
    };

    return classes[currentStatus] ?? 'bg-slate-100 text-slate-700';
  });

  readonly signalClass = computed(() => {
    const currentType = this.transaction()?.tipo ?? 'deposito';

    const classes: Record<string, string> = {
      deposito: 'bg-emerald-100 text-emerald-700',
      saque: 'bg-amber-100 text-amber-700',
      transferencia_entrada: 'bg-sky-100 text-sky-700',
      transferencia_saida: 'bg-blue-100 text-blue-700',
      pagamento: 'bg-violet-100 text-violet-700',
    };

    return classes[currentType] ?? 'bg-slate-100 text-slate-700';
  });

  readonly amountValue = computed(() => this.transaction()?.valor ?? 0);
  readonly sign = computed(() => {
    const type = this.transaction()?.tipo ?? 'deposito';
    return type === 'deposito' || type === 'transferencia_entrada' ? 1 : -1;
  });

  readonly amountDisplay = computed(() => this.amountValue() * this.sign());

  readonly iconName = computed(() => {
    const currentType = this.transaction()?.tipo ?? 'deposito';

    const icons: Record<string, string> = {
      deposito: 'lucideCirclePlus',
      saque: 'lucideCircleMinus',
      transferencia_entrada: 'lucideArrowDownLeft',
      transferencia_saida: 'lucideArrowUpRight',
      pagamento: 'lucideBanknote',
    };

    return icons[currentType] ?? 'lucideReceipt';
  });

  viewDetails(): void {
    const currentTransaction = this.transaction();

    if (currentTransaction) {
      this.detailsRequested.emit(currentTransaction);
    }
  }
}
