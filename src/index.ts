import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

app.get("/", (c) => c.text("Hello World!"));

app.get("/hello/:name", (c) => {
  const name = c.req.param("name");
  const capitalized = name.charAt(0).toUpperCase() + name.slice(1);
  return c.text(`Hello ${capitalized}!`);
});

app.get("/health", (c) => c.json({ status: "ok" }));

const port = Number(process.env.PORT) || 3000;

serve({ fetch: app.fetch, port }, (info) => {
  console.log(`Server listening on http://localhost:${info.port}`);
});
