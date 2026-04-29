import mongoose from "mongoose";

let userSchema = new mongoose.Schema({
    email: String,
    password: String,
    fullName: String,
    phone: Number
}, { timestamps: true })


export const userModel = mongoose.model('user', userSchema)