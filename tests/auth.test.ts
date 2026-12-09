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

const authenticatedUser = async (registerData: any, loginData: any) => {

    await request(app).post('/auth/register').send(registerData);
    return await request(app).post('/auth/login').send(loginData);

}

const registerData = { name: "efe", email: "efe@gmail.com", password: "efe12345" };
const loginData = { ...registerData, name: null };

describe('POST /auth/register', () => {
    it("Register başarılı ise 201 döner ve servisten name ve email döner", async () => {

        const result = await request(app).post('/auth/register').send(registerData);
        expect(result.statusCode).toBe(201);
        expect(result.body.newUser).toHaveProperty('name');
        expect(result.body.newUser).toHaveProperty('email');
    })

    it("kayıtlı olan email ile kayıt olunmaya çalışılırsa 409 döner ", async () => {

        await request(app).post('/auth/register').send(registerData);
        const result = await request(app).post('/auth/register').send(registerData);
        expect(result.statusCode).toBe(409);

    })


    describe('Zod hataları', () => {

        it.each([
            { data: { ...registerData, name: null }, expected: false, cause: "name alanı gönderilmezse" },
            { data: { ...registerData, name: 1 }, expected: false, cause: "name alanı number gönderilirse" },
            { data: { ...registerData, email: null }, expected: false, cause: "email alanı gönderilmezse" },
            { data: { ...registerData, email: 1 }, expected: false, cause: "email alanı number gönderilirse" },
            { data: { ...registerData, email: "yanlis-email.com" }, expected: false, cause: "email alanı yanlış formatta gönderilirse" },
            { data: { ...registerData, password: "a".repeat(7) }, expected: false, cause: "password 8 karakterden az gönderilirse" },
            { data: { ...registerData, password: 123455678999 }, expected: false, cause: "password alanı number gönderilirse" },
            { data: { ...registerData, password: null }, expected: false, cause: "password alanı gönderilmezse" },
        ])('  $cause -> $expected ve 400 döner', async ({ data, expected }) => {
            const result = await request(app).post('/auth/register').send(data);
            expect(result.body.success).toBe(expected);
            expect(result.statusCode).toBe(400);
        })

    })


})


describe('POST /auth/login', () => {

    it("Login başarılı olunca cookie'ye refreshToken kaydedilir , istemciye accessToken gönderilir ve 200 döner", async () => {


        const result = await authenticatedUser(registerData, loginData);


        expect(result.statusCode).toBe(200);
        expect(result.body).toHaveProperty('accessToken');
        expect(result.headers["set-cookie"]).toBeDefined();

    })

    it("Şifre db'deki şifre ile uyuşmazsa 401 döner", async () => {

        const result = await authenticatedUser(registerData, { ...loginData, email: "yanlis-email@gmail.com" });

        expect(result.statusCode).toBe(401);


    })

    it("Email db'deki email ile uyuşmazsa 401 döner", async () => {

        const result = await authenticatedUser(registerData, { ...loginData, password: "yanlis-sifre" });

        expect(result.statusCode).toBe(401);

    })

    describe('Zod hataları', () => {

        it.each([
            { data: { ...registerData, email: null }, expected: false, cause: "email alanı gönderilmezse" },
            { data: { ...registerData, email: 1 }, expected: false, cause: "email alanı number gönderilirse" },
            { data: { ...registerData, email: "yanlis-email.com" }, expected: false, cause: "email alanı yanlış formatta gönderilirse" },
            { data: { ...registerData, password: "a".repeat(7) }, expected: false, cause: "password 8 karakterden az gönderilirse" },
            { data: { ...registerData, password: 123455678999 }, expected: false, cause: "password alanı number gönderilirse" },
            { data: { ...registerData, password: null }, expected: false, cause: "password alanı gönderilmezse" },
        ])('  $cause -> $expected ve 400 döner', async ({ data, expected }) => {
            const result = await request(app).post('/auth/login').send(data);
            expect(result.body.success).toBe(expected);
            expect(result.statusCode).toBe(400);
        })


    })

})


describe('POST /auth/refresh', () => {

    it("Refersh işlemi başarılı ise istemciye yeni accessToken ,  200 döner ve  cookiedeki refreshTokenda yenilenir", async () => {

        await request(app).post('/auth/register').send(registerData);
        const agent = request.agent(app);
        const login = await agent.post('/auth/login').send(loginData);

        const result = await agent.post('/auth/refresh');
        expect(result.statusCode).toBe(200);
        expect(result.body).toHaveProperty('accessToken');
        expect(result.headers["set-cookie"]).toBeDefined();
        expect(result.headers["set-cookie"]).not.toEqual(login.headers["set-cookie"]);
    })

    it("refreshToken gönderilmezse 401 döner ve cookide olan refreshToken silinir", async () => {

        const result = await request(app).post('/auth/refresh');
        expect(result.statusCode).toBe(401);
        expect(result.headers["set-cookie"][0]).toContain('1970 00:00:00');


    })

    it("kullanılmış bi refresh  token gönderilirse 403 döner ve cookide'ki token silinir (Reuse detection)", async () => {

        await request(app).post('/auth/register').send(registerData);
        const agent = request.agent(app);
        const login = await agent.post('/auth/login').send(loginData);

        const refresh = await agent.post('/auth/refresh');

        const refresh2 = await request(app).post('/auth/refresh').set("Cookie", login.headers["set-cookie"]);

        expect(refresh2.statusCode).toBe(403);
        expect(refresh2.headers["set-cookie"][0]).not.toEqual(refresh.headers["set-cookie"][0]);
        expect(refresh2.headers["set-cookie"][0]).toContain('1970 00:00:00');

    })


})


describe('POST /auth/logout', () => { 
    it("Logout başarılı olursa 200 döner ve cookideki refreshToken silinir" , async() => {

        await request(app).post('/auth/register').send(registerData);


        const login = await request(app).post('/auth/login').send(loginData);

        const result = await request(app).post('/auth/logout').set("Cookie" , login.headers["set-cookie"][0]);
        
        console.log(result.headers["set-cookie"][0]);

        expect(result.statusCode).toBe(200);
        expect(result.headers["set-cookies"]).not.toEqual(login.headers["set-cookie"]);

    })

    
 })



