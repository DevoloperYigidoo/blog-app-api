import { Request,Response,NextFunction } from "express"
import { AuthError } from "../errors/AuthError.js";
import jwt from "jsonwebtoken"
import { accessTokenSchema } from "../schemas/auth.schemas.js";
export const authMiddleware = (req:Request,res:Response,next:NextFunction) => {

    const header = req.headers.authorization;

    if(!header || !header.startsWith('Bearer ')) throw new AuthError("Token bulunamadi..." , 401 , 'TOKEN_NOT_FOUND');

    const bearerToken = header.slice(7);

    const decoded = jwt.verify(bearerToken,process.env.ACCESS_SECRET!);

    const result = accessTokenSchema.safeParse(decoded);

    if(!result.success) return;

    req.user = result.data;
    next();

}