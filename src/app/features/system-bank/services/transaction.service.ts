import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { TransactionService as TransactionApiService } from '../../../core/api/transaction.service';
import { Movimentacao, TipoMovimentacao } from '../../../core/models/transaction.model';

@Injectable({
  providedIn: 'root',
})
export class TransactionService {
  private readonly transactionApiService = inject(TransactionApiService);

  getMovimentacoes(): Observable<Movimentacao[]> {
    return this.transactionApiService.getMovimentacoes();
  }

  getMovimentacoesPorConta(idConta: string): Observable<Movimentacao[]> {
    return this.transactionApiService.getMovimentacoesPorConta(idConta);
  }

  getUltimasMovimentacoes(idConta: string): Observable<Movimentacao[]> {
    return this.getMovimentacoesPorConta(idConta);
  }

  registerOperation(
    accountId: string,
    operationType: 'deposito' | 'saque' | 'transferencia' | 'pagamento',
    amount: number,
    description: string,
    destinationAccountId?: string,
  ): Observable<Movimentacao[]> {
    const mappedOperation: TipoMovimentacao =
      operationType === 'transferencia'
        ? 'transferencia_saida'
        : (operationType as TipoMovimentacao);

    return this.transactionApiService.registerOperation(
      accountId,
      mappedOperation,
      amount,
      description,
      destinationAccountId,
    );
  }
}
