import { Extrato } from '../models/statement.model';
import { getMovimentacoesPorConta } from './transation';

export const extratoMock: Extrato = {
  id: 'stmt_001',
  idConta: 'acc_001',
  inicioPeriodo: '2026-07-01T00:00:00.000Z',
  fimPeriodo: '2026-07-31T23:59:59.000Z',
  saldoInicial: 7000,
  saldoFinal: 14650,
  totalCreditos: 8000,
  totalDebitos: 350,
  movimentacoes: getMovimentacoesPorConta('acc_001'),
  dataGeracao: '2026-07-29T12:00:00.000Z',
};

export const extratosMock: Extrato[] = [
  extratoMock,
  {
    id: 'stmt_002',
    idConta: 'acc_002',
    inicioPeriodo: '2026-07-01T00:00:00.000Z',
    fimPeriodo: '2026-07-31T23:59:59.000Z',
    saldoInicial: 2500,
    saldoFinal: 3619.5,
    totalCreditos: 1500,
    totalDebitos: 380.5,
    movimentacoes: getMovimentacoesPorConta('acc_002'),
    dataGeracao: '2026-07-29T12:00:00.000Z',
  },
  {
    id: 'stmt_003',
    idConta: 'acc_003',
    inicioPeriodo: '2026-07-01T00:00:00.000Z',
    fimPeriodo: '2026-07-31T23:59:59.000Z',
    saldoInicial: 10000,
    saldoFinal: 11180,
    totalCreditos: 2000,
    totalDebitos: 820,
    movimentacoes: getMovimentacoesPorConta('acc_003'),
    dataGeracao: '2026-07-29T12:00:00.000Z',
  },
];

export const getExtratoMock = (): Extrato => ({
  ...extratoMock,
  movimentacoes: extratoMock.movimentacoes.map((movimentacao) => ({ ...movimentacao })),
});

export const getExtratosPorConta = (idConta: string): Extrato[] =>
  extratosMock
    .filter((extrato) => extrato.idConta === idConta)
    .map((extrato) => ({
      ...extrato,
      movimentacoes: extrato.movimentacoes.map((movimentacao) => ({ ...movimentacao })),
    }));
