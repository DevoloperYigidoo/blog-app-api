import { Request,Response,NextFunction } from "express"
import { loginService, logoutService, refreshService, registerService } from "../services/auth.services.js";
import { cookieOptions } from "../utils/auth/cookieOptions.js";
import { AuthError } from "../errors/AuthError.js";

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

const refresh = async(req:Request,res:Response,next:NextFunction): Promise<void> => {

    try {
        const {refresh_token} = req.cookies;

        const {accessToken,refreshToken} = await refreshService(refresh_token);

        res.cookie('refresh_token' , refreshToken , cookieOptions);

        res.status(200).json({
            success:true,
            accessToken
        })


        
    } catch (error) {
        if(error instanceof AuthError && (error.statusCode === 401 || error.statusCode === 403) ) {
            res.clearCookie('refresh_token',{path:'/' , sameSite:'lax' , secure:false , httpOnly:true});
        }
        next(error);
    }


}

const logout = async(req:Request,res:Response,next:NextFunction) : Promise<void> => {


    try {

        const {refresh_token} = req.cookies;
        await logoutService(refresh_token);
        res.clearCookie('refresh_token' ,{path:'/' , sameSite:'lax' , secure:false , httpOnly:true});
        res.status(200).json({
            success:true,
            message:"Başarıyla çıkış yapılmıştır...",
        })
        
    } catch (error) {
      
        next(error);
    }

}

export {
    register,
    login,
    refresh,
    logout
}