export type Role = "user" | "admin";

export interface User {
    id:number;
    name:string;
    email:string;
    password:string;
    role:Role;
    register_date:Date
}
export interface RefreshDb {
    id:number;
    user_id:number;
    family_id:string;
    hash_token:string;
    revoked_at:Date;
    expired_at:Date;
}

export interface Tokens {
    accessToken:string;
    refreshToken:string;
}