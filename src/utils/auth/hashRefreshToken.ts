import crypto from "crypto"
export const hashRefreshToken = (refresh_token:string) : string => {

    const hashedToken = crypto.createHash('sha256').update(refresh_token).digest('hex');

    return hashedToken


}