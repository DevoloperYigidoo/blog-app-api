import { AppError } from "./AppError.js";

export class AuthError extends AppError{

    constructor(message:string,statusCode:number,code:string){
        super(message,statusCode,code);
    }
}