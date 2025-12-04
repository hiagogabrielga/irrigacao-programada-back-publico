import mqtt from "mqtt";
import { env } from "../../../env";
import { handleIncomingMessage } from "./mqtt.handlers";

const MQTT_URL = env.MQTT_URL;
const MQTT_USERNAME = env.MQTT_USERNAME;
const MQTT_PASSWORD = env.MQTT_PASSWORD;

export const mqttClient = mqtt.connect(MQTT_URL, {
  username: MQTT_USERNAME,
  password: MQTT_PASSWORD,
  clientId: "api_server_" + Math.random().toString(16).slice(2),
  keepalive: 20,
  reconnectPeriod: 5000,
  connectTimeout: 30_000,
  clean: true,
  protocolVersion: 4,
  resubscribe: true
});

mqttClient.on("connect", () => {
  console.log("🟢 Conectado ao broker MQTT");

  // Assinar tópicos genéricos
  mqttClient.subscribe("esp8266/+/status", (err) => {
    if (!err) console.log("🟡 Subscrito em esp/+/status");
  });

  mqttClient.subscribe("esp8266/+/data", (err) => {
    if (!err) console.log("🟡 Subscrito em esp/+/data");
  });

  // mqttClient.subscribe("$SYS/brokers/+/clients/+/connected", (err) => {
  //   if (!err) console.log("🟡 Subscrito em $SYS/brokers/+/clients/+/connected");
  // });
  
  // mqttClient.subscribe("$SYS/brokers/+/clients/+/disconnected", (err) => {
  //   if (!err) console.log("🟡 Subscrito em $SYS/brokers/+/clients/+/disconnected");
  // });
});

mqttClient.on("message", async (topic, message) => {
  await handleIncomingMessage(topic, message.toString());
});

mqttClient.on("error", (err) => {
  console.error("Erro MQTT:", err);
});