import { Auth } from "../src/domains/auth"
import Customer from "../src/domains/customer"
import request from "supertest"
import {app} from "./setup"
describe("POST /signup", () => {
    afterEach(async() => {
        // Clear database after each test
        await Auth.deleteMany()
        await Customer.deleteMany()
    })

    test("Should return 201 when user successfully signed up", async () => {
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

    test("Should return 400 when user already exists", async () => {
        // Signup first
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

        // Signup again
        const res2 = await request.agent(app).post("/api/signup").send({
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

        expect(res2.statusCode).toEqual(400)
    })


    test("Should return 400 when user enters invalid email", async () => {

        const res = await request.agent(app).post("/api/signup").send({
            username: "testuser",
            email: "testuser",
            password: "testpassword",
            phoneNumber: "123456789",
            companyName: "testcompany",
            contactName: "testcontact",
            address: "testaddress",
            region: "testregion",
            city: "testcity",
            postCode: "testpostcode",
        })

        expect(res.statusCode).toEqual(400)
    })

})