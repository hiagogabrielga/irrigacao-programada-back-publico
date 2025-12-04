export type user = {
  Id: string,
  Nome: string,
  Email: string,
  Hash?: string,
  DataCriacao: Date,
  DataAtualizacao: Date
}

export type tokenClaim = {
  Id: string,
  Nome: string,
  Email: string
}

export type tokenVerify = {
  isValid: boolean,
  payload?: tokenClaim
}