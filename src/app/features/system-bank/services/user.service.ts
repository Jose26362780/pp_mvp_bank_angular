import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { UserService as UserApiService } from '../../../core/api/user.service';
import { Usuario } from '../../../core/models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly userApiService = inject(UserApiService);

  getUsuarios(): Observable<Usuario[]> {
    return this.userApiService.getUsuarios();
  }

  getUsuarioPorId(id: string): Observable<Usuario | undefined> {
    return this.userApiService.getUsuarioPorId(id);
  }

  getUsuarioPorConta(idConta: string): Observable<Usuario | undefined> {
    return this.userApiService.getUsuarioPorConta(idConta);
  }

  getUsuarioPrincipal(): Observable<Usuario | undefined> {
    return this.getUsuarios().pipe(map((usuarios) => usuarios[0]));
  }
}
