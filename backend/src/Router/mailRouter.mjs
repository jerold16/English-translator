import { Router } from "express";
import { adminMailOtpAuth, userMailOtpAuth } from "../Controller/mailController.mjs";

export const mailRouter = Router()

mailRouter.get('/admin', adminMailOtpAuth)


mailRouter.get('/user/:mail', userMailOtpAuth)