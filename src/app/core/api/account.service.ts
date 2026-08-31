import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

import { getContasMock } from '../mock/account';
import { Conta } from '../models/account.model';

export type AccountMovementType = 'deposito' | 'saque' | 'transferencia' | 'pagamento';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly http = inject(HttpClient);
  private readonly contas = getContasMock();

  getContas(): Observable<Conta[]> {
    return this.http.get<Conta[]>('/api/accounts').pipe(catchError(() => of(this.contas)));
  }

  getContaPorId(id: string): Observable<Conta | undefined> {
    return this.http.get<Conta[]>(`/api/accounts/${id}`).pipe(
      map((contas) => (Array.isArray(contas) ? contas[0] : contas)),
      catchError(() => of(this.contas.find((conta) => conta.id === id))),
    );
  }

  getContaPrincipal(): Observable<Conta | undefined> {
    return this.http.get<Conta[]>('/api/accounts').pipe(
      map((contas) => contas.find((conta) => conta.status === 'ativa') ?? contas[0]),
      catchError(() => of(this.contas.find((conta) => conta.status === 'ativa') ?? this.contas[0])),
    );
  }

  getSaldoDisponivel(id: string): Observable<number | undefined> {
    return this.getContaPorId(id).pipe(map((conta) => conta?.saldoDisponivel));
  }

  applyOperation(
    accountId: string,
    operationType: AccountMovementType,
    amount: number,
  ): Observable<Conta | undefined> {
    const account = this.contas.find((conta) => conta.id === accountId);

    if (!account) {
      return of(undefined);
    }

    if (operationType === 'deposito') {
      account.saldo += amount;
      account.saldoDisponivel += amount;
    } else if (operationType === 'saque' || operationType === 'pagamento') {
      account.saldo -= amount;
      account.saldoDisponivel -= amount;
    } else if (operationType === 'transferencia') {
      account.saldo -= amount;
      account.saldoDisponivel -= amount;
    }

    account.dataAtualizacao = new Date().toISOString();

    return of({ ...account });
  }

  applyIncomingTransfer(accountId: string, amount: number): Observable<Conta | undefined> {
    const account = this.contas.find((conta) => conta.id === accountId);

    if (!account) {
      return of(undefined);
    }

    account.saldo += amount;
    account.saldoDisponivel += amount;
    account.dataAtualizacao = new Date().toISOString();

    return of({ ...account });
  }
}
