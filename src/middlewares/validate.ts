import { Request,Response,NextFunction } from "express"
import z from "zod";
import { AppError } from "../errors/AppError.js";

export const validateBody = <T>(schema:z.ZodType<T>) => {

    return (req:Request,res:Response,next:NextFunction) : void => {

        const result = schema.safeParse(req.body);
        if(!result.success) throw new AppError("Uygun formatta giriniz lütfen..." , 400 , 'INVALID_DATA');

        req.body = result.data;
        next();


    }
}

export const validateParam = <T>(scheama:z.ZodType<T>) => {

    return (req:Request,res:Response,next:NextFunction) => {

        const result = scheama.safeParse(req.params);

        if(!result.success) throw new AppError("Uygun formatta giriniz lütfen..." , 400 , 'INVALID_DATA');

        req.validatedParam = result.data
        next();

    }

}