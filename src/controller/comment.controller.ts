import { Request,Response,NextFunction } from "express"
import { getCommentsService } from "../services/comment.services.js";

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

export {
    getComments
}