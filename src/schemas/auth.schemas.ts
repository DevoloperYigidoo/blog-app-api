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

export const accessTokenSchema = z.object({
    userId:z.number().int().positive(),
    role:z.enum(["user" , "admin"]),
})

export const refreshTokenSchema = z.object({
    userId:z.number().int().positive(),
    jti:z.string()
})

export type RegisterPayload = z.infer<typeof registerSchema>;
export type LoginPayload = z.infer<typeof loginSchema>;
export type AccessPayload = z.infer<typeof accessTokenSchema>;
export type RefreshPayload = z.infer<typeof refreshTokenSchema>;