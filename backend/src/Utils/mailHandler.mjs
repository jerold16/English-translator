import nodemailer from 'nodemailer'
import dotenv from 'dotenv'

dotenv.config()
let fromAddress = process.env.FROM_MAIL
let password = process.env.PASSWORD


const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    service: 'gmail',
    secure: false,
    port: 587,
    auth: {
        user: fromAddress,
        pass: password
    },
    tls: {
        rejectUnauthorized: false
    }
})


export let sendMail = async (data) => {

    let options = {
        from: process.env.FROM_MAIL,
        to: data.to,
        subject: data?.subject,
        text: data.text,
        html: data.html
    }
    console.log(options, fromAddress, password);

    try {
        let result = await transporter.sendMail(options);
        console.log("Email sended successfully", result);
        return null

    } catch (error) {
        console.log(error, 'Error occured while sending');
        return error
    }
}