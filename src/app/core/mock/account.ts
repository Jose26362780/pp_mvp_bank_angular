import { Conta } from '../models/account.model';

export const contasMock: Conta[] = [
  {
    id: 'acc_001',
    nomeTitular: 'José da Silva',
    documento: '123.456.789-00',
    numeroConta: '12345-6',
    agencia: '0001',
    nomeBanco: 'Banco Exemplo',
    tipo: 'corrente',
    saldo: 14650,
    saldoDisponivel: 14150,
    limiteCredito: 5000,
    status: 'ativa',
    dataAbertura: '2025-01-10T09:30:00.000Z',
    dataAtualizacao: '2026-07-29T12:00:00.000Z',
    chavesPix: ['12345678900', 'jose.silva@email.com'],
  },
  {
    id: 'acc_002',
    nomeTitular: 'Maria Santos',
    documento: '987.654.321-00',
    numeroConta: '23456-7',
    agencia: '0001',
    nomeBanco: 'Banco Exemplo',
    tipo: 'corrente',
    saldo: 3619.5,
    saldoDisponivel: 3619.5,
    limiteCredito: 2000,
    status: 'ativa',
    dataAbertura: '2025-02-15T10:30:00.000Z',
    dataAtualizacao: '2026-07-29T12:00:00.000Z',
    chavesPix: ['98765432100', 'maria.santos@email.com'],
  },
  {
    id: 'acc_003',
    nomeTitular: 'Carlos Oliveira',
    documento: '456.789.123-00',
    numeroConta: '34567-8',
    agencia: '0002',
    nomeBanco: 'Banco Exemplo',
    tipo: 'poupanca',
    saldo: 11180,
    saldoDisponivel: 11180,
    limiteCredito: 0,
    status: 'ativa',
    dataAbertura: '2025-03-20T11:00:00.000Z',
    dataAtualizacao: '2026-07-29T12:00:00.000Z',
    chavesPix: ['45678912300', 'carlos.oliveira@email.com'],
  },
];

export const getContasMock = (): Conta[] =>
  contasMock.map((conta) => ({
    ...conta,
    chavesPix: [...conta.chavesPix],
  }));
