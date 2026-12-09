import { AppError } from "./AppError.js";

export class CommentError extends AppError{
    constructor(message:string , statusCode:number , code?:string){
        super(message,statusCode,code);
    }
}