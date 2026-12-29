import { Hono } from "hono";

export const app = new Hono();

const capitalize = (name: string) =>
  name.charAt(0).toUpperCase() + name.slice(1);

app.get("/", (c) => c.text("Hello World!"));

app.get("/hello/:name", (c) => {
  const name = c.req.param("name");
  return c.text(`Hello ${capitalize(name)}!`);
});

app.get("/goodbye/:name", (c) => {
  const name = c.req.param("name");
  return c.text(`Goodbye ${capitalize(name)}!`);
});

app.get("/health", (c) => c.json({ status: "ok" }));

app.get("/time", (c) => c.json({ now: new Date().toISOString() }));

app.get("/echo", (c) => {
  const msg = c.req.query("msg");
  if (msg === undefined) {
    return c.json({ error: "msg is required" }, 400);
  }
  return c.json({ msg });
});
