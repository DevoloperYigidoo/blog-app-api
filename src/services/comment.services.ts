import pool from "../config/db.js";
import { CommentError } from "../errors/CommentError.js";
import { PostError } from "../errors/PostError.js";
import { CommentPayload } from "../schemas/comment.schemas.js";
import { Comment } from "../types/comment.types.js";
import { Post } from "../types/post.types.js";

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

export {
    getCommentsService,
    addCommentService
}