import { Request,Response,NextFunction } from "express"
import { getPostsService } from "../services/post.services.js";
const getPosts = async(req:Request,res:Response,next:NextFunction) :Promise<void> => {


    try {   
        const posts = await getPostsService();
        res.status(200).json({
            success:true,
            posts,
        })
        
    } catch (error) {
        next(error);
    }

}

export {
    getPosts
}