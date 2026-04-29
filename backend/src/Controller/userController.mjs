import { userModel } from "../Model/userModel.mjs";
import { createToken, sendCookie } from "../Utils/authHandlers.mjs";
import { deleteImageFromFileSystem } from "../Utils/mediaHandler.mjs";
import { comparePassword, hashPassword, paginateData } from "../Utils/util.mjs";



export const createUserData = async (request, response) => {
    let { body } = request
    try {
        let userData = await userModel.findOne({ email: body.email })
        if (userData)
            return response.status(400).send("User already registered with this mail")
        body.password = hashPassword(body.password)
        let userObj = new userModel(body)
        let savedObj = await userObj.save()
        let token = createToken({ id: savedObj._id })
        sendCookie(token, response)
        savedObj.toObject()
        delete savedObj.password
        return response.send(savedObj)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)

    }
}


export const findUserDataByToken = async (request, response) => {
    let { authId } = request
    try {
        let userData = await userModel.findById(authId)
        userData = userData.toObject()
        delete userData.password
        return response.send(userData)
    } catch (error) {
        console.log(error);
        return response.status(401).send(error)
    }
}


export const loginAuthUser = async (request, response) => {
    let { body: { email, password, google } } = request
    try {
        let userData = await userModel.findOne({ email: email })
        if (!userData)
            return response.status(404).send("User Not Found")
        let token = createToken({ id: userData._id })
        if (google) {
            sendCookie(token, response)
            return response.send(userData)
        }
        if (!comparePassword(userData.password, password))
            return response.status(400).send("Password mismatch")
        sendCookie(token, response)
        return response.send(userData)

    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}

export const getUserByPagination = async (request, response) => {
    let { query: { page } } = request
    try {
        page = page || 1
        let limit = 20
        let skip = ((page - 1) * limit) || 0
        let paginatedData = await userModel.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit)
        let allData = await userModel.find({})
        let responseData = paginateData(page, allData, paginatedData, limit)
        return response.send(responseData)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}

export const updateUserData = async (request, response) => {
    let { body, params: { id }, files } = request
    try {
        let prevObj = await userModel.findById(id)
        if (!prevObj) {
            if (files?.profile) {
                deleteImageFromFileSystem(body.profile, 'profile', request)
            }
            return response.status(404).send({ message: 'User not found' })
        }
        if (body.password)
            body.password = hashPassword(body.password)
        let updateData = await userModel.findByIdAndUpdate(id, body, { new: true })
        if (files?.profile && prevObj.profile) {
            deleteImageFromFileSystem(prevObj.profile, 'profile', request)
        }
        updateData = updateData.toObject()
        delete updateData.password
        return response.send(updateData)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}