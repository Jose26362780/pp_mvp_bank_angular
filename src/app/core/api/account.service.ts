import { Injectable } from '@angular/core';
import { Observable, of, map } from 'rxjs';

import { getContasMock } from '../mock/account';
import { Conta } from '../models/account.model';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly contas = getContasMock();

  getContas(): Observable<Conta[]> {
    return of(this.contas);
  }

  getContaPorId(id: string): Observable<Conta | undefined> {
    return of(this.contas).pipe(map((contas) => contas.find((conta) => conta.id === id)));
  }

  getContaPrincipal(): Observable<Conta | undefined> {
    return of(this.contas).pipe(
      map((contas) => contas.find((conta) => conta.status === 'ativa') ?? contas[0]),
    );
  }

  getSaldoDisponivel(id: string): Observable<number | undefined> {
    return this.getContaPorId(id).pipe(map((conta) => conta?.saldoDisponivel));
  }
}
