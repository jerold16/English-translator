import { employeeModel } from "../Model/employeeModel.mjs";
import { createToken } from "../Utils/authHandlers.mjs";
import { comparePassword, hashPassword } from "../Utils/util.mjs";

export const createEmployee = async (request, response) => {
    let { body } = request
    try {
        let findEmployee = await employeeModel.findOne({ email: body.email })
        if (findEmployee)
            return response.status(400).send({ message: "Employee with this mail already exist" })
        body.password = hashPassword(body.password)
        let empObj = new employeeModel(body)
        let saveObj = await empObj.save()
        return response.send(saveObj)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const signInEmployee = async (request, response) => {
    let { body: { userName, password } } = request
    try {
        let findEmployee = await employeeModel.findOne({ email: userName })
        if (!findEmployee)
            return response.status(404).send("Employee not found")
        if (comparePassword(findEmployee.password, password)) {
            let token = createToken({ id: findEmployee._id })
            // Sending the cookie to the frontend
            console.log(token);
            response.cookie('milanaAuthLogin', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV == 'production',
                sameSite: 'Strict',
                maxAge: 24 * 60 * 60 * 1000
            })
            let obj = { ...findEmployee }
            delete obj.password
            return response.send(obj)
        } else {
            return response.status(400).send("Password mismatched")
        }
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const findEmployeeByToken = async (request, response) => {
    let { authId } = request
    try {

        // console.log(authId);

        if (!authId)
            return response.status(404).send("Id not found")
        let employee = await employeeModel.findById(authId)
        let empObj = { ...employee }
        delete empObj.password
        // console.log(empObj, employee);

        return response.send(empObj)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const updateEmployeeDetail = async (request, response) => {
    let { body } = request
    try {
        // console.log(body);
        
        if (body.password)
            body.password = hashPassword(body.password)
        let updateData = await employeeModel.findOneAndUpdate({ $or: [{ email: body.email }, { _id: body._id }] }, body, { new: true })
        return response.send(updateData)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const getEmployeeData = async (request, response) => {
    let { query: { id } } = request
    try {
        if (id) {
            let findParticularData = await employeeModel.findById(id)
            return findParticularData ? response.send(findParticularData) : response.status(404).send("Employee not found")
        }
        let allEmployee = await employeeModel.find({}).sort({ createdAt: -1 })
        return response.send(allEmployee)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}