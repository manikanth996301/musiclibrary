const request = require("supertest");
const app = require("../../app");

describe("Playlist API", () => {

  test("Get playlists without token should fail", async () => {

    const res = await request(app)
      .get("/api/playlists");

    expect(res.statusCode).toBe(401);

  });

});