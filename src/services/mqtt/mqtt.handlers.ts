import WebSocket from "ws";
import { setControllerState } from "../controlador.service";
import { socketsByUser } from "../../utils/websocket.util";

export async function handleIncomingMessage(topic: string, payload: string) {
  console.log("📥 Mensagem recebida:", topic, payload);

  const now = new Date().toISOString();

  const parts = topic.split("/");
  const subTopic = parts[parts.length - 1];
  const espId = parts[parts.length - 2];

  switch (subTopic) {
    case "data":
      const json = JSON.parse(payload.toString());
      const userId = json.UserId;
      if (!userId) return;

      // Repassa para TODOS os sockets deste userId
      console.log(userId)
      const sockets = socketsByUser.get(userId);
      if (!sockets) return;
      for (const ws of sockets) {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'device_data', payload: json }));
        }
      }
      break;

    case "status":
      const IdUsuario = await setControllerState(espId, payload == "online");
      if (IdUsuario == undefined) return;

      const socketsUser = socketsByUser.get(IdUsuario);
      if (!socketsUser) return;
      for (const ws of socketsUser) {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'status', payload: { Id: espId.split("_")[1], Status: payload == "online" } }));
        }
      }

      console.log(`[${now}] 📡 Status do ESP ${espId}:`, payload);
      break;

    default:
      console.log(`📨 Mensagem desconhecida de ${espId}:`, payload);
  }
}