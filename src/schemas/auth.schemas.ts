import {z} from "zod";



export const registerSchema = z.object({
    name:z.string().trim().min(1).max(25),
    email:z.email().trim().min(1).max(100),
    password:z.string().trim().min(8).max(155),
})

export const loginSchema = z.object({
    email:z.email().trim().min(1).max(100),
    password:z.string().trim().min(8).max(155),
})

export type RegisterPayload = z.infer<typeof registerSchema>;
export type LoginPayload = z.infer<typeof loginSchema>;