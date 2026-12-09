import z from "zod"

export const commentSchema = z.object({
    user_id:z.coerce.number().int().positive(),
    post_id:z.coerce.number().int().positive(),
    content:z.string().trim().min(1).max(255)
});


export type CommentPayload = z.infer<typeof commentSchema>;