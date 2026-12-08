import jwt from "jsonwebtoken"
import { Role } from "../../types/auth.types.js"
import crypto from "crypto"

export const createAccessToken = (user_id:number,role:Role) : string => {

    const accessToken = jwt.sign(
        {userId:user_id,role:role},
        process.env.ACCESS_SECRET!,
        {expiresIn:'15m'}
    )

    return accessToken;

}

export const createRefreshToken = (user_id:number) : string => {

    const refreshToken = jwt.sign(
        {userId:user_id},
        process.env.REFRESH_SECRET!,
        {expiresIn:'7d' , jwtid:crypto.randomUUID()}
    )

    return refreshToken;

}