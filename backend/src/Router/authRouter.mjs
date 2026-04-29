import { Router } from "express";
import { forgotPasswordMail } from "../Utils/authHandlers.mjs";
import { loginAuthUser } from "../Controller/userController.mjs";

export const authRouter = Router()



// Forgot password
authRouter.get('/forgot', forgotPasswordMail)

// User login

authRouter.post('/user', loginAuthUser)