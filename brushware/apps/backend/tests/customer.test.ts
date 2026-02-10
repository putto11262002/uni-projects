import Customer from "../src/domains/customer";
import request from "supertest";
import { app } from "./setup";

describe("POST /customer/guests", () => {
    beforeAll(async () => { });

    afterEach(async () => {
        // clear database after each test
        Customer.deleteMany({});
    });


});
