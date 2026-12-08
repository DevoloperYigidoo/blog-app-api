import { Request, Response, NextFunction } from "express"
import { getPostsMeService, getPostsService, getPostByIdService, addPostService, updatePostService , deletePostService } from "../services/post.services.js";
const getPosts = async (req: Request, res: Response, next: NextFunction): Promise<void> => {


    try {
        const posts = await getPostsService();
        res.status(200).json({
            success: true,
            posts,
        })

    } catch (error) {
        next(error);
    }

}

const getPostsMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {


    try {

        const { userId } = req.user;

        const myPosts = await getPostsMeService(userId);
        res.status(200).json({
            success: true,
            myPosts,
        })

    } catch (error) {
        next(error);
    }

}

const getPostById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {


    try {

        const { id } = req.validatedParam


        const post = await getPostByIdService(id);
        res.status(200).json({
            success: true,
            post,
        })

    } catch (error) {
        next(error);
    }

}

const addPost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {


    try {

        const { userId } = req.user
        const newPost = await addPostService(req.body, userId);
        res.status(201).json({
            success: true,
            message: "Post başarıyla eklenmiştir...",
            newPost
        })

    } catch (error) {
        next(error);
    }

}

const updatePost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {


    try {
        const { userId, role } = req.user
        const post = req.validatedParam

        const updatedPost = await updatePostService(req.body,userId, role, post.id);
        res.status(200).json({
            success: true,
            message: "Post başarıyla Güncellenmiştir...",
            updatedPost
        })

    } catch (error) {
        next(error);
    }

}


const deletePost = async (req: Request, res: Response, next: NextFunction): Promise<void> => {


    try {

        const { userId, role } = req.user
        const post = req.validatedParam

        await deletePostService(userId, role, post.id);
        res.status(200).json({
            success: true,
            message: "Post başarıyla silinmiştir...",
        })

    } catch (error) {
        next(error);
    }

}

export {
    getPosts,
    getPostsMe,
    getPostById,
    addPost,
    updatePost,
    deletePost
}