import { Request,Response,NextFunction } from "express"
import { addCommentService, getCommentsService , updateCommentService,deleteCommentService } from "../services/comment.services.js";

const getComments = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {

    try {

        const param = req.validatedParam

        const comments  = await getCommentsService(param.id);
        res.status(200).json({
            success:true,
            comments,
        });
        
    } catch (error) {
        next(error)
    }

}


const addComment = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {


    try {
        const {userId} = req.user;
        const param = req.validatedParam

        await addCommentService(userId,param.id , req.body);
        res.status(201).json({
            success:true,
            message:"Yorum başarıyla eklenmiştir...",
        });
        
    } catch (error) {
        next(error)
    }

}

const updateComment = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {


    try {
        const {userId,role} = req.user;
        const param = req.validatedParam


        const updatatedComment = await updateCommentService(userId,role,param.id,param.comment_id,req.body);
        res.status(200).json({
            success:true,
            message:"Yorum başarıyla güncellenmiştir...",
            updatatedComment
        });
        
    } catch (error) {
        next(error)
    }

}


const deleteComment = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {


    try {
        const {userId,role} = req.user;
        const param = req.validatedParam


        await deleteCommentService(userId,role,param.id,param.comment_id);
        res.status(200).json({
            success:true,
            message:"Yorum başarıyla silinmiştir...",
        });
        
    } catch (error) {
        next(error)
    }

}

export {
    getComments,
    addComment,
    updateComment,
    deleteComment,
}