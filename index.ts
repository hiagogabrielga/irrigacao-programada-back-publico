import { Server } from "socket.io";
import express from "express";
import helmet from "helmet";
import cookieParser from 'cookie-parser';
import dotenv from "dotenv";
import { env } from './env.ts';
import http from 'http';
import mqtt from "mqtt";
import envRouter from "./src/entities/ambiente/ambiente.router.ts";
import { pool } from "./src/database/connection.database.ts";
import controladorRouter from "./src/entities/controlador/controlador.router.ts";
import authRouter from "./src/entities/auth/auth.router.ts";
import agendamentoRouter from "./src/entities/agendamento/agendamento.router.ts";
import { mqttClient } from "./src/services/mqtt/mqtt.client";
import { initWebSocket } from "./src/utils/websocket.util.ts";
import cors from 'cors'
dotenv.config();

const PORT = env.PORT;
const app = express();
const server = http.createServer(app);
const corsConfig = {
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
};

app.use(express.static("public"));
app.use(cors(corsConfig));

app.use(helmet());
app.use(cookieParser());
app.use(express.json());

app.use("/auth", authRouter)
app.use("/ambiente", envRouter)
app.use("/controlador", controladorRouter)
app.use("/agendamento", agendamentoRouter)

app.get("/time", (req, res) => res.json({ datetime: new Date().toISOString() }));

app.get("/esp8266/:id/send/:cmd", (req, res) => {
  const { id, cmd } = req.params;
  mqttClient.publish(`esp8266/${id}/command`, cmd);
  res.json({ message: `Comando ${cmd} enviado para ${id}` });
});

initWebSocket(server);

server.listen(PORT, '0.0.0.0', async () => {
  console.log("🟡 Inicializando servidor...");
  try {
    const connection = await pool.getConnection();
    connection.ping();
    connection.release();
    console.log("🟢 Conexão ao banco de dados realizada com sucesso!");
  }
  catch {
    console.error("🔴 Tentativa de conxão ao banco de dados falha!");
    server.close();
    return;
  }
  console.log("🟢 Servidor iniciado!");
});