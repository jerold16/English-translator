import { blogModel } from "../Model/blogModel.mjs";
import { deleteImageFromFileSystem } from "../Utils/mediaHandler.mjs";
import { paginateData } from "../Utils/util.mjs";



export const createBlog = async (request, response) => {
    let { body } = request
    try {
        let findBlog = await blogModel.findOne({ slug: body.slug })
        if (findBlog) {
            deleteImageFromFileSystem(body.image, 'blog', request)
            return response.status(400).send({ message: 'Slug has been already used' })
        }
        let blogObj = new blogModel(body)
        await blogObj.save()
        return response.send("Blog has been saved")
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const updateBlog = async (request, response) => {
    let { body, params: { slug }, files } = request
    try {
        let oldBlog = await blogModel.findOne({ slug: slug })
        if (slug != body.slug) {
            let findBlog = await blogModel.findOne({ slug: body.slug })
            if (findBlog && files.image) {
                deleteImageFromFileSystem(body.image, 'blog', request)

                return response.status(400).send({ message: 'Slug has been already used' })
            }
        }
        if (files.image) {
            deleteImageFromFileSystem(oldBlog.image, 'blog', request)
        }
        let updateBlog = await blogModel.findOneAndUpdate({ slug: slug }, body, { new: true })
        return response.send(updateBlog)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const getAllBlogAndParticular = async (request, response) => {
    let { query: { slug, page } } = request
    try {
        if (slug) {
            console.log(slug);
            let findBlog = await blogModel.findOne({ slug: slug })
            // console.log(findBlog);
            return response.send(findBlog)
        }
        page = page || 1
        let limit = 20
        let skip = ((page - 1) * limit) || 0
        let paginatedBlog = await blogModel.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit)
        let allBlogs = await blogModel.find({})
        // console.log(paginatedBlog);

        let responseData = paginateData(page, allBlogs, paginatedBlog, limit)
        return response.send(responseData)
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}


export const deleteBlog = async (request, response) => {
    let { params: { slug } } = request
    try {
        let findBlog = await blogModel.findOne({ slug: slug })
        deleteImageFromFileSystem(findBlog.image, 'blog', request)
        await findBlog.deleteOne()
        return response.send("Blog deleted successfully")
    } catch (error) {
        console.log(error);
        return response.status(400).send(error)
    }
}