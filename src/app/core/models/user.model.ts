export type PerfilUsuario = 'cliente' | 'admin';

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  documento: string;
  telefone: string;
  perfil: PerfilUsuario;
  idsContas: string[];
  dataCriacao: string;
  ultimoLogin?: string;
}
