import mongoose from 'mongoose';

const submissionSchema = new mongoose.Schema({
    assignmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'assignment', required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'user', required: true },
    audioUrl: { type: String, required: true }, // URL to the audio file on the server
    transcript: { type: String }, // Optional AI-generated transcript
    marks: { type: Number, default: null }, // To be assigned by admin
    feedback: { type: String, default: '' }, // Admin feedback
    status: { type: String, enum: ['pending', 'submitted', 'graded'], default: 'submitted' },
    submittedAt: { type: Date, default: Date.now }
}, { timestamps: true });

export const submissionModel = mongoose.model('submission', submissionSchema);
