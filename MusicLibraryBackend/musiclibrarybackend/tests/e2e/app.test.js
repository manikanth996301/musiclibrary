const request = require("supertest");
const app = require("../../app");

describe("App API", () => {

  test("GET / should return API running message", async () => {
    const res = await request(app).get("/");

    expect(res.statusCode).toBe(200);
    expect(res.text).toBe("Music Library API Running");
  });

});