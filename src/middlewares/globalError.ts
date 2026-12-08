import { Request, Response, NextFunction } from "express"
import { AppError } from "../errors/AppError.js"
import pg from "pg"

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