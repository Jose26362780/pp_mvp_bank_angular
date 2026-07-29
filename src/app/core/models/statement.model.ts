import { Movimentacao } from './transaction.model';

export interface Extrato {
  id: string;
  idConta: string;
  inicioPeriodo: string;
  fimPeriodo: string;
  saldoInicial: number;
  saldoFinal: number;
  totalCreditos: number;
  totalDebitos: number;
  movimentacoes: Movimentacao[];
  dataGeracao: string;
}
