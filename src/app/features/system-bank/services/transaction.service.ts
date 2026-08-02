import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { TransactionService as TransactionApiService } from '../../../core/api/transaction.service';
import { Movimentacao } from '../../../core/models/transaction.model';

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
}
