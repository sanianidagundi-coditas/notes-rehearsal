import request from "supertest";
import { describe, expect, it } from "vitest";
import { createApp } from "./app.js";

describe("notes api", () => {
  it("creates and lists notes", async () => {
    const app = createApp();
    const created = await request(app).post("/api/notes").send({ title: "Buy milk" });
    expect(created.status).toBe(201);
    expect(created.body.title).toBe("Buy milk");
    const list = await request(app).get("/api/notes");
    expect(list.body).toHaveLength(1);
  });

  it("rejects an empty title", async () => {
    const res = await request(createApp()).post("/api/notes").send({ title: "  " });
    expect(res.status).toBe(400);
  });
});
