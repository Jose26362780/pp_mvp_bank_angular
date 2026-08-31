import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideReceipt, lucideTable } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';
import { HlmTableImports } from '@spartan-ng/helm/table';

import { Movimentacao } from '../../../../core/models/transaction.model';

@Component({
  selector: 'app-statement-table',
  standalone: true,
  imports: [
    CurrencyPipe,
    DatePipe,
    NgIcon,
    HlmCardImports,
    HlmBadgeImports,
    HlmTableImports,
    HlmEmptyImports,
  ],
  providers: [provideIcons({ lucideReceipt, lucideTable })],
  templateUrl: './statement-table.component.html',
})
export class StatementTableComponent {
  readonly movements = input<Movimentacao[]>([]);

  readonly visibleMovements = computed(() => this.movements().slice(0, 3));

  readonly totalEntries = computed(() =>
    this.movements().reduce(
      (total, movement) =>
        total +
        (movement.tipo === 'deposito' || movement.tipo === 'transferencia_entrada'
          ? movement.valor
          : 0),
      0,
    ),
  );

  readonly totalOutputs = computed(() =>
    this.movements().reduce(
      (total, movement) =>
        total +
        (movement.tipo === 'saque' ||
        movement.tipo === 'transferencia_saida' ||
        movement.tipo === 'pagamento'
          ? movement.valor
          : 0),
      0,
    ),
  );

  readonly balance = computed(() => this.totalEntries() - this.totalOutputs());

  readonly movementLabels: Record<string, string> = {
    deposito: 'Depósito',
    saque: 'Saque',
    transferencia_entrada: 'Transferência recebida',
    transferencia_saida: 'Transferência enviada',
    pagamento: 'Pagamento',
  };

  readonly statusLabels: Record<string, string> = {
    concluida: 'Concluída',
    pendente: 'Pendente',
    falhou: 'Falhou',
  };

  readonly statusClasses: Record<string, string> = {
    concluida: 'bg-emerald-100 text-emerald-700',
    pendente: 'bg-amber-100 text-amber-700',
    falhou: 'bg-red-100 text-red-700',
  };

  getTypeLabel(type: string): string {
    return this.movementLabels[type] ?? type;
  }

  getStatusLabel(status: string): string {
    return this.statusLabels[status] ?? status;
  }

  getStatusClass(status: string): string {
    return this.statusClasses[status] ?? 'bg-slate-100 text-slate-700';
  }
}
