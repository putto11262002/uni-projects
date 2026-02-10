import Order from "../src/domains/order";
import request from "supertest";
import {app} from "./setup";

describe("POST /order", () => {
  beforeAll(async () => {});

  afterEach(async () => {
    // clear database after each test
    Order.deleteMany({});
  });

  test("Should return 400 when no base brush is provided", async () => {
    const res = await request
      .agent(app)
      .post("/api/orders")
      .send({ purpose: "testpurpose" });
    expect(res.status).toBe(400);
  });

  test("Should return 400 when invlaid base brush is provided", async () => {
    const res = await request
      .agent(app)
      .post("/api/orders")
      .send({ baseBrush: "randombasebrush", purpose: "testpurpose" });
    expect(res.status).toBe(400);
  });

  test("Should return 200 and order id when logged in customer submit strip brush order with valid fields", async () => {
    // signup a user
    let res = await request.agent(app).post("/api/signup").send({
      email: "testuser@example.com",
      password: "testpassword",
      contactName: "testcontactname",
      companyName: "testcompanyname",
      phoneNumber: "12345678",
      address: "testaddress",
      region: "testregion",
      city: "testcity",
      postCode: "testpostcode",
    });

    expect(res.status).toBe(201);

    // login the user
    res = await request.agent(app).post("/api/auth/login").send({
      usernameOrEmail: "testuser@example.com",
      password: "testpassword",
    });

    expect(res.status).toBe(200);
    const token = res.body.accessToken;

    res = await request
      .agent(app)
      .post("/api/orders")
      .set({ Authorization: `Bearer ${token}` })
      .send({
        baseBrush: "strip-brush",
        purpose: "testpurpose",
        specification: {
          attributes: {
            length: 3,
            width: 3,
            backingHeight: 4,
            materialHeight: 4,
            backingMaterial: "testbackingmaterial",
            rowNumber: 4,
            materialType: "testmaterialtype",
            bristleMeasurementA: 4,
            bristleMeasurementB: 4,
            bristleMeasurementC: 4,
            materialColour: "testmaterialcolour",
            overallHeight: 4,
            materialDiameter: 4,
            bristleTrimHeight: 4,
            comment: "testcomment",
          },
        },
      });

    expect(res.status).toBe(200);
    expect(res.body.data._id).not.toBeNull();

  });
});
