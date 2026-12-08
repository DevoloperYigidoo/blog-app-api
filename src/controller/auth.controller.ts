import { Request,Response,NextFunction } from "express"
import { loginService, registerService } from "../services/auth.services.js";
import { cookieOptions } from "../utils/auth/cookieOptions.js";

const register = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {

    try {

        const newUser = await registerService(req.body);
        res.status(201).json({
            success:true,
            message:"Başarıyla kayıt olunmuştur...",
            newUser
        })
        
    } catch (error) {
        next(error);
    }

}


const login = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {

    try {

        const {accessToken,refreshToken} = await loginService(req.body);
        res.cookie('refresh_token' , refreshToken , cookieOptions)
        res.status(200).json({
            success:true,
            message:"Başarıyla giriş yapılmıştır...",
            accessToken
        })

        
        
    } catch (error) {
        next(error);
    }

}

export {
    register,
    login
}