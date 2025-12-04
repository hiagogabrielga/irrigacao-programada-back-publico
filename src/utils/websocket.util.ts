import { WebSocketServer, WebSocket } from "ws";
import { Server } from "http";
import { NextFunction, Request, Response } from "express";
import { Middleware } from "../middleware/middleware";
import { mqttClient } from "../services/mqtt/mqtt.client";
import { toggleState, openRele } from "../services/mqtt/mqtt.publisher";
import { getESPIdentifier } from "../services/controlador.service";

export const socketsByUser = new Map();
const timersByUser = new Map();

interface WSMessage {
  event: string;
  data: any;
}

let wss: WebSocketServer;

export function initWebSocket(server: Server) {
  const wss = new WebSocketServer({
    noServer: true,
    perMessageDeflate: true
  });

  server.on("upgrade", (req, socket, head) => {
    console.log("🔗 Novo cliente conectado via WebSocket");

    const cookieHeader = req.headers.cookie;
    const cookies: Record<string, string> = {};

    if (cookieHeader) {
      cookieHeader.split(";").forEach(cookie => {
        const [key, ...valueParts] = cookie.trim().split("=");
        cookies[key] = decodeURIComponent(valueParts.join("="));
      });
    }

    // injeta cookies e headers esperados pelo middleware
    (req as any).cookies = cookies;

    const url = new URL(req.url || "", `http://${req.headers.host}`);
    const mobile = url.searchParams.get("mobile") || "false";
    const token = url.searchParams.get("token") || "";

    (req.headers as any).mobile = mobile;
    (req.headers as any).token = token;

    const fakeRes = {
      status: (code: number) => ({
        json: (data: any) => {
          socket.write(
            `HTTP/1.1 ${code} ${data?.message || "Unauthorized"}\r\n\r\n`
          );
          socket.destroy();
        },
        end: () => socket.destroy(),
      }),
    } as unknown as Response;

    const next = () => {
      wss.handleUpgrade(req, socket, head, (ws) => {
        wss.emit("connection", ws, req);

        const currentUserId = (req as any).payload?.Id;
        console.log(currentUserId)
        if (currentUserId) {
          if (!socketsByUser.has(currentUserId)) {
            socketsByUser.set(currentUserId, new Set());
          }
          socketsByUser.get(currentUserId)!.add(ws);

          startPingForUser(currentUserId);
        }
      });
    };

    Middleware(false)(req as Request, fakeRes as Response, next);
  });

  wss.on("connection", (ws: WebSocket) => {
    let currentUserId: string = "";

    console.log("🔗 Novo cliente conectado via WebSocket");

    ws.on('message', (msg) => {
      try {
        const data = JSON.parse(msg.toString());

        if (data.type === "command" && data.payload) {
          handleCommand(data.payload);
          return;
        }
      } catch (e) {
        console.error('WS mensagem inválida:', e);
      }
    });

    ws.on('close', () => {
      console.log("❌ Cliente WebSocket desconectado");

      if (currentUserId && socketsByUser.has(currentUserId)) {
        socketsByUser.get(currentUserId).delete(ws);
        stopPingForUserIfNoSockets(currentUserId);
      }
    });

  });

  console.log("🟢 Servidor WebSocket inicializado");
}

async function handleCommand(payload: any) {
  const { Id, action, tempo } = payload;

  if (!Id) {
    console.warn("⚠️ Comando sem ID de dispositivo:", payload);
    return;
  }

  let espId = await getESPIdentifier(Id)

  switch (action) {
    case "fechar":
      // Abrir o relé com tempo
      openRele(espId, false, 0);
      console.log(`🚀 Comando 'abrir' enviado ao ESP ${espId} (${tempo}s)`);
      break;

    case "abrir":
      // Abrir o relé com tempo
      openRele(espId, true, Number(tempo) || 0);
      console.log(`🚀 Comando 'abrir' enviado ao ESP ${espId} (${tempo}s)`);
      break;

    case "toggle_status":
      toggleState(espId);
      console.log(`🔄 Comando 'toggle_status' enviado ao ESP ${espId}`);
      break;

    default:
      console.warn("⚠️ Ação desconhecida recebida:", action);
  }
}

function startPingForUser(userId: string) {
  if (timersByUser.has(userId)) return; // já existe

  const timer = setInterval(() => {
    mqttClient.publish(`esp8266/${userId}/ping`, '', { qos: 0, retain: false });
  }, 10_000);

  timersByUser.set(userId, timer);
}

function stopPingForUserIfNoSockets(userId: string) {
  const sockets = socketsByUser.get(userId);
  if (!sockets || sockets.size === 0) {
    const t = timersByUser.get(userId);
    if (t) clearInterval(t);
    timersByUser.delete(userId);
  }
}