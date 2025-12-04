import { Middleware } from '../../middleware/middleware.ts';
import express from 'express';
import {
    getEnvUser,
    patchChangeName,
    postAddEnv
} from './ambiente.controller.ts';

const envRouter = express.Router();

envRouter.get("/user", Middleware(), getEnvUser);
envRouter.post("/add", Middleware(), postAddEnv);
envRouter.post("/name", Middleware(), patchChangeName);

export default envRouter;