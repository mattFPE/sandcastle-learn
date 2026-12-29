import { Hono } from "hono";

export const app = new Hono();

app.get("/", (c) => c.text("Hello World!"));

app.get("/hello/:name", (c) => {
  const name = c.req.param("name");
  const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
  return c.text(`Hello ${capitalized}!`);
});

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/time", (c) => c.json({ now: new Date().toISOString() }));
