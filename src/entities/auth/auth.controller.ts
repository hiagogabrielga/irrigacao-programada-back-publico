import { Request, Response } from 'express';
import { getUser, setUser } from '../../services/auth.service';
import { generateToken } from '../../utils/token.util';
import {
  SuccessResponse,
  ServerErrorResponse,
  NotFoundResponse,
  BadRequestResponse
} from '../../utils/response.util';
import { env } from '../../../env';

export const loginAuth = async (req: Request, res: Response) => {
  try {
    const isMobile : boolean = req.headers.mobile == "true";
    const { email, senha } = req.body;

    if ([email, senha].includes(undefined)) { BadRequestResponse(res); return }

    const responseUser = await getUser(email, senha);

    if (typeof responseUser == 'boolean') { NotFoundResponse(res, "Usuário ou senha errados!"); return }

    const token = generateToken(responseUser);

    let responseContent : any = {
      user: responseUser
    };

    if(isMobile) {
      responseContent.jwt = token;
    }
    else {
      res.cookie('token', token, { maxAge: 3600 * 1000 * 24 * 30, httpOnly: true, sameSite: 'strict', secure: env.NODE_ENV === 'production', path: "/" });
    }

    SuccessResponse(res, responseContent);
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
};

export const registerAuth = async (req: Request, res: Response) => {
  try {
    const { email, nome, senha } = req.body;

    const responseResgiter = await setUser(email, nome, senha);

    if (responseResgiter) { SuccessResponse(res); return }
    else { BadRequestResponse(res); return }
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
};

export const logoutAuth = async (req: Request, res: Response) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      sameSite: 'strict',
      secure: process.env.NODE_ENV === 'production',
      path: '/',
    });

    SuccessResponse(res);
  }
  catch (ex) {
    ServerErrorResponse(req, res, JSON.stringify(ex));
  }
};