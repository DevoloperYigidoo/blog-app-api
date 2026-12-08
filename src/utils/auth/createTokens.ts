import jwt from "jsonwebtoken"
import { Role } from "../../types/auth.types.js"
import crypto from "crypto"

export const createAccessToken = (user_id:number,role:Role) : string => {

    const accessToken = jwt.sign(
        {user_id,role},
        process.env.ACCESS_SECRET as string,
        {expiresIn:'15m'}
    )

    return accessToken;

}

export const createRefreshToken = (user_id:number) : string => {

    const refreshToken = jwt.sign(
        {user_id},
        process.env.REFRESH_SECRET as string,
        {expiresIn:'7d' , jwtid:crypto.randomUUID()}
    )

    return refreshToken;

}