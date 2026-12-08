import z from "zod"


export const paramSchema = z.object({
    id:z.coerce.number().int().positive().min(1),
})

export type ParamPayload = z.infer<typeof paramSchema>