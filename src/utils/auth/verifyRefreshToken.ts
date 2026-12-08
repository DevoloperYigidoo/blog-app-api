import { AuthError } from "../../errors/AuthError.js";
import jwt from "jsonwebtoken";
import { RefreshPayload, refreshTokenSchema } from "../../schemas/auth.schemas.js";

export const verifyRefreshToken = (refresh_token: string) : RefreshPayload =>  {


    if (!refresh_token) throw new AuthError("Token geçersizdir...", 401, 'TOKEN_NOT_FOUND');

    const decoded = jwt.verify(refresh_token, process.env.REFRESH_SECRET!);

    const result = refreshTokenSchema.safeParse(decoded);
    if (!result.success) throw new AuthError("Geçersiz token..." , 401 , 'INVALID_TOKEN');

    return result.data


}