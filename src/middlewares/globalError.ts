import { Request,Response,NextFunction } from "express"
import { AppError } from "../errors/AppError.js"

export const globalError = (err:unknown,req:Request,res:Response,next:NextFunction) => {



    if(err instanceof AppError) {
        return res.status(err.statusCode).json({
            success:false,
            message:err.message,
            code:err.code,
        })
    }

    return res.status(500).json({
        success:false,
        message:"Sunucu hatasi...",
        code:'SERVER_ERROR'
    })



}