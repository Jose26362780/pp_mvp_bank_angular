import { Injectable, inject } from '@angular/core';
import { Observable, of, map } from 'rxjs';

import { getMovimentacaoMocks } from '../mock/transation';
import { Movimentacao } from '../models/transaction.model';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private readonly movimentacoes = getMovimentacaoMocks();

  getMovimentacoes(): Observable<Movimentacao[]> {
    return of(this.movimentacoes);
  }

  getMovimentacaoPorId(id: string): Observable<Movimentacao | undefined> {
    return of(this.movimentacoes).pipe(
      map((movimentacoes) => movimentacoes.find((movimentacao) => movimentacao.id === id)),
    );
  }

  getMovimentacoesPorConta(idConta: string): Observable<Movimentacao[]> {
    return of(this.movimentacoes).pipe(
      map((movimentacoes) => movimentacoes.filter((movimentacao) => movimentacao.idConta === idConta)),
    );
  }
}
