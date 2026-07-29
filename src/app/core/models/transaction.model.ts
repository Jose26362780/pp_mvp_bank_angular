export type TipoMovimentacao =
  | 'deposito'
  | 'saque'
  | 'transferencia_entrada'
  | 'transferencia_saida'
  | 'pagamento';

export type StatusMovimentacao = 'concluida' | 'pendente' | 'falhou';

export interface Movimentacao {
  id: string;
  idConta: string;
  tipo: TipoMovimentacao;
  valor: number;
  descricao: string;
  categoria?: string;
  status: StatusMovimentacao;
  dataCriacao: string;
  saldoApos: number;
  nomeContraparte?: string;
  contaContraparte?: string;
}
