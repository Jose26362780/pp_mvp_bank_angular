import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

import { getMovimentacaoMocks, movimentacaoMocks } from '../mock/transation';
import { Movimentacao, TipoMovimentacao } from '../models/transaction.model';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private readonly http = inject(HttpClient);
  private readonly movimentacoes = getMovimentacaoMocks();

  getMovimentacoes(): Observable<Movimentacao[]> {
    return this.http.get<Movimentacao[]>('/api/transactions').pipe(catchError(() => of(this.movimentacoes)));
  }

  getMovimentacaoPorId(id: string): Observable<Movimentacao | undefined> {
    return this.http.get<Movimentacao[]>(`/api/transactions/${id}`).pipe(
      map((movimentacoes) => (Array.isArray(movimentacoes) ? movimentacoes[0] : movimentacoes)),
      catchError(() => of(this.movimentacoes.find((movimentacao) => movimentacao.id === id))),
    );
  }

  getMovimentacoesPorConta(idConta: string): Observable<Movimentacao[]> {
    return this.http.get<Movimentacao[]>(`/api/accounts/${idConta}/transactions`).pipe(
      catchError(() => of(this.movimentacoes.filter((movimentacao) => movimentacao.idConta === idConta))),
    );
  }

  registerOperation(
    accountId: string,
    operationType: TipoMovimentacao,
    amount: number,
    description: string,
    destinationAccountId?: string,
  ): Observable<Movimentacao[]> {
    const movimentacao: Movimentacao = {
      id: `txn_${Date.now()}`,
      idConta: accountId,
      tipo: operationType,
      valor: amount,
      descricao: description,
      categoria: operationType,
      status: 'concluida',
      dataCriacao: new Date().toISOString(),
      saldoApos: 0,
      nomeContraparte: destinationAccountId ? 'Conta de destino' : undefined,
      contaContraparte: destinationAccountId,
    };

    movimentacaoMocks.unshift(movimentacao);

    if (destinationAccountId && operationType === 'transferencia_saida') {
      movimentacaoMocks.unshift({
        ...movimentacao,
        id: `txn_${Date.now()}_incoming`,
        idConta: destinationAccountId,
        tipo: 'transferencia_entrada',
        descricao: `Recebimento de transferência - ${description}`,
        categoria: 'transferencia',
        nomeContraparte: 'Conta origem',
        contaContraparte: accountId,
      });
    }

    return of(movimentacaoMocks.map((item) => ({ ...item })));
  }
}
