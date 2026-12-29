import { afterEach, describe, expect, it, vi } from "vitest";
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

describe("GET /goodbye/:name", () => {
  it.each([
    ["alice", "Goodbye Alice!"],
    ["Bob", "Goodbye Bob!"],
  ])("says goodbye to %s with a capitalized name", async (name, expected) => {
    const res = await app.request(`/goodbye/${name}`);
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

describe("GET /time", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("responds with the current time as an ISO 8601 string", async () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-01-02T03:04:05.678Z"));

    const res = await app.request("/time");
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ now: "2026-01-02T03:04:05.678Z" });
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
