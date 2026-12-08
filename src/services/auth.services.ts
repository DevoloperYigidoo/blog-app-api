import pool from "../config/db.js";
import { LoginPayload, RegisterPayload } from "../schemas/auth.schemas.js"
import bcrypt from "bcrypt"
import crypto from "crypto"
import { Tokens, User } from "../types/auth.types.js";
import { AuthError } from "../errors/AuthError.js";
import { createAccessToken, createRefreshToken } from "../utils/auth/createTokens.js";
import { hashRefreshToken } from "../utils/auth/hashRefreshToken.js";
const registerService = async({name,email,password}: RegisterPayload) : Promise<Pick<User , 'email' | 'name'>>  => {


    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await pool.query<Pick<User , 'name' | 'email' >>('insert into users(name,email,password) values($1,$2,$3) returning name,email' , [name,email,hashedPassword]);
    if(!newUser.rows[0]) throw new AuthError("Kayıt olunamadi..." ,404,"REGISTERED_FAILED");
    
    return newUser.rows[0];

}

const loginService = async({email,password} : LoginPayload) : Promise<Tokens> => {

    const findUser = await pool.query<Pick<User , 'password' | 'id' | 'role'>>('select * from users where email = $1 ', [email]);
    const user = findUser.rows[0];
    
    if(!user) throw new AuthError('Email veya şifre hatalı...' , 404 , 'INVALID_INFORMATION');

    const comparePassword = await bcrypt.compare(password , user.password);
    if(!comparePassword) throw new AuthError("Email veya şifre hatalı..." , 404 , 'INVALID_INFORMATION');

    const accessToken = createAccessToken(user.id,user.role);
    const refreshToken =createRefreshToken(user.id);
    const family_id = crypto.randomUUID();
    const expired_at = new Date(Date.now() + 7 * 24 * 60 *60 *1000);


    await pool.query('insert into refresh_token(user_id,hash_token,family_id,expired_at) values ($1,$2,$3,$4)' , [user.id,hashRefreshToken(refreshToken) , family_id,expired_at]);

    return {accessToken,refreshToken}





}

export {
    registerService,
    loginService
}