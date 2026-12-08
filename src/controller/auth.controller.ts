import { Request,Response,NextFunction } from "express"
import { registerService } from "../services/auth.services.js";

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

export {
    register
}