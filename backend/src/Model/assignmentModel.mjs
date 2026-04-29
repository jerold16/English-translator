import mongoose from 'mongoose';

const assignmentSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    task: { type: String, required: true },
    sentence: { type: String, required: true }, // The target sentence to practice
    assignedUsers: [{ type: mongoose.Schema.Types.ObjectId, ref: 'user' }],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'employee' },
    dueDate: { type: Date },
    status: { type: String, enum: ['active', 'archived'], default: 'active' }
}, { timestamps: true });

export const assignmentModel = mongoose.model('assignment', assignmentSchema);
