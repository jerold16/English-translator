import jwt from 'jsonwebtoken'
import { employeeModel } from '../Model/employeeModel.mjs'
import { userModel } from '../Model/userModel.mjs'
import { generateOTP, getCurrentTime } from './util.mjs'
import { sendMail } from './mailHandler.mjs'
import { generateOtpMailHtml } from './mailTemplates.mjs'


export const createToken = (userObj) => {
    let token = jwt.sign(userObj, process.env.AUTH_SCRECT)
    return token
}

export const checkCookieAuthToken = (request, response, next) => {
    try {
        let token = request?.cookies?.milanaAuthLogin
        // console.log(token);
        if (!token)
            return response.status(401).send("Unauthorized Log : No token is there")
        jwt.verify(token, process.env.AUTH_SCRECT, (err, data) => {
            if (err) {
                console.log(err);
                return response.status(400).send(err)
            }
            response.cookie('milanaAuthLogin', token, {
                httpOnly: true,
                secure: process.env.NODE_ENV == 'production',
                sameSite: 'Strict',
                maxAge: 24 * 60 * 60 * 1000
            })
            // console.log(data);

            request.authId = data.id
            next()
        })
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}



export const logOut = (request, response) => {
    try {
        response.clearCookie('milanaAuthLogin', {
            httpOnly: true,
            secure: process.env.NODE_ENV == 'production',
            sameSite: 'Strict',
            maxAge: 24 * 60 * 60 * 1000
        })
        return response.send("Logged out successfully")
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const forgotPasswordMail = async (request, response) => {
    let { query: { mail, type } } = request
    try {
        let otp = generateOTP()
        let findData = type == 'emp' ? await employeeModel.findOne({ email: mail }) : await userModel.findOne({ email: mail })
        if (!findData)
            return response.status(401).send(` ${type == 'emp' ? "Employee" : 'User'} not found`)
        let options = {
            to: findData.email,
            subject: `Otp verification for the Forgot Password at ${getCurrentTime()}`,
            text: `This is the OTP ${otp} for the mail verification`,
            html: generateOtpMailHtml(
                findData.fullName ? findData.fullName : 'User',
                otp,
                "We received a request to reset the password for your Merida account. Please use the following one-time password (OTP) to securely reset your credentials:"
            )
        }
        let mailResult = await sendMail(options)
        if (mailResult)
            return response.send(400).send(mailResult)
        return response.send({ otp, message: "Mail has been sended" })

    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const sendCookie = (token, response) => {
    response.cookie('milanaAuthLogin', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV == 'production',
        sameSite: 'Strict',
        maxAge: 24 * 60 * 60 * 1000
    })
}