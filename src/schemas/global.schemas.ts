import z from "zod"


export const paramSchema = z.object({
    id:z.coerce.number().int().positive().min(1),
    comment_id:z.coerce.number().int().positive().min(1).optional(),
})

export type ParamPayload = z.infer<typeof paramSchema>