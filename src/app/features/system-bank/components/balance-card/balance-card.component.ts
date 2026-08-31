import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { Component, computed, input, output } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucidePiggyBank, lucideWallet } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmEmptyImports } from '@spartan-ng/helm/empty';

import { Conta } from '../../../../core/models/account.model';

@Component({
  selector: 'app-balance-card',
  standalone: true,
  imports: [CurrencyPipe, DecimalPipe, NgIcon, HlmCardImports, HlmButtonImports, HlmEmptyImports],
  providers: [provideIcons({ lucidePiggyBank, lucideWallet })],
  templateUrl: './balance-card.component.html',
})
export class BalanceCardComponent {
  readonly account = input<Conta | null>(null);
  readonly detailsRequested = output<void>();

  readonly balance = computed(() => this.account()?.saldoDisponivel ?? 0);
  readonly totalBalance = computed(() => this.account()?.saldo ?? 0);
  readonly creditLimit = computed(() => this.account()?.limiteCredito ?? 0);
  readonly accountType = computed(() => {
    const currentAccount = this.account();

    if (!currentAccount) {
      return 'Conta';
    }

    return currentAccount.tipo === 'corrente' ? 'Corrente' : 'Poupança';
  });

  readonly usageRatio = computed(() => {
    const limit = this.creditLimit();

    if (limit <= 0) {
      return 0;
    }

    return Math.min((this.totalBalance() / (limit + this.totalBalance())) * 100, 100);
  });

  openDetails(): void {
    this.detailsRequested.emit();
  }
}
