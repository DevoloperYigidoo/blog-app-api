import pool from "../config/db.js"
import { Post } from "../types/post.types.js";

const getPostsService = async() : Promise<Post[]> => {

    const postData = await pool.query<Post>('select * from posts'); 

    return postData.rows;


} 



export {
    getPostsService
}