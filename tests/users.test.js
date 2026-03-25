const request = require("supertest");
const app = require("../index");

describe("GET /health", () => {
  it("returns 200 and status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.status).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe("GET /users", () => {
  it("returns users filtered by role=admin", async () => {
    const res = await request(app).get("/users?role=admin");
    expect(res.status).toBe(200);
    expect(res.body.users.every((u) => u.role === "admin")).toBe(true);
  });

  it("returns users filtered by role=developer", async () => {
    const res = await request(app).get("/users?role=developer");
    expect(res.status).toBe(200);
    expect(res.body.users.length).toBeGreaterThan(0);
  });

  it("returns 400 for an unknown role", async () => {
    const res = await request(app).get("/users?role=superadmin");
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/Invalid role/);
  });

  it("filters by role AND active=true", async () => {
    const res = await request(app).get("/users?role=developer&active=true");
    expect(res.status).toBe(200);
    expect(res.body.users.every((u) => u.active === true)).toBe(true);
  });

  it("returns all users when role param is omitted", async () => {
    const res = await request(app).get("/users");
    expect(res.status).toBe(200);
    expect(res.body.users.length).toBeGreaterThan(0);
  });

  it("returns all users when both role and active params are omitted", async () => {
    const res = await request(app).get("/users");
    expect(res.status).toBe(200);
    // The data store has 7 users
    expect(res.body.users.length).toBe(7);
    expect(res.body.count).toBe(7);
  });

  it("filters by active only when role is omitted", async () => {
    const res = await request(app).get("/users?active=true");
    expect(res.status).toBe(200);
    expect(res.body.users.every((u) => u.active === true)).toBe(true);
    expect(res.body.users.length).toBeGreaterThan(0);
  });
});

describe("GET /users/:id", () => {
  it("returns a single user by id", async () => {
    const res = await request(app).get("/users/1");
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it("returns 404 for a missing user", async () => {
    const res = await request(app).get("/users/999");
    expect(res.status).toBe(404);
  });

  it("returns 400 for a non-numeric id", async () => {
    const res = await request(app).get("/users/abc");
    expect(res.status).toBe(400);
  });
});
