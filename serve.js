import { Hono } from "jsr:@hono/hono";
import { apds } from "https://esm.sh/gh/evbogue/apds@d9326cb/apds.js";

import { APP_ID } from "./config.js";
import { renderRoute } from "./render.js";
import { handlePublish } from "./publish.js";

apds.start(APP_ID);

const app = new Hono();

app.get("/", async function (c) {
  console.log("GET /");
  const html = await renderRoute("/");
  return c.html(html);
});

app.get("/style.css", async function (c) {
  const css = await Deno.readTextFile("./style.css");
  return c.body(css, 200, {
    "Content-Type": "text/css; charset=utf-8",
    "Cache-Control": "public, max-age=86400",
  });
});

app.get("/config.js", async function (c) {
  const js = await Deno.readTextFile("./config.js");
  return c.body(js, 200, {
    "Content-Type": "application/javascript; charset=utf-8",
    "Cache-Control": "public, max-age=60",
  });
});

app.get("/favicon.ico", function (c) {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">
      <rect width="16" height="16" rx="3" ry="3" fill="#111"/>
      <rect x="1" y="1" width="14" height="14" rx="2" ry="2" fill="#222"/>
      <text x="8" y="11" text-anchor="middle" font-family="Inter, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" font-size="7" fill="#eee">an</text>
    </svg>`;
  return c.body(svg, 200, {
    "Content-Type": "image/svg+xml",
    "Cache-Control": "public, max-age=86400",
  });
});

app.get("/:id", async function (c) {
  const id = c.req.param("id");
  const path = `/${id}`;
  console.log("GET", path);
  const html = await renderRoute(path);
  return c.html(html);
});

app.post("/", handlePublish);
app.post("/:id", handlePublish);

Deno.serve(app.fetch);
