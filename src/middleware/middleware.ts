import { Request, Response, NextFunction } from "express";
import { validateToken } from "../utils/token.util";
import { ForbiddenResponse, UnauthorizedResponse } from "../utils/response.util";

export function Middleware(optional: boolean = false) {
  return (req: Request, res: Response, next: NextFunction) => {
    const isMobile : boolean = req.headers.mobile == "true";
    req.isMobile = isMobile;
    let jwt : string | undefined= "";
    
    if(optional) return next();

    if (isMobile) jwt = String(req.headers.token); 
    else jwt = req.cookies.token ?? "";

    if (typeof jwt != "string" || jwt == "" ) return UnauthorizedResponse(res);

    const tokenData = validateToken(jwt);
    
    if (!tokenData.isValid) return ForbiddenResponse(res, "Token inválido!");
    else {
      req.payload = tokenData.payload;
      return next();
    }
  }
}