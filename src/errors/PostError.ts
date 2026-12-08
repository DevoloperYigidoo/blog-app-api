import { AppError } from "./AppError.js";

export class PostError extends AppError{
    constructor(message:string,public statusCode:number , public code?:string){
        super(message,statusCode,code);
    }
}