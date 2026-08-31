import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

import { extratosMock } from '../mock/statement';
import { Extrato } from '../models/statement.model';

@Injectable({
  providedIn: 'root',
})
export class StatementService {
  private readonly http = inject(HttpClient);
  private readonly extratos = extratosMock;

  getExtratos(): Observable<Extrato[]> {
    return this.http.get<Extrato[]>('/api/statements').pipe(catchError(() => of(this.extratos)));
  }

  getExtratoPorId(id: string): Observable<Extrato | undefined> {
    return this.http.get<Extrato[]>(`/api/statements/${id}`).pipe(
      map((extratos) => (Array.isArray(extratos) ? extratos[0] : extratos)),
      catchError(() => of(this.extratos.find((extrato) => extrato.id === id))),
    );
  }

  getExtratosPorConta(idConta: string): Observable<Extrato[]> {
    return this.http.get<Extrato[]>(`/api/accounts/${idConta}/statements`).pipe(
      catchError(() => of(this.extratos.filter((extrato) => extrato.idConta === idConta))),
    );
  }
}
