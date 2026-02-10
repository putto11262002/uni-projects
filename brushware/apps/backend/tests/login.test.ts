import { Auth } from "../src/domains/auth"
import Customer from "../src/domains/customer"
import request from "supertest"
import app from "../src/app"
describe("POST /login", () => {
    afterEach(async() => {
        // Clear database after each test
        await Auth.deleteMany()
        await Customer.deleteMany()
    })

    test("Should return 201 when user successfully signed up", async () => {
        const res = await request.agent(app).post("/api/login").send({
            email: "testuser@example.com",
            password: "testpassword",
           
        })

        expect(res.statusCode).toEqual(201)

    })


})