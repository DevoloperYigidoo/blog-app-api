import request from "supertest"
import app from "../src/app"
import { it, describe, beforeEach, afterAll, expect } from "vitest"
import pool from "../src/config/db"



beforeEach(async () => {

    await pool.query('truncate users restart identity cascade');


})

afterAll(async () => {

    await pool.end();


})

const registerData = { name: "efe", email: "efe@gmail.com", password: "efe12345" };
const loginData = { ...registerData, name: null };

describe('POST /auth/register', () => {
    it("Register başarılı ise 201 döner ve servisten name ve email döner", async () => {

        const result = await request(app).post('/auth/register').send(registerData);
        expect(result.statusCode).toBe(201);
        expect(result.body.newUser).toHaveProperty('name');
        expect(result.body.newUser).toHaveProperty('email');
    })


    describe('Zod hataları', () => {

        it.each([
            { data: {...registerData , name:null}, expected: false , cause:"name alanı gönderilmezse" },
            { data: {...registerData , name:1}, expected: false , cause:"name alanı number gönderilirse" },
            { data: {...registerData , email:null}, expected: false , cause:"email alanı gönderilmezse" },
            { data: {...registerData , email:1}, expected: false , cause:"email alanı number gönderilirse" },
            { data: {...registerData , email:"yanlis-email.com"}, expected: false , cause:"email alanı yanlış formatta gönderilirse"},
            { data: {...registerData , password:"a".repeat(7)}, expected: false , cause:"password 8 karakterden az gönderilirse"},
            { data: {...registerData , password:123455678999}, expected: false , cause:"password alanı number gönderilirse" },
            { data: {...registerData ,password:null}, expected: false , cause:"password alanı gönderilmezse"},
        ])('  $cause -> $expected', async({ data, expected }) => {
            const result = await request(app).post('/auth/register').send(data);
            expect(result.body.success).toBe(expected);
        })

    })


})



