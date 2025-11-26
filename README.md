# ansite

ansite is a very small, route-based blogging engine built on the ANProtocol APDS. Each post is a signed message, and publishing is controlled by a single master public key.

## Philosophy

- Minimal UI: one page, one route, one textarea.
- No database: content lives in the ANProto/apds logstore.
- Cryptographic authorship: only the configured `MASTER_PUBKEY` can publish.
- URL as structure: every path (like `/`, `/about`, `/notes`) is a post.

## Getting started

1. Install Deno: see `https://deno.com/manual/getting_started/installation`.
2. Configure the publishing key in `config.js` (`MASTER_PUBKEY`).
3. Run the server:
   ```sh
   deno run --allow-net serve.js
   ```
4. Open `http://localhost:8000/` in your browser.
5. Click `➕` to compose a post, and use the Settings page to manage your ANProto keypair in the browser.

---
MIT
