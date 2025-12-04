import mysql from "mysql2/promise";
import { env } from '../../env.ts';

export const pool = mysql.createPool({
  host: env.DB_HOST,
  port: Number(env.DB_PORT || 3306),
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_DATABASE
});