export type Agendamento = {
  Id: string,
  DiasAtivacao: number,
  HoraAtivacao: string,
  DuracaoAtivacao: string,
  Ativo: boolean,
  ProximaExecucao: Date,
  UltimaExecucao: Date,
  IdControlador: string
}

export type AgendamentoControlador = {
  Id: string,
  DiasAtivacao: number,
  HoraAtivacao: string,
  DuracaoAtivacao: string,
  Ativo: boolean
}