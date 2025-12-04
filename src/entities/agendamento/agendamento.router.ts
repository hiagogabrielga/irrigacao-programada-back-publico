import express from 'express';
import {
    getAgendamentoControlador
} from './agendamento.controller.ts';

const agendamentoRouter = express.Router();

agendamentoRouter.get("/controlador", getAgendamentoControlador);

export default agendamentoRouter;