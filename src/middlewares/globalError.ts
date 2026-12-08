import { Request, Response, NextFunction } from "express"
import { AppError } from "../errors/AppError.js"
import pg from "pg"
import jwt from "jsonwebtoken"

export const globalError = (err: unknown, req: Request, res: Response, next: NextFunction) => {

    console.log(err);
    if (err instanceof pg.DatabaseError) {
        if (err.code === '23505' && err.constraint === 'users_email_key') {
            return res.status(409).json({
                success: false,
                message: "Bu email kullanılıyor farklı bir email ile kayıt olunuz lütfen...",
                code: 'INVALID_EMAIL'
            })
        }
    }


    if(err instanceof jwt.TokenExpiredError){
        return res.status(401).json({
            success:false,
            message:"Token süresi dolmuştur...",
            code:'TOKEN_EXPIRED'
        })
    }

     if(err instanceof jwt.JsonWebTokenError){
        return res.status(401).json({
            success:false,
            message:"Token geçersizdir",
            code:'INVALID_TOKEN'
        })
    }




    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message,
            code: err.code,
        })
    }

    return res.status(500).json({
        success: false,
        message: "Sunucu hatasi...",
        code: 'SERVER_ERROR'
    })



}