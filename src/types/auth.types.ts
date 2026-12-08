export type Role = "user" | "admin";

export interface User {
    id:number;
    name:string;
    email:string;
    password:string;
    role:Role;
    register_date:Date
}

export interface Tokens {
    accessToken:string;
    refreshToken:string;
}