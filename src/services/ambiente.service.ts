import { Controlador, ControladorBasicData } from "types/controlador.type.ts";
import { executeRawSql } from "../database/service.database.ts";
import { v4 as uuidv4 } from 'uuid';
import { Ambiente } from "types/ambiente.type.ts";

export async function getEnvByUser(idUsuario: string) : Promise<Ambiente[]> {
  const sql = "SELECT Id, Nome, IdUsuario FROM Ambiente WHERE IdUsuario = ?;";

  const ambientes : Ambiente[] = await executeRawSql(sql, [idUsuario]);
  return ambientes;
}

export async function addEnv(idUsuario: string, nome: string) : Promise<undefined> {
  const sql = "INSERT INTO Ambiente (Id, Nome, IdUsuario) VALUES (?,?,?);";
  await executeRawSql(sql, [uuidv4(), nome, idUsuario]);
}

export async function envExists(id: string) : Promise<boolean> {
  const sql = "SELECT Id FROM Ambiente WHERE Id = ?;"
  return ((await executeRawSql(sql, [id])) as any[]).length > 0;
}

export async function changeEnvName(id: string, nome: string) : Promise<undefined>{
  const sql = "UPDATE Ambiente SET Nome = ? WHERE Id = ?";
  await executeRawSql(sql, [nome, id]);
}