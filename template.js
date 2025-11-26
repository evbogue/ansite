import { SITE_TITLE } from "./config.js";

export function renderHtml(
  path,
  renderedContent,
  hasContent,
  escapedTitle = "",
  escapedPublishedAt = "",
  rawBody = "",
  siteTitleOverride = "",
  siteLogo = "",
  sitePrimeColor = "",
) {
  const effectiveSiteTitle =
    siteTitleOverride && siteTitleOverride.trim().length > 0
      ? siteTitleOverride.trim()
      : SITE_TITLE;

  const pageTitle =
    escapedTitle && escapedTitle.trim().length > 0
      ? `${escapedTitle} | ${effectiveSiteTitle}`
      : effectiveSiteTitle;

  const mainHtml =
    path === "/settings"
      ? `<main>
        <section id="settings-panel" class="settings-panel">
          <div class="settings-block settings-block-site">
            <div class="settings-group">
              <input
                id="site-title-input"
                class="settings-input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Site title"
              />
            </div>

            <div class="settings-group">
              <input
                id="site-logo-input"
                class="settings-input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Logo (emoji or image URL)"
              />
            </div>

            <div class="settings-group">
              <input
                id="site-prime-color-input"
                class="settings-input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Prime color (e.g. #375a7f)"
              />
            </div>

            <div class="settings-color-row">
              <button type="button" class="color-swatch" data-prime-color="#ff6600"></button>
              <button type="button" class="color-swatch" data-prime-color="#ff0000"></button>
              <button type="button" class="color-swatch" data-prime-color="#0000ff"></button>
              <button type="button" class="color-swatch" data-prime-color="#00c000"></button>
              <button type="button" class="color-swatch" data-prime-color="#8000ff"></button>
              <button
                type="button"
                class="color-swatch color-swatch-reset"
                data-prime-color="default"
                title="Use default colors"
              ></button>
            </div>

            <div class="settings-actions">
              <button class="icon-button" id="save-site-settings-btn">Save site</button>
            </div>
          </div>

          <div class="settings-block settings-block-keypair">
            <div class="settings-group">
              <div id="current-pubkey" class="settings-pubkey">Loading…</div>
            </div>

            <div class="settings-group">
              <input
                id="keypair-input"
                class="settings-input"
                type="text"
                autocomplete="off"
                spellcheck="false"
                placeholder="Paste keypair (pubkey + privkey)…"
              />
            </div>

            <div class="settings-actions">
              <button class="icon-button" id="save-keypair-btn">Save</button>
              <button class="icon-button" id="generate-keypair-btn">Generate new</button>
            </div>

            <div id="settings-message" class="settings-message"></div>
          </div>
        </section>
      </main>`
      : `<main>
        ${
          path === "/" && !hasContent
            ? `<p>Welcome to <code>${SITE_TITLE}</code>, a very minimalist blogging platform.</p>
        <p>Click <strong>➕</strong> to start imagining a new post, or <strong>⚙️</strong> to adjust your settings.</p>`
            : ""
        }

        <div class="post-layout" id="post-layout">
          <div class="post-main">
            ${
              escapedTitle && escapedTitle.trim().length > 0
                ? `<h1 class="post-title" id="post-title">${escapedTitle}</h1>`
                : `<h1 class="post-title" id="post-title" style="display:none;"></h1>`
            }
            <article class="post-content" id="post-content">${renderedContent}</article>
          </div>
          ${
            escapedPublishedAt && escapedPublishedAt.trim().length > 0
              ? `<time class="post-meta" id="post-meta">${escapedPublishedAt}</time>`
              : `<time class="post-meta" id="post-meta" style="display:none;"></time>`
          }
        </div>
        <div class="post-actions" id="post-actions">
          <span class="icon-symbol post-edit-icon" id="edit-btn" title="Edit">edit</span>
        </div>

        <section class="composer">
          <input
            id="composer-title-input"
            class="composer-title-input"
            type="text"
            autocomplete="off"
            spellcheck="false"
            placeholder="title (optional)"
          />
          <textarea id="composer-textarea" placeholder="what are you doing in this world? (content)"></textarea>
          <div class="composer-footer">
            <div id="composer-message" class="composer-message"></div>
            <span class="icon-symbol" id="editor-cancel-btn" title="Cancel">close</span>
            <span class="icon-symbol" id="editor-preview-btn" title="Preview">visibility</span>
          </div>
        </section>

        <section class="preview-section" id="preview-section">
          <div class="post-layout">
            <div class="post-main">
              <h1 class="post-title" id="preview-title"></h1>
              <article class="post-content" id="preview-content"></article>
            </div>
            <time class="post-meta" id="preview-meta"></time>
          </div>
          <div class="preview-footer">
            <span class="icon-symbol" id="preview-back-btn" title="Back">arrow_back</span>
            <span class="icon-symbol" id="preview-publish-btn" title="Publish">publish</span>
            <span class="icon-symbol" id="preview-cancel-btn" title="Cancel">close</span>
          </div>
        </section>
      </main>`;

  return `<!doctype html>
  <html lang="en">
    <head>
      <meta charset="utf-8" />
      <title>${pageTitle}</title>
      <meta name="viewport" content="width=device-width,initial-scale=1" />
      <link rel="icon" href="/favicon.ico" />
      <link rel="stylesheet" href="/style.css" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
      <link
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght@400&display=swap"
        rel="stylesheet"
      />
      ${
        sitePrimeColor && sitePrimeColor.trim().length > 0
          ? `<style>
      :root { --prime: ${sitePrimeColor.trim()}; }
      </style>`
          : ""
      }
    </head>
    <body>
      <header class="navbar">
        <a class="navbar-title" href="/">
          ${
            siteLogo && siteLogo.trim().length > 0
              ? /^https?:\/\//.test(siteLogo.trim())
                ? `<img class="navbar-logo-img" src="${siteLogo.trim()}" alt="" />`
                : `<span class="navbar-logo">${siteLogo}</span>`
              : ""
          }
          <span class="navbar-title-text">${effectiveSiteTitle}</span>
        </a>
        <div class="navbar-actions">
          <span class="icon-symbol" id="settings-btn" title="Settings">settings</span>
        </div>
      </header>

      ${mainHtml}

      <script id="post-raw" type="application/json">
        ${JSON.stringify(rawBody || "")}
      </script>

      <script id="site-config" type="application/json">
        ${JSON.stringify({
          title: siteTitleOverride || "",
          logo: siteLogo || "",
          prime_color: sitePrimeColor || "",
        })}
      </script>

      <script type="module">
        import { apds } from "https://esm.sh/gh/evbogue/apds@d9326cb/apds.js";
        import { marked } from "https://esm.sh/gh/evbogue/apds@d9326cb/lib/marked.esm.js";
        import { FilterXSS } from "https://esm.sh/xss@1.0.15";
        import { APP_ID } from "./config.js";

        const xss = new FilterXSS();

        const settingsBtn = document.getElementById("settings-btn");
        const editBtn = document.getElementById("edit-btn");
        const currentPubkeyEl = document.getElementById("current-pubkey");
        const keypairInput = document.getElementById("keypair-input");
        const saveKeypairBtn = document.getElementById("save-keypair-btn");
        const generateKeypairBtn = document.getElementById("generate-keypair-btn");
        const siteTitleInput = document.getElementById("site-title-input");
        const siteLogoInput = document.getElementById("site-logo-input");
        const sitePrimeColorInput = document.getElementById("site-prime-color-input");
        const saveSiteSettingsBtn = document.getElementById("save-site-settings-btn");
        const settingsMessageEl = document.getElementById("settings-message");
        const postLayoutEl = document.getElementById("post-layout");
        const postActionsEl = document.getElementById("post-actions");
        const postContentEl = document.getElementById("post-content");
        const postTitleEl = document.getElementById("post-title");
        const postMetaEl = document.getElementById("post-meta");
        const composerTitleInput = document.getElementById("composer-title-input");
        const composerTextarea = document.getElementById("composer-textarea");
        const composerSection = composerTextarea
          ? composerTextarea.closest(".composer")
          : null;
        const composerMessageEl = document.getElementById("composer-message");
        const previewSection = document.getElementById("preview-section");
        const previewTitleEl = document.getElementById("preview-title");
        const previewContentEl = document.getElementById("preview-content");
        const previewMetaEl = document.getElementById("preview-meta");
        const editorCancelBtn = document.getElementById("editor-cancel-btn");
        const editorPreviewBtn = document.getElementById("editor-preview-btn");
        const previewBackBtn = document.getElementById("preview-back-btn");
        const previewPublishBtn = document.getElementById("preview-publish-btn");
        const previewCancelBtn = document.getElementById("preview-cancel-btn");
        const postRawEl = document.getElementById("post-raw");
        const siteConfigEl = document.getElementById("site-config");

        const currentPath = window.location.pathname || "/";

        let mode = "rendered"; // "rendered" | "editor" | "preview"
        let currentTitle =
          postTitleEl && postTitleEl.style.display !== "none"
            ? postTitleEl.textContent.trim()
            : "";

        let currentBody = "";
        if (postRawEl && postRawEl.textContent) {
          try {
            currentBody = JSON.parse(postRawEl.textContent);
          } catch {
            currentBody = "";
          }
        }

        let currentPublishedAt =
          postMetaEl && postMetaEl.style.display !== "none"
            ? postMetaEl.textContent.trim()
            : "";

        let draftTitle = currentTitle;
        let draftBody = currentBody;

        let currentSiteTitle = "";
        let currentSiteLogo = "";
        let currentSitePrimeColor = "";

        if (siteConfigEl && siteConfigEl.textContent) {
          try {
            const cfg = JSON.parse(siteConfigEl.textContent);
            if (cfg && typeof cfg === "object") {
              if (typeof cfg.title === "string") {
                currentSiteTitle = cfg.title;
              }
              if (typeof cfg.logo === "string") {
                currentSiteLogo = cfg.logo;
              }
              if (typeof cfg.prime_color === "string") {
                currentSitePrimeColor = cfg.prime_color;
              }
            }
          } catch {
            // ignore parse errors
          }
        }

        if (siteTitleInput) {
          siteTitleInput.value = currentSiteTitle || "";
        }
        if (siteLogoInput) {
          siteLogoInput.value = currentSiteLogo || "";
        }
        if (sitePrimeColorInput) {
          sitePrimeColorInput.value = currentSitePrimeColor || "";
        }

        async function buildRouteYaml(route, content, title) {
          const meta = { route };
          if (title && typeof title === "string" && title.trim()) {
            meta.title = title.trim();
          }
          return await apds.createYaml(meta, content);
        }

        async function buildSettingsYaml(title, logo, primeColor, body) {
          const meta = { route: "/settings" };
          if (title && typeof title === "string" && title.trim()) {
            meta.title = title.trim();
          }
          if (logo && typeof logo === "string" && logo.trim()) {
            meta.logo = logo.trim();
          }
          if (primeColor && typeof primeColor === "string" && primeColor.trim()) {
            meta.prime_color = primeColor.trim();
          }
          return await apds.createYaml(meta, body || "");
        }

        // Use the canonical apds.compose → get(sig) → open(sig) → get(blobHash) flow
        // to derive { blob, sig } for a given route + content.
        async function composeRouteDoc(route, content, title) {
          // apds.compose signs either raw content or YAML with metadata.
          // We pass the route (and optional title) as metadata so it ends up in the signed blob.
          const meta = { route: route };
          if (title && typeof title === "string" && title.trim()) {
            meta.title = title.trim();
          }
          const protocolMsg = await apds.compose(content, meta);

          // protocolMsg is the hash under which the ANProto message (sig) is stored.
          const sig = await apds.get(protocolMsg);

          // Open the ANProto message to recover "timestamp + blobHash".
          let blobHash;
          let ts = "";
          const opened = await apds.open(sig);
          if (opened && typeof opened === "string" && opened.length > 13) {
            ts = opened.substring(0, 13);
            blobHash = opened.substring(13);
          }

          // Retrieve the actual blob (YAML with route + content) from apds storage.
          let blob = content;
          if (blobHash) {
            const storedBlob = await apds.get(blobHash);
            if (storedBlob) {
              blob = storedBlob;
            }
          }

          return { blob, sig, ts };
        }

        function renderRendered() {
          if (postLayoutEl) {
            postLayoutEl.style.display = "";
          }
          if (postActionsEl) {
            postActionsEl.style.display = "";
          }
          if (composerSection) {
            composerSection.style.display = "none";
          }
          if (previewSection) {
            previewSection.style.display = "none";
          }

          if (postTitleEl) {
            if (currentTitle) {
              postTitleEl.textContent = currentTitle;
              postTitleEl.style.display = "";
            } else {
              postTitleEl.textContent = "";
              postTitleEl.style.display = "none";
            }
          }
          if (postMetaEl) {
            if (currentPublishedAt) {
              postMetaEl.textContent = currentPublishedAt;
              postMetaEl.style.display = "";
            } else {
              postMetaEl.textContent = "";
              postMetaEl.style.display = "none";
            }
          }
        }

        function renderEditor() {
          if (postLayoutEl) {
            postLayoutEl.style.display = "none";
          }
          if (postActionsEl) {
            postActionsEl.style.display = "none";
          }
          if (previewSection) {
            previewSection.style.display = "none";
          }
          if (composerSection) {
            composerSection.style.display = "block";
          }
          if (composerTitleInput) {
            composerTitleInput.value = draftTitle || "";
          }
          if (composerTextarea) {
            composerTextarea.value = draftBody || "";
            composerTextarea.focus();
            composerTextarea.select();
          }
        }

        function renderPreview() {
          if (postLayoutEl) {
            postLayoutEl.style.display = "none";
          }
          if (postActionsEl) {
            postActionsEl.style.display = "none";
          }
          if (composerSection) {
            composerSection.style.display = "none";
          }
          if (previewSection) {
            previewSection.style.display = "block";
          }
          if (previewTitleEl) {
            previewTitleEl.textContent = draftTitle || "";
          }
          if (previewContentEl) {
            previewContentEl.innerHTML = draftBody
              ? xss.process(marked(draftBody))
              : "";
          }
          if (previewMetaEl) {
            if (currentPublishedAt) {
              previewMetaEl.textContent = currentPublishedAt;
              previewMetaEl.style.display = "";
            } else {
              previewMetaEl.textContent = "";
              previewMetaEl.style.display = "none";
            }
          }
        }

        function renderMode() {
          if (mode === "rendered") {
            renderRendered();
          } else if (mode === "editor") {
            renderEditor();
          } else if (mode === "preview") {
            renderPreview();
          }
        }

        async function refreshCurrentPubkey() {
          if (!apds) return;
          const [pub, pair] = await Promise.all([
            apds.pubkey().catch(function () {
              return null;
            }),
            apds.keypair().catch(function () {
              return null;
            }),
          ]);

          if (currentPubkeyEl) {
            currentPubkeyEl.textContent = pub || "No keypair set yet.";
          }

          if (keypairInput && pair) {
            keypairInput.value = pair;
          }
        }

        if (settingsBtn) {
          settingsBtn.addEventListener("click", function () {
            window.location.href = "/settings";
          });
        }

        if (editBtn) {
          editBtn.addEventListener("click", function () {
            if (mode !== "rendered") return;
            draftTitle = currentTitle;
            if (currentBody && currentBody.trim()) {
              draftBody = currentBody;
            } else if (postContentEl) {
              // Fallback to whatever is currently rendered (SSR HTML stripped to text)
              draftBody = postContentEl.textContent || "";
            } else {
              draftBody = "";
            }
            mode = "editor";
            renderMode();
          });
        }

        if (editorPreviewBtn) {
          editorPreviewBtn.addEventListener("click", function () {
            draftTitle = composerTitleInput ? composerTitleInput.value : "";
            draftBody = composerTextarea ? composerTextarea.value : "";
            mode = "preview";
            renderMode();
          });
        }

        if (editorCancelBtn) {
          editorCancelBtn.addEventListener("click", function () {
            draftTitle = currentTitle;
            draftBody = currentBody;
            mode = "rendered";
            renderMode();
          });
        }

        if (previewBackBtn) {
          previewBackBtn.addEventListener("click", function () {
            mode = "editor";
            renderMode();
          });
        }

        if (previewCancelBtn) {
          previewCancelBtn.addEventListener("click", function () {
            draftTitle = currentTitle;
            draftBody = currentBody;
            mode = "rendered";
            renderMode();
          });
        }

        if (previewPublishBtn) {
          previewPublishBtn.addEventListener("click", async function () {
            const keypair = await apds.keypair();
            if (!keypair) {
              window.location.href = "/settings";
              return;
            }

            const result = await composeRouteDoc(
              currentPath || "/",
              draftBody || "",
              draftTitle || "",
            );
            const blob = result.blob;
            const sig = result.sig;
            const ts = result.ts;

            await fetch(currentPath || "/", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                blob: blob,
                sig: sig,
              }),
            });

            currentTitle = draftTitle;
            currentBody = draftBody;
            if (ts) {
              try {
                currentPublishedAt = await apds.human(ts);
              } catch {
                // if human formatting fails, leave timestamp as-is
              }
            }
            if (postTitleEl) {
              if (currentTitle) {
                postTitleEl.textContent = currentTitle;
                postTitleEl.style.display = "";
              } else {
                postTitleEl.textContent = "";
                postTitleEl.style.display = "none";
              }
            }
            if (postContentEl) {
              postContentEl.innerHTML = currentBody
                ? xss.process(marked(currentBody))
                : "";
            }
            if (postMetaEl) {
              if (currentPublishedAt) {
                postMetaEl.textContent = currentPublishedAt;
                postMetaEl.style.display = "";
              } else {
                postMetaEl.textContent = "";
                postMetaEl.style.display = "none";
              }
            }
            mode = "rendered";
            renderMode();
          });
        }

        if (saveKeypairBtn) {
          saveKeypairBtn.addEventListener("click", function () {
            if (!apds || !keypairInput) return;
            const value = (keypairInput.value || "").trim();
            if (!value) {
              if (settingsMessageEl) {
                settingsMessageEl.textContent = "Paste a keypair first.";
              }
              return;
            }
            apds.put("keypair", value).then(function () {
              if (settingsMessageEl) {
                settingsMessageEl.textContent = "Keypair saved for this browser.";
              }
              return refreshCurrentPubkey();
            });
          });
        }

        if (generateKeypairBtn) {
          generateKeypairBtn.addEventListener("click", function () {
            if (!apds) return;
            if (settingsMessageEl) {
              settingsMessageEl.textContent = "Generating a new keypair…";
            }
            apds.generate()
              .then(function (keypair) {
                return apds.put("keypair", keypair).then(function () {
                  if (keypairInput) {
                    keypairInput.value = keypair;
                  }
                  if (settingsMessageEl) {
                    settingsMessageEl.textContent = "New keypair generated and saved.";
                  }
                  return refreshCurrentPubkey();
                });
              })
              .catch(function (err) {
                console.error("Error generating keypair:", err);
                if (settingsMessageEl) {
                  settingsMessageEl.textContent = "Error generating keypair. Check console.";
                }
              });
          });
        }

        if (saveSiteSettingsBtn) {
          saveSiteSettingsBtn.addEventListener("click", async function () {
            if (!apds) return;
            const keypair = await apds.keypair();
            if (!keypair) {
              window.location.href = "/settings";
              return;
            }

            const newTitle = siteTitleInput ? siteTitleInput.value : "";
            const newLogo = siteLogoInput ? siteLogoInput.value : "";
            const newPrimeColor = sitePrimeColorInput ? sitePrimeColorInput.value : "";

            try {
              const yaml = await buildSettingsYaml(newTitle, newLogo, newPrimeColor, "");
              const meta = { route: "/settings" };
              if (newTitle && newTitle.trim()) {
                meta.title = newTitle.trim();
              }
              if (newLogo && newLogo.trim()) {
                meta.logo = newLogo.trim();
              }
              if (newPrimeColor && newPrimeColor.trim()) {
                meta.prime_color = newPrimeColor.trim();
              }
              const protocolMsg = await apds.compose(yaml, meta);
              const sig = await apds.get(protocolMsg);

              let blobHash;
              const opened = await apds.open(sig);
              if (opened && typeof opened === "string" && opened.length > 13) {
                blobHash = opened.substring(13);
              }

              let blob = yaml;
              if (blobHash) {
                const storedBlob = await apds.get(blobHash);
                if (storedBlob) {
                  blob = storedBlob;
                }
              }

              await fetch("/settings", {
                method: "POST",
                headers: {
                  "Content-Type": "application/json",
                },
                body: JSON.stringify({ blob, sig }),
              });

              if (settingsMessageEl) {
                settingsMessageEl.textContent = "Site settings saved.";
              }
              // Simple way to ensure navbar picks up new config.
              window.location.reload();
            } catch (err) {
              console.error("Error saving site settings:", err);
              if (settingsMessageEl) {
                settingsMessageEl.textContent = "Error saving site settings.";
              }
            }
          });
        }

        const swatches = document.querySelectorAll("[data-prime-color]");
        if (swatches && swatches.length > 0) {
          swatches.forEach(function (swatch) {
            swatch.addEventListener("click", function () {
              const color = swatch.getAttribute("data-prime-color") || "";
              if (!color) return;
              if (color === "default") {
                if (sitePrimeColorInput) {
                  sitePrimeColorInput.value = "";
                }
                const prefersDark =
                  window.matchMedia &&
                  window.matchMedia("(prefers-color-scheme: dark)").matches;
                const defaultPrime = prefersDark ? "#81a2be" : "#375a7f";
                document.documentElement.style.setProperty("--prime", defaultPrime);
                return;
              }
              if (sitePrimeColorInput) {
                sitePrimeColorInput.value = color;
              }
              document.documentElement.style.setProperty("--prime", color);
            });
          });
        }

        // Clicking a swatch updates the prime color input and live theme.

        renderMode();

        apds.start(APP_ID).then(function () {
          renderMode();
          return refreshCurrentPubkey();
        });
      </script>
    </body>
  </html>`;
}
