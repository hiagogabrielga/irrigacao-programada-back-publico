import { tokenVerify, user } from "../types/user.type";
import path from 'path';
import fs from 'fs';
import jwt from 'jsonwebtoken';

const privateKey = fs.readFileSync(path.join(process.cwd(), 'private.key'), 'utf8');
const publicKey = fs.readFileSync(path.join(process.cwd(), 'public.key'), 'utf8');

export const generateToken = (user: user) : string => jwt.sign(user, privateKey, { algorithm: 'RS256', expiresIn: '30d' });

export const validateToken = (token: string) : tokenVerify => {
  const response: tokenVerify = {
    isValid: false
  };

  try {
    jwt.verify(token, publicKey);

    const claims = jwt.decode(token);

    if(typeof claims == "object" && claims != null) {
      response.isValid = true;
      response.payload = {
        Id: claims['Id'],
        Nome: claims['Nome'],
        Email: claims['Email']
      }
      return response;
    }
    return response;
  }
  catch {
    return response;
  }
}