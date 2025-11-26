import { apds } from "https://esm.sh/gh/evbogue/apds@d9326cb/apds.js";
import { marked } from "https://esm.sh/gh/evbogue/apds@d9326cb/lib/marked.esm.js";
import { FilterXSS } from "https://esm.sh/xss@1.0.15";
import { MASTER_PUBKEY } from "./config.js";
import { renderHtml } from "./template.js";

const xss = new FilterXSS();

export async function renderRoute(path) {
  let rawBody = "";
  let routeTitle = "";
  let publishedAt = "";
  let siteTitle = "";
  let siteLogo = "";
  let sitePrimeColor = "";

  try {
    const messages = (await apds.query(MASTER_PUBKEY)) || [];
    for (let i = messages.length - 1; i >= 0; i--) {
      const msg = messages[i];
      if (!msg || typeof msg.text !== "string") continue;

      const parsed = await apds.parseYaml(msg.text);
      if (!parsed || !parsed.route) continue;

      // Pick the latest message for the requested route.
      if (parsed.route === path && !rawBody) {
        rawBody = parsed.body || msg.text;
        routeTitle = parsed.title || "";
        publishedAt = await apds.human(msg.ts);
      }

      // Also pick the latest message for the /settings route
      // and treat its title/logo/colors as global site config.
      if (parsed.route === "/settings" && !siteTitle && !siteLogo && !sitePrimeColor) {
        if (typeof parsed.title === "string") {
          siteTitle = parsed.title;
        }
        if (typeof parsed.logo === "string") {
          siteLogo = parsed.logo;
        }
        if (typeof parsed.prime_color === "string") {
          sitePrimeColor = parsed.prime_color;
        } else if (typeof parsed.link_color === "string") {
          // Backwards-compat: treat older link_color as prime.
          sitePrimeColor = parsed.link_color;
        }
      }

      // If we've found both the requested route and settings, we can stop early.
      if (rawBody && (siteTitle || siteLogo || sitePrimeColor)) {
        break;
      }
    }
  } catch (err) {
    console.error("Error querying apds for route", path, err);
  }

  const hasContent = rawBody.trim().length > 0;
  const renderedBody = hasContent ? marked(rawBody) : "";
  const safeBody = hasContent ? xss.process(renderedBody) : "";

  return renderHtml(
    path,
    safeBody,
    hasContent,
    routeTitle,
    publishedAt,
    rawBody,
    siteTitle,
    siteLogo,
    sitePrimeColor,
  );
}
