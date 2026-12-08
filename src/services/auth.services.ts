import pool from "../config/db.js";
import { RegisterPayload } from "../schemas/auth.schemas.js"
import bcrypt from "bcrypt"
import { User } from "../types/auth.types.js";
import { AuthError } from "../errors/AuthError.js";
const registerService = async({name,email,password}: RegisterPayload) : Promise<Pick<User , 'email' | 'name'>>  => {


    const hashedPassword = await bcrypt.hash(password,10);

    const newUser = await pool.query<Pick<User , 'name' | 'email' >>('insert into users(name,email,password) values($1,$2,$3) returning name,email' , [name,email,hashedPassword]);
    if(!newUser.rows[0]) throw new AuthError("Kayıt olunamadi..." ,404,"REGISTERED_FAILED");
    
    return newUser.rows[0];

}

export {
    registerService
}