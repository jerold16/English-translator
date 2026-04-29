import mongoose from "mongoose";

const syllabusSchema = mongoose.Schema({
    sentence: {
        type: String,
        required: true,
        trim: true
    },
    difficulty: {
        type: String,
        default: 'Beginner',
        enum: ['Beginner', 'Intermediate', 'Advanced']
    }
}, { timestamps: true });

export const syllabusModel = mongoose.model('syllabus', syllabusSchema);
