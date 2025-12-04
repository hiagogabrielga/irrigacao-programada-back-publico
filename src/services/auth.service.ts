import { executeRawSql } from "../database/service.database";
import { user } from "../types/user.type";
import bcrypt from 'bcrypt';

export async function getUser(email: string, senha: string) : Promise<user | boolean> {
  let sql = `SELECT Id, Nome, Email, Hash, DataCriacao, DataAtualizacao FROM Usuario WHERE email = ?;`
  
  const userResponse = await executeRawSql(sql, [email]);
  
  if(userResponse.length == 0) return false;
  if(userResponse[0].Hash == undefined && senha != userResponse[0].cpf.slice(-5)) return false;
  else if(userResponse[0].Hash != undefined && !(await bcrypt.compare(senha, userResponse[0].Hash!))) return false;

  let usuario : user = {
    Id: userResponse[0].Id,
    Nome: userResponse[0].Nome,
    Email: userResponse[0].Email,
    DataCriacao: userResponse[0].DataCriacao,
    DataAtualizacao: userResponse[0].DataAtualizacao
  };

  return usuario;
};

export async function setUser(email: string, nome: string, senha: string) : Promise<boolean> {
  try {
    let sqlSelect = "SELECT Id FROM Usuario WHERE email = ?";
    var resSelect = await executeRawSql(sqlSelect, [email]);
    if(resSelect.length > 0) return false;

    const senhaCriptografada = await bcrypt.hash(senha, 10);
    let sqlInsert = "INSERT INTO Usuario (Id, Nome, Email, Hash) VALUES (uuid(), ?, ?, ?);"
    
    await executeRawSql(sqlInsert, [nome, email, senhaCriptografada]);
    return true;
  }
  catch {
    return false;
  }
};