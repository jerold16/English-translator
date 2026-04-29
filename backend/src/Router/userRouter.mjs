import { Router } from "express";
import { createUserData, findUserDataByToken, getUserByPagination, updateUserData } from "../Controller/userController.mjs";
import { checkCookieAuthToken } from "../Utils/authHandlers.mjs";
import { imageHandler, imageLinkHandler, profileHandler } from "../Utils/mediaHandler.mjs";

export const userRouter = Router()

userRouter.post('/', profileHandler, imageLinkHandler('profile'), createUserData)


userRouter.get('/token', checkCookieAuthToken, findUserDataByToken)

userRouter.put('/:id', profileHandler, imageLinkHandler('profile'), checkCookieAuthToken, updateUserData)

userRouter.get('/', checkCookieAuthToken, getUserByPagination)