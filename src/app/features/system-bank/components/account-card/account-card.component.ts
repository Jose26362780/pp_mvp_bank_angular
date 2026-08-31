import { CurrencyPipe, NgClass } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideLandmark, lucideWallet } from '@ng-icons/lucide';
import { HlmBadgeImports } from '@spartan-ng/helm/badge';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';

import { Conta } from '../../../../core/models/account.model';

@Component({
  selector: 'app-account-card',
  standalone: true,
  imports: [
    NgClass,
    CurrencyPipe,
    NgIcon,
    HlmCardImports,
    HlmBadgeImports,
    HlmButtonImports,
    HlmEmptyImports,
  ],
  providers: [provideIcons({ lucideLandmark, lucideWallet })],
  templateUrl: './account-card.component.html',
})
export class AccountCardComponent {
  readonly account = input<Conta | null>(null);
  readonly accountSelected = output<Conta>();
  readonly detailsRequested = output<Conta>();

  readonly statusLabel = computed(() => {
    const status = this.account()?.status ?? 'ativa';

    const labels: Record<Conta['status'], string> = {
      ativa: 'Ativa',
      bloqueada: 'Bloqueada',
      encerrada: 'Encerrada',
    };

    return labels[status];
  });

  readonly statusClasses = computed(() => {
    const status = this.account()?.status ?? 'ativa';

    switch (status) {
      case 'bloqueada':
        return 'bg-amber-100 text-amber-800 ring-1 ring-inset ring-amber-200';
      case 'encerrada':
        return 'bg-slate-200 text-slate-700 ring-1 ring-inset ring-slate-300';
      default:
        return 'bg-emerald-100 text-emerald-800 ring-1 ring-inset ring-emerald-200';
    }
  });

  readonly typeLabel = computed(() => {
    const type = this.account()?.tipo ?? 'corrente';

    const labels: Record<Conta['tipo'], string> = {
      corrente: 'Corrente',
      poupanca: 'Poupança',
    };

    return labels[type];
  });

  readonly formattedBalance = computed(() => this.account()?.saldoDisponivel ?? 0);

  readonly accountNumber = computed(() => {
    const currentAccount = this.account();

    if (!currentAccount) {
      return '—';
    }

    return `${currentAccount.agencia} / ${currentAccount.numeroConta}`;
  });

  selectAccount(): void {
    const currentAccount = this.account();

    if (currentAccount) {
      this.accountSelected.emit(currentAccount);
    }
  }

  viewDetails(): void {
    const currentAccount = this.account();

    if (currentAccount) {
      this.detailsRequested.emit(currentAccount);
    }
  }
}
