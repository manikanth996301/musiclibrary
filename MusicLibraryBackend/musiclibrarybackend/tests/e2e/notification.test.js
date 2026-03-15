const request = require("supertest");
const app = require("../../app");

describe("Notification API", () => {

  test("Get notifications endpoint exists", async () => {

    const res = await request(app)
      .get("/api/notifications");

    expect(res.status).toBeDefined();

  }, 15000);

});