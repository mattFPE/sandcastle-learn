import { describe, expect, it } from "vitest";
import { app } from "./app.js";

describe("GET /", () => {
  it("responds with Hello World!", async () => {
    const res = await app.request("/");
    expect(res.status).toBe(200);
    expect(await res.text()).toBe("Hello World!");
  });
});

describe("GET /hello/:name", () => {
  it.each([
    ["alice", "Hello Alice!"],
    ["Bob", "Hello Bob!"],
  ])("greets %s with a capitalized name", async (name, expected) => {
    const res = await app.request(`/hello/${name}`);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe(expected);
  });
});

describe("GET /health", () => {
  it("responds with JSON status ok", async () => {
    const res = await app.request("/health");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ status: "ok" });
  });
});

describe("GET /echo", () => {
  it("echoes msg as JSON", async () => {
    const res = await app.request("/echo?msg=hi");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ msg: "hi" });
  });

  it("responds with 400 without msg", async () => {
    const res = await app.request("/echo");
    expect(res.status).toBe(400);
  });
});
