import pool from "../config/db.js"
import { Post } from "../types/post.types.js";

const getPostsService = async() : Promise<Post[]> => {

    const postData = await pool.query<Post>('select * from posts'); 

    return postData.rows;


} 

const getPostsMeService = async(userId:number) : Promise<Post[]> => {

    const postData = await pool.query<Post>('select * from posts where user_id = $1', [userId]); 

    return postData.rows;


} 



export {
    getPostsService,
    getPostsMeService
}