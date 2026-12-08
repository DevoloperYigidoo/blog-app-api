import z from "zod"


export const postSchema = z.object({
    title:z.string().trim().min(1).max(20),
    description:z.string().trim().min(1).max(255).optional(),
})

export type PostPayload = z.infer<typeof postSchema>