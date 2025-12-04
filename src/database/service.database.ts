import { pool } from "./connection.database";

export const executeRawSql = async (sqlQuery: string, params?: any[]) : Promise<any> => {
  const connection = await pool.getConnection();
  const dbResponse = await connection.query(sqlQuery, params);
  connection.release();
  return dbResponse[0];
}