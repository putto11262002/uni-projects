import { Auth } from "../src/domains/auth"
import Customer from "../src/domains/customer"
import Staff from "../src/domains/staff"
//import User from "../src/domains/user"
import request from "supertest"
import {app} from "./setup"
describe("POST /signup", () => {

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

    afterEach(async() => {
        // Clear database after each test
        await Auth.deleteMany()
        await Customer.deleteMany()
        await Staff.deleteMany()
       
    })

    test("Should return 200 when usertype is successfully retrieved", async () => {
        const res = await request.agent(app).get(`/api/get-user-type?email=${"testuser@example.com"}`).send();
        console.log(res.body.role)
        expect(res.statusCode).toEqual(200)
        expect(res.body.role).toEqual("customer")

    })

    test("Should return 404 if user does not exist", async () => {
        const res = await request.agent(app).get(`/api/get-user-type?email=${"test1user@example.com"}`).send();

        console.log(res.body.role)

        expect(res.statusCode).toEqual(404)
    })

})