import { Movimentacao } from '../models/transaction.model';

export const movimentacaoMocks: Movimentacao[] = [
  // José da Silva — acc_001
  {
    id: 'txn_001',
    idConta: 'acc_001',
    tipo: 'deposito',
    valor: 5000,
    descricao: 'Depósito em dinheiro',
    categoria: 'entrada',
    status: 'concluida',
    dataCriacao: '2026-07-01T10:00:00.000Z',
    saldoApos: 12000,
  },
  {
    id: 'txn_002',
    idConta: 'acc_001',
    tipo: 'transferencia_saida',
    valor: 350,
    descricao: 'Transferência para Maria Santos',
    categoria: 'transferencia',
    status: 'concluida',
    dataCriacao: '2026-07-05T14:30:00.000Z',
    saldoApos: 11650,
    nomeContraparte: 'Maria Santos',
    contaContraparte: '23456-7',
  },
  {
    id: 'txn_003',
    idConta: 'acc_001',
    tipo: 'deposito',
    valor: 3000,
    descricao: 'Depósito via PIX',
    categoria: 'entrada',
    status: 'concluida',
    dataCriacao: '2026-07-25T16:10:00.000Z',
    saldoApos: 14650,
  },
  // Maria Santos — acc_002
  {
    id: 'txn_004',
    idConta: 'acc_002',
    tipo: 'transferencia_entrada',
    valor: 1500,
    descricao: 'Recebimento de José da Silva',
    categoria: 'transferencia',
    status: 'concluida',
    dataCriacao: '2026-07-05T14:30:00.000Z',
    saldoApos: 4000,
    nomeContraparte: 'José da Silva',
    contaContraparte: '12345-6',
  },
  {
    id: 'txn_005',
    idConta: 'acc_002',
    tipo: 'pagamento',
    valor: 180.5,
    descricao: 'Pagamento de boleto - Internet',
    categoria: 'pagamento',
    status: 'concluida',
    dataCriacao: '2026-07-12T11:00:00.000Z',
    saldoApos: 3819.5,
  },
  {
    id: 'txn_006',
    idConta: 'acc_002',
    tipo: 'saque',
    valor: 200,
    descricao: 'Saque no caixa eletrônico',
    categoria: 'saque',
    status: 'concluida',
    dataCriacao: '2026-07-18T18:45:00.000Z',
    saldoApos: 3619.5,
  },
  // Carlos Oliveira — acc_003
  {
    id: 'txn_007',
    idConta: 'acc_003',
    tipo: 'deposito',
    valor: 2000,
    descricao: 'Depósito em poupança',
    categoria: 'entrada',
    status: 'concluida',
    dataCriacao: '2026-07-03T09:00:00.000Z',
    saldoApos: 12000,
  },
  {
    id: 'txn_008',
    idConta: 'acc_003',
    tipo: 'transferencia_saida',
    valor: 500,
    descricao: 'Transferência para José da Silva',
    categoria: 'transferencia',
    status: 'concluida',
    dataCriacao: '2026-07-14T15:20:00.000Z',
    saldoApos: 11500,
    nomeContraparte: 'José da Silva',
    contaContraparte: '12345-6',
  },
  {
    id: 'txn_009',
    idConta: 'acc_003',
    tipo: 'pagamento',
    valor: 320,
    descricao: 'Pagamento de boleto - Condomínio',
    categoria: 'pagamento',
    status: 'concluida',
    dataCriacao: '2026-07-22T10:30:00.000Z',
    saldoApos: 11180,
  },
];

export const getMovimentacaoMocks = (): Movimentacao[] =>
  movimentacaoMocks.map((movimentacao) => ({ ...movimentacao }));

export const getMovimentacoesPorConta = (idConta: string): Movimentacao[] =>
  movimentacaoMocks
    .filter((movimentacao) => movimentacao.idConta === idConta)
    .map((movimentacao) => ({ ...movimentacao }));
