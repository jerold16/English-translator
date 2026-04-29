import { Router } from "express";
import { employeeRouter } from "./employeeRouter.mjs";
import { mailRouter } from "./mailRouter.mjs";
import { authRouter } from "./authRouter.mjs";
import { blogRouter } from "./blogRouter.mjs";
import { userRouter } from "./userRouter.mjs";
import syllabusRouter from "./syllabusRouter.mjs";
import assignmentRouter from "./assignmentRouter.mjs";

export const indexRouter = Router()

indexRouter.get('/', (request, response) => {
    let paths = [
        `Index Router : /`,
        'Employee Router : /emp',
        'Mail Router : /mail',
        'Auth Router : /auth',
        'Blog Router : /blog',
        'User Router : /user',
        'Syllabus Router : /syllabus',
        'Assignment Router : /assignment'
    ]
    return response.send(`${paths.join(`<br>`)}`)
})

indexRouter.use('/emp', employeeRouter)
indexRouter.use('/mail', mailRouter)
indexRouter.use('/auth', authRouter)
indexRouter.use('/blog', blogRouter)
indexRouter.use('/user', userRouter)
indexRouter.use('/syllabus', syllabusRouter)
indexRouter.use('/assignment', assignmentRouter)