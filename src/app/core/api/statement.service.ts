import { Injectable } from '@angular/core';
import { Observable, of, map } from 'rxjs';

import { extratosMock } from '../mock/statement';
import { Extrato } from '../models/statement.model';

@Injectable({
  providedIn: 'root',
})
export class StatementService {
  private readonly extratos = extratosMock;

  getExtratos(): Observable<Extrato[]> {
    return of(this.extratos);
  }

  getExtratoPorId(id: string): Observable<Extrato | undefined> {
    return of(this.extratos).pipe(map((extratos) => extratos.find((extrato) => extrato.id === id)));
  }

  getExtratosPorConta(idConta: string): Observable<Extrato[]> {
    return of(this.extratos).pipe(
      map((extratos) => extratos.filter((extrato) => extrato.idConta === idConta)),
    );
  }
}
