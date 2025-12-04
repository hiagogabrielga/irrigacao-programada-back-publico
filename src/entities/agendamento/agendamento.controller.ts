import { Request, Response } from "express";
import { BadRequestResponse, ServerErrorResponse, SuccessResponse } from "../../utils/response.util";
import { getControllerSchedulers } from "../../services/agendamento.service";

export const getAgendamentoControlador = async (req: Request, res: Response) => {
  try {
    const { Id } = req.query;

    if (Id == undefined || Id == "") return BadRequestResponse(res, "Informe do Id!");

    const agendamentos = await getControllerSchedulers(Id as string);
    return SuccessResponse(res, agendamentos)
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}