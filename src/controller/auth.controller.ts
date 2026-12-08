import { Request,Response,NextFunction } from "express"
import { loginService, registerService } from "../services/auth.services.js";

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

        const tokens = await loginService(req.body);
        res.status(200).json({
            success:true,
            message:"Başarıyla giriş yapılmıştır...",
            tokens
        })
        
    } catch (error) {
        next(error);
    }

}

export {
    register,
    login
}