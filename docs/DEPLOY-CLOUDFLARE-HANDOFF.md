# Handoff: Publish `lawyerxlabs.com` via Cloudflare

**Date:** 2026-12-09  
**Source repo:** `/mnt/docker-ssd/romeshh/sites/site-lawyerxlabs`  
**Branch:** `foundation-migration` (uncommitted working changes ready to commit and merge to `main` before deploying)

---

## 1. Architecture & Boundary (Read First)

- `lawyerxlabs.com` is the **LawyerLabs company site** (static SPA bundle in `dist/`, ~4.7 MB).
- All interactive product links point to their own live origins:
  - LinchPin → `https://linchpin.lawyerxlabs.com/`
  - LegalX → `https://app.legalx.ca/`
  - Aliaser / Playground → `https://lawyerlab.ca/playground/?workflow=docalias`
- **Do NOT touch or overwrite `app-lawyerlab`** (`~/sites/site-lawyerlab/deploy/unified`, running on ports `7200` / `7210` / `7220` for `lawyerlab.ca`, `lab.signallawyers.ca`, and HR). Keep `lawyerxlabs.com` completely decoupled from the Tool Parse gateway, Turnstile keys, and auth server.

---

## 2. Two Clean Ways to Publish via Cloudflare

### Option A — Local Nginx Container + Existing `cloudflared` Tunnel *(matches `linchpin.lawyerxlabs.com`)*

The host already runs the `cloudflared` container with config at `/home/romeshh/stacks/cloudflared/config/config.yml`, where `linchpin.lawyerxlabs.com` is routed at lines 59–63 (`http://127.0.0.1:7020`). Ports `7200`, `7210`, `7220` are taken by `app-lawyerlab`; port **`127.0.0.1:7230`** is free.

1. **Build the static bundle** (no Turnstile secret required for the static company site):
   ```bash
   cd /mnt/docker-ssd/romeshh/sites/site-lawyerxlabs
   npm ci
   npm test -- --maxWorkers=4
   npm run build
   ```
   *(Note: the inherited `Dockerfile` checks `test -n "$VITE_TURNSTILE_SITEKEY"` because it was copied from `site-lawyerlab`. For a dedicated static `lawyerxlabs.com` container, serve `dist/` with a minimal `nginx:alpine` config using `try_files $uri $uri/ /index.html;` — no Turnstile or `/v1/` upstream needed.)*

2. **Serve `dist/` on `127.0.0.1:7230`** with a minimal `nginx:alpine` service (e.g., `site-lawyerxlabs-web`):
   - Bind `127.0.0.1:7230:80`
   - Mount/copy `dist/` to `/usr/share/nginx/html:ro`
   - Minimal SPA Nginx config:
     ```nginx
     server {
       listen 80;
       server_name _;
       root /usr/share/nginx/html;
       index index.html;

       location ~* \.(js|css|woff2|webp|png|svg)$ {
         expires 7d;
         add_header Cache-Control "public, immutable";
       }

       location / {
         try_files $uri $uri/ /index.html;
       }
     }
     ```
   - Verify locally before exposing: `curl -sI http://127.0.0.1:7230/` → `HTTP/1.1 200 OK`.

3. **Add `cloudflared` ingress rules.** ⚠️ Corrected: the tunnel is remotely managed, so editing the local `config.yml` has no effect. Use the Cloudflare API (`tunnels_config_get` / `tunnels_config_update`); see `DEPLOY-CLOUDFLARE-LEARNINGS.md`. The rules to add (above the catch-all) are:
   ```yaml
     - hostname: lawyerxlabs.com
       service: http://127.0.0.1:7230
     - hostname: www.lawyerxlabs.com
       service: http://127.0.0.1:7230
   ```
   Then restart `cloudflared` (`docker restart cloudflared`) and confirm healthy tunnel logs (`docker logs --tail 30 cloudflared`).

4. **Add Cloudflare DNS records** (in the `lawyerxlabs.com` zone on Cloudflare Dashboard or via `cloudflared tunnel route dns`):
   - `CNAME` `@` (`lawyerxlabs.com`) → `<existing-tunnel-id>.cfargotunnel.com` (**Proxied** — same target as `linchpin.lawyerxlabs.com`)
   - `CNAME` `www` → `<existing-tunnel-id>.cfargotunnel.com` (**Proxied**)
   - Optional Cloudflare Redirect Rule: `www.lawyerxlabs.com/*` → `301` `https://lawyerxlabs.com/$1`

---

### Option B — Cloudflare Pages *(zero local container to maintain)*

Because `lawyerxlabs.com` is a pure static SPA (4.7 MB `dist/`), it can also deploy directly to **Cloudflare Pages**:
1. Connect the `site-lawyerxlabs` GitHub repo in Cloudflare Pages (or deploy via `npx wrangler pages deploy dist --project-name lawyerxlabs`).
2. Build command: `npm run build` · Output directory: `dist` · Node version: `22`.
3. Add a SPA fallback (`public/_redirects` containing `/* /index.html 200` — note: Pages serves real files in `dist/` first, then falls back to `/index.html`).
4. Attach custom domain `lawyerxlabs.com` (and redirect `www.lawyerxlabs.com` → `https://lawyerxlabs.com`).

---

## 3. Pre-Deploy Checklist

- [ ] Commit and merge `foundation-migration` → `main` (stop temporary preview server on port `7202` when done).
- [ ] Verify `dist/` size (~4.7 MB) and confirm no `.mp4`, `.zip`, or `/social/` files exist in `dist/`.
- [ ] Confirm `VITE_SURFACE` is unset or `lawyerlab` during build (so `index.html` keeps LawyerLabs metadata and `lawyerxlabs.com` canonical URL).

## 4. Post-Deploy Verification

Run these checks once DNS propagates:

```bash
# 1. Core routes return HTTP 200
for path in / /linchpin/ /legalx/ /aliaser/ /lawlibrarymcp/ /draftsperson/ /data-and-costs/ /about/ /setup/; do
  printf "%-20s " "$path"
  curl -sI "https://lawyerxlabs.com${path}" | head -n 1
done

# 2. OG share image and hero artwork return 200 with right content types
curl -sI https://lawyerxlabs.com/share-lawyerlab.png | grep -iE "^HTTP|^content-type"
curl -sI https://lawyerxlabs.com/product-media/filing-cabinet.webp | grep -iE "^HTTP|^content-type"

# 3. Full Playwright + axe WCAG 2.1 A/AA verification against production
E2E_BASE_URL=https://lawyerxlabs.com xvfb-run -a npm run e2e:company
```

Also spot-check:
- `https://lawyerxlabs.com/products/` redirects client-side to `/#products`
- `https://lawyerxlabs.com/products/linchpin/` redirects client-side to `/linchpin/`
- Sharing `https://lawyerxlabs.com/` in Slack/LinkedIn shows the `1200×630` *"Stop renting your filing cabinet."* card.

## 5. Known Follow-Ups (Non-Blocking for Launch)

- `/setup/` still displays *"Online scheduling coming soon"* — wire up the real booking widget/form in a follow-up.
- Per-route static `<meta description>` / `<link rel="canonical">` for product subpages (currently SPA routes share `index.html` head tags for crawlers; browser titles update per route).
