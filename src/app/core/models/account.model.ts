export type TipoConta = 'corrente' | 'poupanca';

export type StatusConta = 'ativa' | 'bloqueada' | 'encerrada';

export interface Conta {
  id: string;
  nomeTitular: string;
  documento: string;
  numeroConta: string;
  agencia: string;
  nomeBanco: string;
  tipo: TipoConta;
  saldo: number;
  saldoDisponivel: number;
  limiteCredito: number;
  status: StatusConta;
  dataAbertura: string;
  dataAtualizacao: string;
  chavesPix: string[];
}
