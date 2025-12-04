import { Middleware } from '../../middleware/middleware.ts';
import express from 'express';
import {
    loginAuth,
    registerAuth,
    logoutAuth
} from './auth.controller.ts';

const authRouter = express.Router();

authRouter.post("/", loginAuth);
authRouter.post("/logout", Middleware(), logoutAuth)
authRouter.post("/register", registerAuth);

export default authRouter;