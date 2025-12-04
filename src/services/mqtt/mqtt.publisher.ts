import { mqttClient } from "./mqtt.client";

function sendCommandToESP(espId: string, command: string, data?: any) {
  const topic = `esp8266/${espId}/command`;
  const payload = JSON.stringify({ command, data });
  mqttClient.publish(topic, payload);
  console.log(`🚀 Comando enviado para ${espId}:`, payload);
}

export function openRele(espId: string, state: boolean, timeInS: number) {
  const payload = { state, time: Math.trunc(timeInS) };
  sendCommandToESP(espId, "rele", payload);
}

export function toggleState(espId: string) {
  sendCommandToESP(espId, "toggle_status");
}