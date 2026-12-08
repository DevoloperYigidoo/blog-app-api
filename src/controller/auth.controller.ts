import { Request,Response,NextFunction } from "express"

const register = async(req:Request,res:Response,next:NextFunction) => {

    try {

        const newUser = await registerService(req.body);
        return res.status(201).json({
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