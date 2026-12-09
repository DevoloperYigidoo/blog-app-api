import pool from "../config/db.js";
import { PostError } from "../errors/PostError.js";
import { Comment } from "../types/comment.types.js";
import { Post } from "../types/post.types.js";

const getCommentsService = async(postId:number) : Promise<Comment[]> => {

    const findPost = await pool.query<Post>('select * from posts where id = $1' , [postId] );

    const post = findPost.rows[0];

    if(!post) throw new PostError("Post bulunamadi..." , 404 , 'POST_NOT_FOUND');

    const findComments = await pool.query('select u.name , c.content ,  from comments c join users u on u.id = c.user_id where post_id = $1' , [postId]);

    const comments = findComments.rows

    return comments

    



}

export {
    getCommentsService
}