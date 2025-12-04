import { Request, Response } from "express";
import { BadRequestResponse, ServerErrorResponse, SuccessResponse } from "../../utils/response.util";
import { addEnv, changeEnvName, getEnvByUser } from '../../services/ambiente.service';

export const getEnvUser = async (req: Request, res: Response) => {
  try {
    const controladores = await getEnvByUser(req.payload!.Id);
    return SuccessResponse(res, controladores)
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}

export const postAddEnv = async (req: Request, res: Response) => {
  try {
    const { Nome } = req.body;

    if (Nome == undefined || Nome == "") return BadRequestResponse(res, "Informe o nome do ambiente!"); 
    addEnv(req.payload!.Id, Nome);
    return SuccessResponse(res)
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}

export const patchChangeName = async (req: Request, res: Response) => {
  try {
    const { Id, Nome } = req.body;
    
    if ([Id, Nome].includes(undefined)) return BadRequestResponse(res, "Informe todos os dados!");

    await changeEnvName(Id, Nome);
    SuccessResponse(res);
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}