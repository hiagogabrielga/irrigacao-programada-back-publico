import { Router } from "express";
import { postAddControlador, getControladorByUser, postChangeControladorEnv, patchChangeName } from "./controlador.controller.ts";
import { Middleware } from "../../middleware/middleware.ts";
const controladorRouter = Router();

controladorRouter.post("/add", Middleware(), postAddControlador);
controladorRouter.get("/user", Middleware(), getControladorByUser);
controladorRouter.post("/env", Middleware(), postChangeControladorEnv);
controladorRouter.patch("/name", Middleware(), patchChangeName);

export default controladorRouter