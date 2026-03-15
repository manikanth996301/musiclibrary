const request = require("supertest");
const app = require("../../app");

describe("Auth API", () => {

  test("Register user", async () => {

    const res = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Test User",
        email: `test${Date.now()}@gmail.com`,
        phone: "9999999999",
        password: "123456"
      });

    console.log(res.body);  

    expect(res.statusCode).toBe(201);

  }, 15000);

});