import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, of } from 'rxjs';

import { getUsuariosMock } from '../mock/user';
import { Usuario } from '../models/user.model';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly usuarios = getUsuariosMock();

  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>('/api/users').pipe(catchError(() => of(this.usuarios)));
  }

  getUsuarioPorId(id: string): Observable<Usuario | undefined> {
    return this.http.get<Usuario[]>(`/api/users/${id}`).pipe(
      map((usuarios) => (Array.isArray(usuarios) ? usuarios[0] : usuarios)),
      catchError(() => of(this.usuarios.find((usuario) => usuario.id === id))),
    );
  }

  getUsuarioPorConta(idConta: string): Observable<Usuario | undefined> {
    return this.http.get<Usuario[]>(`/api/accounts/${idConta}/users`).pipe(
      map((usuarios) => (Array.isArray(usuarios) ? usuarios[0] : usuarios)),
      catchError(() => of(this.usuarios.find((usuario) => usuario.idsContas.includes(idConta)))),
    );
  }
}
