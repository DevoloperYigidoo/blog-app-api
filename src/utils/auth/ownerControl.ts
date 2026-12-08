import pool from "../../config/db.js";
import { AuthError } from "../../errors/AuthError.js";
import { Role } from "../../types/auth.types.js";

export const ownerControl = async(userId:number,role:Role,postId:number) => {

    const findPost = await pool.query<Post>('select user_id from posts where id = $1 ' , [postId]);
    if(!findPost.rows[0]) throw new PostError("Post bulunamadi..." , 404 , 'POST_NOT_FOUND');


    if(role !== 'admin') {
        if(userId !== findPost.rows[0].user_id) throw new AuthError("Yetkiniz bulunmuyor..." , 403 , 'PERMISSION_DENIED');
    }
    


}