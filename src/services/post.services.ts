import pool from "../config/db.js"
import { PostError } from "../errors/PostError.js";
import { PostPayload } from "../schemas/post.schemas.js";
import { Role } from "../types/auth.types.js";
import { AddPostPayload, Post, UpdatePostPayload } from "../types/post.types.js";
import { ownerControl } from "../utils/auth/ownerControl.js";

const getPostsService = async (): Promise<Post[]> => {

    const postData = await pool.query<Post>('select u.name , p.title , p.description , p.created_at , p.updated_at  from posts p join users u on u.id = p.user_id');

    return postData.rows;


}

const getPostsMeService = async (userId: number): Promise<Post[]> => {

    const postData = await pool.query<Post>('select * from posts where user_id = $1', [userId]);

    return postData.rows;


}
const getPostByIdService = async (id: number): Promise<Post> => {

    const postData = await pool.query<Post>('select u.name , p.title , p.description , p.created_at,p.updated_at from posts p join users u on u.id = p.user_id where p.id = $1', [id]);

    if (!postData.rows[0]) throw new PostError("Post bulunamadi...", 404, 'POST_NOT_FOUND');

    return postData.rows[0];


}

const addPostService = async ({ title, description }: PostPayload, userId: number): Promise<AddPostPayload> => {

    const newPost = await pool.query<AddPostPayload>('insert into posts(user_id , title , description) values($1,$2,$3) returning title , description , created_at', [userId, title, description]);

    if (!newPost.rows[0]) throw new PostError("Post eklenemedi...", 404, 'POST_DID_NOT_ADD');

    return newPost.rows[0]




}

const updatePostService = async({title,description} : PostPayload,userId: number, role: Role, postId: number): Promise<UpdatePostPayload> => {


    const findPost = await pool.query<Pick<Post, 'user_id'>>('select user_id from posts where id = $1', [postId])

    const post = findPost.rows[0];
    if (!post) throw new PostError("Post bulunamadi...", 404, 'POST_NOT_FOUND');



    ownerControl(userId, role, post.user_id);

    const updatedPost = await pool.query<UpdatePostPayload>('update posts set title = $1 , description = COALESCE($2, description) , updated_at = now() where id = $3 returning title,description,updated_at ' , [title,description,postId]);

    if(!updatedPost.rows[0]) throw new PostError("Post güncellenemedi..." , 404 , 'POST_DID_NOT_UPDATE');

    return updatedPost.rows[0];

}



const deletePostService = async(userId: number, role: Role, postId: number): Promise<void> => {


    const findPost = await pool.query<Pick<Post, 'user_id'>>('select user_id from posts where id = $1', [postId])

    const post = findPost.rows[0];
    if (!post) throw new PostError("Post bulunamadi...", 404, 'POST_NOT_FOUND');

    ownerControl(userId, role, post.user_id);

    await pool.query('delete from posts where id = $1', [postId]);

}






export {
    getPostsService,
    getPostsMeService,
    getPostByIdService,
    addPostService,
    updatePostService,
    deletePostService
}