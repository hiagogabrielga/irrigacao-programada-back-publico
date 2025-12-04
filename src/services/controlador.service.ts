import { Controlador, ControladorBasicData } from "types/controlador.type.ts";
import { executeRawSql } from "../database/service.database.ts";
import { v4 as uuidv4 } from 'uuid';

export async function cleanController(identificador: string, idUsuario: string) : Promise<boolean | string> {
  const sql = "SELECT * FROM Controlador WHERE IdentificadorPlaca = ? LIMIT 1;"
  const sqlDelete = "DELETE FROM Controlador WHERE IdentificadorPlaca = ?;"

  const res : Controlador[] = await executeRawSql(sql, [identificador])

  if (res.length > 0 && res[0].IdUsuario != idUsuario) {
    await executeRawSql(sqlDelete, [identificador]);
    return false;
  }

  return res.length != 0 ? res[0].Id : false;
}

export async function controllerExists(id: string) : Promise<boolean> {
  const sql = "SELECT Id FROM Controlador WHERE Id = ?;"
  return ((await executeRawSql(sql, [id])) as any[]).length > 0;
}

export async function addControllerInitial(identificador: string, idUsuario: string) : Promise<string | boolean> {
  try {
    const sql = "INSERT INTO Controlador (Id, IdentificadorPlaca, Nome, Ativo, IdUsuario) VALUES (?,?,?,?,?);";
  
    const id = uuidv4();
  
    await executeRawSql(sql, [id, identificador, identificador.toUpperCase(), 0, idUsuario]);
    return id;
  }
  catch {
    return false;
  }
}

export async function getControllerByUser(idUsuario: string) : Promise<ControladorBasicData[]>{
  const sql = "SELECT Id, Nome, Ativo, TipoAtivacao, ValorAtivacao, IdAmbiente FROM Controlador WHERE IdUsuario = ?;";

  const controladores : ControladorBasicData[] = await executeRawSql(sql, [idUsuario]);
  return controladores;
}

export async function getESPIdentifier(id: string) : Promise<string>{
  const sql = "SELECT IdentificadorPlaca FROM Controlador WHERE Id = ?;";

  const identificador = await executeRawSql(sql, [id]);
  return identificador[0]["IdentificadorPlaca"] + "_" + id;
}

export async function changeControllerEnv(id: string, idAmbiente: string) : Promise<undefined>{
  const sql = "UPDATE Controlador SET IdAmbiente = ? WHERE Id = ?";
  await executeRawSql(sql, [idAmbiente, id]);
}

export async function changeControllerName(id: string, nome: string) : Promise<undefined>{
  const sql = "UPDATE Controlador SET Nome = ? WHERE Id = ?";
  await executeRawSql(sql, [nome, id]);
}

export async function setControllerState(espId: string, state: boolean) : Promise<string | undefined>{
  const sqlValidate = "SELECT IdentificadorPlaca, IdUsuario FROM Controlador WHERE Id = ? LIMIT 1;";
  const sql = "UPDATE Controlador SET Ativo = ? WHERE Id = ?;";

  const id = espId.split("_")[1];
  const identificador = espId.split("_")[0];

  const validate = await executeRawSql(sqlValidate, [id]);

  console.log(validate.length == 0 || validate[0]["IdentificadorPlaca"] != identificador)
  if(validate.length == 0 || validate[0]["IdentificadorPlaca"] != identificador) return undefined;

  await executeRawSql(sql, [state, id]);
  return validate[0]["IdUsuario"];
}