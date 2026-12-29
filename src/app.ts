import { Hono } from "hono";

export const app = new Hono();

app.get("/", (c) => c.text("Hello World!"));

app.get("/hello/:name", (c) => {
  const name = c.req.param("name");
  const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
  return c.text(`Hello ${capitalized}!`);
});

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/echo", (c) => {
  const msg = c.req.query("msg");
  if (msg === undefined) {
    return c.json({ error: "msg is required" }, 400);
  }
  return c.json({ msg });
});
