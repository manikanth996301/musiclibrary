const request = require("supertest");
const app = require("../../app");

describe("Songs API", () => {

  test("Get songs without token should fail", async () => {

    const res = await request(app)
      .get("/api/songs");

    expect(res.statusCode).toBe(401);

  });

});