import { Router } from "express";
import {
    createEmployee, findEmployeeByToken,
    getEmployeeData, signInEmployee, updateEmployeeDetail
} from "../Controller/employeeController.mjs";
import { checkCookieAuthToken, logOut } from "../Utils/authHandlers.mjs";

export const employeeRouter = Router()

// Create employee
employeeRouter.post('/createEmp', createEmployee)

// Signin employee
employeeRouter.post('/signin', signInEmployee)

// Get the employee by the token
employeeRouter.get('/token', checkCookieAuthToken, findEmployeeByToken)

// log out of the browser
employeeRouter.get('/logout', checkCookieAuthToken, logOut)

// update the employee details
employeeRouter.patch('/update', updateEmployeeDetail)


// get all employee or particular employee
employeeRouter.get('/data', checkCookieAuthToken, getEmployeeData)
