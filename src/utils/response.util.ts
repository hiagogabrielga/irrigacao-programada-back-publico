import { Response,Request } from "express";
import { ResponseContent } from "../types/return.type";

export const SuccessResponse = (response: Response, payload?: object) => {
  const responsePayload: ResponseContent = { success: true, payload: payload };
  response.status(200).json(responsePayload);
};

export const UnauthorizedResponse = (response: Response, message: string = "Identificação necessária para este recurso!") => {
  const responsePayload: ResponseContent = { 
    success: false,
    error: {
      message: message,
      code: 401
    }
  };
  response.status(401).json(responsePayload);
};

export const BadRequestResponse = (response: Response, message: string = "Os dados enviados não estão de acordo com o esperado.") => {
  const responsePayload: ResponseContent = { 
    success: false,
    error: {
      message: message,
      code: 400
    }
  };
  response.status(400).json(responsePayload);
};

export const ForbiddenResponse = (response: Response, message: string = "Você não possuí acesso a este conteúdo!") => {
  const responsePayload: ResponseContent = { 
    success: false,
    error: {
      message: message,
      code: 403
    }
  };
  response.status(403).json(responsePayload);
};

export const NotFoundResponse = (response: Response, message: string = "Recurso não encontrado em nossos servidores!") => {
  const responsePayload: ResponseContent = { 
    success: false,
    error: {
      message: message,
      code: 404
    }
  };
  response.status(404).json(responsePayload);
};

export const ServerErrorResponse = (request: Request, response: Response, exception: string, message: string = "Ocorreu um erro interno do servidor!") => {
  const responsePayload: ResponseContent = { 
    success: false,
    error: {
      message: message,
      code: 500
    }
  };
  console.error(`🔴 Endpoint: ${request.url}. Erro 500: ${exception}`);
  response.status(500).json(responsePayload);
};