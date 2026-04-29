import mongoose from "mongoose";

const blogSchema = new mongoose.Schema({
    title: String,
    description: String,
    content: String,
    image: String,
    slug: String,

    metaDescription: String,
    metaTitle: String,
}, { timestamps: true })

export const blogModel = mongoose.model('blogs', blogSchema)