import { pool } from "../database/connection.database.ts";

export const usuarioService = {
  async listarTudo() {
    return "get all";
  },
  async buscarPorId(id: any) {
    return "get by id";
  },
  async criar(data: any) {
    return "post";
  },
  async editarParcial(id: any, data: any) {
    return "pacth";
  },
  async editarCompleto(id: any, data: any) {
    return "put";
  },
  async deletar(id: any) {
    return "delete";
  },
};
