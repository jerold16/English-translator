import { Router } from "express";
import { createBlog, deleteBlog, getAllBlogAndParticular, updateBlog } from "../Controller/blogController.mjs";
import { blogImageHandler, imageLinkHandler } from "../Utils/mediaHandler.mjs";
import { checkCookieAuthToken } from "../Utils/authHandlers.mjs";

export const blogRouter = Router()

blogRouter.post('/', blogImageHandler, imageLinkHandler('blog'), createBlog)

blogRouter.patch('/:slug', blogImageHandler, imageLinkHandler('blog'), updateBlog)

blogRouter.get('/', getAllBlogAndParticular)

blogRouter.delete('/:slug', checkCookieAuthToken, deleteBlog)



