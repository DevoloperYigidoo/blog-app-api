import { AuthError } from "../../errors/AuthError.js";
import { Role } from "../../types/auth.types.js";

export const ownerControl = (userId:number,role:Role,postOwner:number) => {

    
    if(role !== 'admin') {
        if(userId !== postOwner) {
            throw new AuthError("Yetkiniz bulunmuyor..." , 403 , 'PERMISSION DENIED');
            
        }
    }


}