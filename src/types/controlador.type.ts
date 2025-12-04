export type Controlador = {
  Id: string,
  IdentificadorPlaca: string,
  Nome: string,
  Ativo: boolean,
  DataCriacao: Date,
  DataAtualizacao: Date,
  TipoAtivacao: number,
  ValorAtivacao: number,
  IdAmbiente?: string,
  IdUsuario: string
}

export type ControladorBasicData = {
  Id: string,
  Nome: string,
  Ativo: boolean,
  TipoAtivacao: number,
  ValorAtivacao: number,
  IdAmbiente?: string
}