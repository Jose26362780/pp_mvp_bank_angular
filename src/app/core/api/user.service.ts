import { Injectable, inject } from '@angular/core';
import { Observable, of, map } from 'rxjs';

import { getUsuariosMock } from '../mock/user';
import { Usuario } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly usuarios = getUsuariosMock();

  getUsuarios(): Observable<Usuario[]> {
    return of(this.usuarios);
  }

  getUsuarioPorId(id: string): Observable<Usuario | undefined> {
    return of(this.usuarios).pipe(map((usuarios) => usuarios.find((usuario) => usuario.id === id)));
  }

  getUsuarioPorConta(idConta: string): Observable<Usuario | undefined> {
    return of(this.usuarios).pipe(
      map((usuarios) => usuarios.find((usuario) => usuario.idsContas.includes(idConta))),
    );
  }
}
