import pool from "../config/db.js";
import { LoginPayload, refreshTokenSchema, RegisterPayload } from "../schemas/auth.schemas.js"
import bcrypt from "bcrypt"
import crypto from "crypto"
import jwt from "jsonwebtoken"
import { RefreshDb, Tokens, User } from "../types/auth.types.js";
import { AuthError } from "../errors/AuthError.js";
import { createAccessToken, createRefreshToken } from "../utils/auth/createTokens.js";
import { hashRefreshToken } from "../utils/auth/hashRefreshToken.js";
import { verifyRefreshToken } from "../utils/auth/verifyRefreshToken.js";
const registerService = async({name,email,password}: RegisterPayload) : Promise<Pick<User , 'email' | 'name'>>  => {


    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await pool.query<Pick<User , 'name' | 'email' >>('insert into users(name,email,password) values($1,$2,$3) returning name,email' , [name,email,hashedPassword]);
    if(!newUser.rows[0]) throw new AuthError("Kayıt olunamadi..." ,404,"REGISTERED_FAILED");
    
    return newUser.rows[0];

}

const loginService = async({email,password} : LoginPayload) : Promise<Tokens> => {

    const findUser = await pool.query<Pick<User , 'password' | 'id' | 'role'>>('select * from users where email = $1 ', [email]);
    const user = findUser.rows[0];
    
    if(!user) throw new AuthError('Email veya şifre hatalı...' , 401 , 'INVALID_INFORMATION');

    const comparePassword = await bcrypt.compare(password , user.password);
    if(!comparePassword) throw new AuthError("Email veya şifre hatalı..." , 401 , 'INVALID_INFORMATION');

    const accessToken = createAccessToken(user.id,user.role);
    const refreshToken =createRefreshToken(user.id);
    const family_id = crypto.randomUUID();
    const expired_at = new Date(Date.now() + 7 * 24 * 60 *60 *1000);


    await pool.query('insert into refresh_token(user_id,hash_token,family_id,expired_at) values ($1,$2,$3,$4)' , [user.id,hashRefreshToken(refreshToken) , family_id,expired_at]);

    return {accessToken,refreshToken}





}

const refreshService = async(refresh_token:string) : Promise<Tokens> => {

    const {userId} = verifyRefreshToken(refresh_token);

    const findUser = await pool.query<Pick<User , 'id' | 'role'>>('select id , role from users where id = $1',[userId]);

    const user = findUser.rows[0];

    if(!user) throw new AuthError("Kullanıcı bulunamadi..." , 404 , 'USER_NOT_FOUND');

    const hashedRefreshToken = hashRefreshToken(refresh_token);

    const client = await pool.connect();

    try {


        await client.query('BEGIN');

        const rotatedData = await client.query<Pick <RefreshDb , 'family_id'>>('update refresh_token set revoked_at = now() where user_id = $1 and hash_token = $2 and revoked_at is null and expired_at > now() returning family_id ' , [userId,hashedRefreshToken])

        const rotated = rotatedData.rows[0];

        if(!rotated) {

            await client.query('ROLLBACK');

            const exixtingData = await client.query<Pick<RefreshDb , 'family_id' | 'revoked_at'>>('select family_id,revoked_at from refresh_token where user_id = $1 and hash_token = $2',[userId,hashedRefreshToken]);

            const exixting = exixtingData.rows[0];

            if(exixting && exixting.revoked_at !== null) {

                await client.query('update refresh_token set revoked_at = now() where family_id = $1 and revoked_at is null ' , [exixting.family_id]);

                throw new AuthError("Yetkisiz giriş tespit edilmiştir..." , 403 , 'REUSE_DETECTION');

            }

            throw new AuthError("Token geçersiz veya süresi dolmuştur..." , 401 , 'INVALID_TOKEN'); 

        }


        const newRefreshToken = createRefreshToken(user.id);
        const newAccessToken = createAccessToken(user.id,user.role);
        const expired_at = new Date(Date.now() + 7 * 24 * 60 *60 *1000);

        await client.query('insert into refresh_token (user_id,family_id,hash_token,expired_at) values($1,$2,$3,$4)' , [user.id,rotated.family_id,hashRefreshToken(newRefreshToken),expired_at]);



        await client.query('COMMIT');

        
        return {accessToken:newAccessToken,refreshToken:newRefreshToken};

    } catch (error) {
        await client.query('ROLLBACK');
        throw error
    }finally{
        client.release();
    }


}

const logoutService = async(refresh_token:string) => {

    const {userId} = verifyRefreshToken(refresh_token);

    const refreshDb = await pool.query<Pick<RefreshDb , 'id'>>('update refresh_token set revoked_at = now() where user_id = $1 and hash_token = $2 and revoked_at is null returning id', [userId,hashRefreshToken(refresh_token)]);
    
    if(!refreshDb.rows[0]) throw new AuthError("Token geçersizdir..." , 401 , 'INVALID_TOKEN');



    
}

export {
    registerService,
    loginService,
    refreshService,
    logoutService
}