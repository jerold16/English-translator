import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String,
    empType: {
        type: String,
        enum: ['admin', 'employee', 'student']
    },
    active: {
        type: Boolean,
        default: true
    },
    permissions: {
        userModule: { type: Boolean, default: false },
        employeeModule: { type: Boolean, default: false }
    }
}, { timestamps: true })

export const employeeModel = mongoose.model('employee', employeeSchema)
