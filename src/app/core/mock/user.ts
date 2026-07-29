import { Usuario } from '../models/user.model';

export const usuarioMock: Usuario = {
  id: 'usr_001',
  nome: 'José da Silva',
  email: 'jose.silva@email.com',
  documento: '123.456.789-00',
  telefone: '(11) 98765-4321',
  perfil: 'cliente',
  idsContas: ['acc_001'],
  dataCriacao: '2025-01-10T09:00:00.000Z',
  ultimoLogin: '2026-07-29T08:15:00.000Z',
};

export const usuariosMock: Usuario[] = [
  usuarioMock,
  {
    id: 'usr_002',
    nome: 'Maria Santos',
    email: 'maria.santos@email.com',
    documento: '987.654.321-00',
    telefone: '(21) 99876-5432',
    perfil: 'cliente',
    idsContas: ['acc_002'],
    dataCriacao: '2025-02-15T10:30:00.000Z',
    ultimoLogin: '2026-07-28T14:20:00.000Z',
  },
  {
    id: 'usr_003',
    nome: 'Carlos Oliveira',
    email: 'carlos.oliveira@email.com',
    documento: '456.789.123-00',
    telefone: '(31) 97654-3210',
    perfil: 'cliente',
    idsContas: ['acc_003'],
    dataCriacao: '2025-03-20T11:00:00.000Z',
    ultimoLogin: '2026-07-27T09:45:00.000Z',
  },
  {
    id: 'usr_004',
    nome: 'Ana Administradora',
    email: 'ana.admin@banco.com',
    documento: '111.222.333-44',
    telefone: '(11) 91234-5678',
    perfil: 'admin',
    idsContas: [],
    dataCriacao: '2024-06-01T08:00:00.000Z',
    ultimoLogin: '2026-07-29T07:00:00.000Z',
  },
];

export const getUsuarioMock = (): Usuario => ({ ...usuarioMock });

export const getUsuariosMock = (): Usuario[] =>
  usuariosMock.map((usuario) => ({ ...usuario }));
