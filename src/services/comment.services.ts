import pool from "../config/db.js";
import { CommentError } from "../errors/CommentError.js";
import { PostError } from "../errors/PostError.js";
import { CommentPayload } from "../schemas/comment.schemas.js";
import { Role } from "../types/auth.types.js";
import { Comment } from "../types/comment.types.js";
import { Post } from "../types/post.types.js";
import { ownerControl } from "../utils/auth/ownerControl.js";

const getCommentsService = async (postId: number): Promise<Comment[]> => {

    const findPost = await pool.query<Post>('select * from posts where id = $1', [postId]);

    const post = findPost.rows[0];

    if (!post) throw new PostError("Post bulunamadi...", 404, 'POST_NOT_FOUND');

    const findComments = await pool.query('select u.name , c.content from comments c join users u on u.id = c.user_id where post_id = $1', [postId]);

    const comments = findComments.rows

    return comments





}

const addCommentService = async (userId: number, postId: number, { content }: CommentPayload): Promise<void> => {

    const findPost = await pool.query<Post>('select * from posts where id = $1', [postId]);

    const post = findPost.rows[0];

    if (!post) throw new PostError("Post bulunamadi...", 404, 'POST_NOT_FOUND');

    const newComment = await pool.query('insert into comments(user_id,post_id,content) values($1,$2,$3) returning id', [userId, postId, content]);

    if (!newComment.rows[0]) throw new CommentError("Yorum eklenemedi...", 500, 'COMMENT_DID_NOT_ADD');




}

const updateCommentService = async (userId: number,role:Role ,  postId: number ,  commentId:number , {content} : CommentPayload ): Promise<Pick<Comment , 'content'>> => {

    const findComment = await pool.query<Comment>('select * from comments where post_id = $1 and id = $2', [postId,commentId]);

    const comment = findComment.rows[0];

    if (!comment) throw new CommentError("Yorum bulunamadi...", 404, 'COMMENT_NOT_FOUND');

    ownerControl(userId,role,comment.user_id);

    const updatedComment = await pool.query<Pick<Comment , 'content'>>('update comments set content = COALESCE($1, content) , updated_at = now() where id = $2 returning content' , [content,commentId]);

    if(!updatedComment.rows[0]) throw new CommentError("Yorum güncellenemedi..." , 500 , 'COMMENT_DID_NOT_UPDATE');

    return updatedComment.rows[0];
}


const deleteCommentService = async (userId: number,role:Role ,  postId: number ,  commentId:number ): Promise<void> => {

    const findComment = await pool.query<Comment>('select * from comments where post_id = $1 and id = $2', [postId,commentId]);

    const comment = findComment.rows[0];

    if (!comment) throw new CommentError("Yorum bulunamadi...", 404, 'COMMENT_NOT_FOUND');

    ownerControl(userId,role,comment.user_id);

    const deletedComment = await pool.query('delete from comments where id = $1' , [commentId]);

    if(!deletedComment.rows[0]) throw new CommentError("Yorum silinemedi..." , 500 , 'COMMENT_DID_NOT_DELETE');

}

export {
    getCommentsService,
    addCommentService,
    updateCommentService,
    deleteCommentService,
}