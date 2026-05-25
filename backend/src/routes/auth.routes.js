import { Router } from "express";
import { login, register, logout, getProfile } from "../controllers/auth.controller.js";
import { auth } from "../middlewares/auth.middleware.js";


export const authRouter = Router();

authRouter.post("/login", login);
authRouter.post("/register", register);
authRouter.post("/logout", logout);
authRouter.get("/verify", auth, getProfile);