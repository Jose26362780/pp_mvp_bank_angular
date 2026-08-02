import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { AccountService as AccountApiService } from '../../../core/api/account.service';
import { Conta } from '../../../core/models/account.model';

@Injectable({
  providedIn: 'root',
})
export class AccountService {
  private readonly accountApiService = inject(AccountApiService);

  getContas(): Observable<Conta[]> {
    return this.accountApiService.getContas();
  }

  getContaPorId(id: string): Observable<Conta | undefined> {
    return this.accountApiService.getContaPorId(id);
  }

  getContaPrincipal(): Observable<Conta | undefined> {
    return this.accountApiService.getContaPrincipal();
  }

  getSaldoDisponivel(id: string): Observable<number | undefined> {
    return this.getContaPorId(id).pipe(map((conta) => conta?.saldoDisponivel));
  }
}
