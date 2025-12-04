import { executeRawSql } from "../database/service.database";
import { AgendamentoControlador } from "../types/agendamento.type";

export async function getControllerSchedulers(id: string) : Promise<AgendamentoControlador[]> {
  const sql = "SELECT Id, DiasAtivacao, HoraAtivacao, DuracaoAtivacao, Ativo FROM Agendamento WHERE IdControlador = ?;"
  return (await executeRawSql(sql, [id])) as AgendamentoControlador[];
}