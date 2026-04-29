import { userModel } from "../Model/userModel.mjs";
import { sendMail } from "../Utils/mailHandler.mjs";
import { generateOTP, getCurrentTime } from "../Utils/util.mjs";
import { generateOtpMailHtml } from "../Utils/mailTemplates.mjs";

export const adminMailOtpAuth = async (request, response) => {
    try {
        let otp = generateOTP()
        let mailOptions = {
            to: process.env.ADMIN_MAIL,
            subject: `Admin authentication for the verification at ${getCurrentTime()}`,
            text: `Dear admin\n This is the OTP for the verification ${otp}`,
            html: generateOtpMailHtml(
                'Admin',
                otp,
                "A secure action was requested on the Merida Admin Panel. Please use this one-time password (OTP) to authenticate securely:"
            )
        }
        let mailResult = await sendMail(mailOptions)
        if (mailResult)
            return response.status(400).send(mailResult)
        return response.send({ otp, message: 'Otp has been sended successfully' })
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const userMailOtpAuth = async (request, response) => {
    let { params: { mail } } = request
    try {
        let otp = generateOTP()
        let userData = await userModel.findOne({ email: mail })
        let mailOptions = {
            to: mail,
            subject: `Mail authentication from the Merida at ${getCurrentTime()}`,
            text: `Dear ${userData ? userData.fullName : 'User'}\n This is the OTP : ${otp} for the verification.`,
            html: generateOtpMailHtml(
                userData ? userData.fullName : 'User',
                otp,
                "Thank you for registering with Merida. To complete your account setup and verify your email address, please use the following one-time password (OTP):"
            )
        }
        let mailStatus = await sendMail(mailOptions)
        if (mailStatus)
            return response.status(400).send({ error: mailStatus, message: 'Error while sending mail' })
        return response.send({ otp, message: 'Otp has been sended successfully' })
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}