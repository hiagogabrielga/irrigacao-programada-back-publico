import { Configuration } from "./configuration.type"

export type ResponseContent = {
  success: boolean,
  error?: {
    message: string,
    code: number
  }
  payload?: object
}

export type responseAddControlador = {
  Id: string,
  IdUser: string,
  Identifier: string,
  Mqtt: Configuration
}