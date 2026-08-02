import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { StatementService as StatementApiService } from '../../../core/api/statement.service';
import { Extrato } from '../../../core/models/statement.model';
import { Movimentacao } from '../../../core/models/transaction.model';

@Injectable({
  providedIn: 'root',
})
export class StatementService {
  private readonly statementApiService = inject(StatementApiService);

  getExtratos(): Observable<Extrato[]> {
    return this.statementApiService.getExtratos();
  }

  getExtratoPorConta(idConta: string): Observable<Extrato[]> {
    return this.statementApiService.getExtratosPorConta(idConta);
  }

  getExtratoAtual(idConta: string): Observable<Extrato | undefined> {
    return this.getExtratoPorConta(idConta).pipe(map((extratos) => extratos[0]));
  }

  getMovimentacoesDoExtrato(idConta: string): Observable<Movimentacao[]> {
    return this.getExtratoAtual(idConta).pipe(map((extrato) => extrato?.movimentacoes ?? []));
  }
}
