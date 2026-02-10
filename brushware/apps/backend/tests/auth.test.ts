import request from "supertest"
import {app} from "./setup"
import { Auth } from "../src/domains/auth";
import Customer from "../src/domains/customer";



describe("POST /auth/login (Customer)", () => {

    beforeEach(async() => {
        // Signup before each test
        const res = await request.agent(app).post("/api/signup").send({
            username: "testuser",
            email: "testuser@example.com",
            password: "testpassword",
            phoneNumber: "123456789",
            companyName: "testcompany",
            contactName: "testcontact",
            address: "testaddress",
            region: "testregion",
            city: "testcity",
            postCode: "testpostcode",
        })

        expect(res.statusCode).toEqual(201)
    })

    afterEach(async () => {
        // Clear database
       await  Auth.deleteMany()
       await Customer.deleteMany()
    })

    test("Should return 401 when user not found", async () => {
       
        const res = await request.agent(app).post("/api/auth/login").send({
            usernameOrEmail: "randomuser",
            password: "randompasssword"
        });

        expect(res.statusCode).toEqual(401)
        expect(res.body.message).toEqual("User does not exist")
    })

    test("Should return 200 when user successfully logged in with email", async () => {
        const res = await request.agent(app).post("/api/auth/login").send({
            usernameOrEmail: "testuser@example.com",
            password: "testpassword"
        });

        expect(res.statusCode).toEqual(200)
    })

    test("Should return access token when user successfully logged in with email", async () => {
        const res = await request.agent(app).post("/api/auth/login").send({
            usernameOrEmail: "testuser@example.com",
            password: "testpassword"
        });

        expect(res.body.accessToken).not.toBeNull()
    })



    test("Should return 401 when user enters wrong password", async () => {
        const res = await request.agent(app).post("/api/auth/login").send({
            usernameOrEmail: "testuser@example.com",
            password: "randompassword"
        });

        expect(res.statusCode).toEqual(401)
        expect(res.body.message).toEqual("Incorrect password")
    })

});

describe("POST /auth/logout", () => {
    beforeEach(async() => {
        // Signup before each test
        const res = await request.agent(app).post("/api/signup").send({
            username: "testuser",
            email: "testuser@example.com",
            password: "testpassword",
            phoneNumber: "123456789",
            companyName: "testcompany",
            contactName: "testcontact",
            address: "testaddress",
            region: "testregion",
            city: "testcity",
            postCode: "testpostcode",
        })

        expect(res.statusCode).toEqual(201)
    })

    test("Should return 200 when user successfully logged out", async () => {
        // sign in first
        const res = await request.agent(app).post("/api/auth/login").send({
            usernameOrEmail: "testuser@example.com",
            password: "testpassword",
        });

        expect(res.statusCode).toEqual(200)

        const token = res.body.accessToken

        // logout
        const res2 = await  request.agent(app).post("/api/auth/logout").set({Authorization: `Bearer ${token}`}).send()

        expect(res2.statusCode).toEqual(200)
    })
})