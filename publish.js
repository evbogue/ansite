import { apds } from "https://esm.sh/gh/evbogue/apds@d9326cb/apds.js";
import { MASTER_PUBKEY } from "./config.js";

export const handlePublish = async function (c) {
  const { blob, sig } = await c.req.json();

  const author = sig.substring(0, 44);
  if (author !== MASTER_PUBKEY) {
    return c.json({ ok: false, error: "unauthorized" }, 403);
  }

  await apds.make(blob);
  await apds.add(sig);

  return c.json({ ok: true });
};
