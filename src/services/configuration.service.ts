import { executeRawSql } from "../database/service.database";
import { Configuration } from "types/configuration.type";

export async function getConfiguration() {
  const sql = "SELECT MqttHost, MqttPort, MqttDeviceUser, MqttDevicePassword FROM Configuracao;"

  return (await executeRawSql(sql))[0] as Configuration;
}