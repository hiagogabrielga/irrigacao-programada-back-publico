import { Request, Response } from "express";
import { BadRequestResponse, NotFoundResponse, ServerErrorResponse, SuccessResponse } from "../../utils/response.util";
import { 
  addControllerInitial, 
  changeControllerEnv, 
  changeControllerName, 
  cleanController, 
  controllerExists, 
  getControllerByUser 
} from '../../services/controlador.service';
import { getConfiguration } from "../../services/configuration.service";
import { responseAddControlador } from "../../types/return.type";
import { envExists } from "../../services/ambiente.service";

export const postAddControlador = async (req: Request, res: Response) => {
  try {
    if (!req.isMobile) return BadRequestResponse(res, "Este recurso não deve ser acessado via Web!");
    
    const { identificador } =   req.body;
    if (identificador == undefined) return BadRequestResponse(res, "Informe um identificador!");
    
    const configuration = await getConfiguration();
    
    let idControlador = await cleanController(identificador, req.payload!.Id);
    if (idControlador == false) idControlador = await addControllerInitial(identificador, req.payload!.Id);
    
    if (typeof idControlador == "boolean") ServerErrorResponse(req, res, "Falha ao adicionar um controlador!");
    else {
      const response : responseAddControlador = {
        Id: idControlador,
        IdUser: req.payload!.Id,
        Identifier: identificador,
        Mqtt: configuration
      };

      return SuccessResponse(res, response);
    }
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}

export const getControladorByUser = async (req: Request, res: Response) => {
  try {
    const controladores = await getControllerByUser(req.payload!.Id);
    return SuccessResponse(res, controladores)
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}

export const postChangeControladorEnv = async (req: Request, res: Response) => {
  try {
    const { Id, IdAmbiente } = req.body;

    if ([Id, IdAmbiente].includes(undefined)) return BadRequestResponse(res, "Informe todos os dados!");
    
    if(!(await controllerExists(Id))) return NotFoundResponse(res, `Controlador não encontrado com o Id '${Id}'.`);
    if(!(await envExists(IdAmbiente))) return NotFoundResponse(res, `Ambiente não encontrado com o Id '${Id}'.`);
    
    await changeControllerEnv(Id, IdAmbiente);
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

    await changeControllerName(Id, Nome);
    SuccessResponse(res);
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
}