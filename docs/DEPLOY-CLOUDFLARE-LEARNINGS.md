# Learnings: publishing `lawyerxlabs.com` (2026-12-09)

Outcome: `lawyerxlabs.com` and `www` live, all 9 routes HTTP 200. Companion to `DEPLOY-CLOUDFLARE-HANDOFF.md`, which this corrects.

## What is deployed

| Piece | Where |
|---|---|
| Static nginx container `site-lawyerxlabs-web` | `deploy/static/compose.yml`, `127.0.0.1:7230`, mounts `dist/` read-only |
| Tunnel ingress `lawyerxlabs.com`, `www` -> `http://127.0.0.1:7230` | Cloudflare tunnel `server` (`96c9987c-...`), remotely managed, config version 191 |
| DNS CNAME `@` and `www` -> `<tunnel-id>.cfargotunnel.com`, proxied | zone `lawyerxlabs.com` |

Redeploy after a rebuild: `npm run build`. The container mounts `dist/`, so no restart is needed.

## Gotchas

1. **The tunnel is remotely managed. Editing `/home/romeshh/stacks/cloudflared/config/config.yml` does nothing.**
   - The handoff said to edit it and restart. After the restart, the log's "Updated to new configuration" list had no new rules.
   - The local `linchpin` entries are only a stale mirror.
   - Fix: the Cloudflare MCP `tunnels_config_get`, then `tunnels_config_update`. This is a full replace, so GET first, append, and PUT everything back.
   - Do not leave a local edit behind. It misleads the next person.
2. **The ingress catch-all needs a `hostname` key.** The API rejected `{"service":"http_status:404"}`. Use `{"hostname":"","service":"http_status:404"}`.
3. **`cloudflared tunnel route dns` writes to the wrong zone here.** `cert.pem` belongs to `romeshh.com` (zoneID `ed9f44d6...`), not `lawyerxlabs.com` (`ab1657ba...`). Create the CNAMEs with the Cloudflare API instead, using `CF_ZONE_TOKEN`.
4. **Token scopes differ.** `CF_ACCOUNT_TOKEN` returned "Invalid access token" on the zone API. `CF_ZONE_TOKEN` worked. Both live in `/home/romeshh/.env`.
5. **Don't reuse the inherited `Dockerfile`/`nginx.conf` for the static site.** They require `VITE_TURNSTILE_SITEKEY` and proxy `/v1/`, auth and waitlist upstreams. `deploy/static/` is the minimal version. `site-lawyerlab` (ports 7200/7210/7220) is untouched.
6. **Check all routes, not a sample.** A first batch run printed blank status lines (slow responses). Re-run with `curl -s -o /dev/null -w "%{http_code}" --max-time 15` per path.

## Verify

```bash
for p in / /linchpin/ /legalx/ /aliaser/ /lawlibrarymcp/ /draftsperson/ /data-and-costs/ /about/ /setup/; do
  printf "%-20s " "$p"; curl -s -o /dev/null -w "%{http_code}\n" --max-time 15 "https://lawyerxlabs.com$p"
done
```

## Unrelated incident the same day: LegalX chat MCP

`.env.legalx` had `MCP_SERVERS` with `http://mcp.legalx.ca/mcp/`. The app rejects non-HTTPS MCP URLs (`MCP URL must use HTTPS`, logged as `mcp_init_failed`), so every chat failed.

- Fix: `https://` in `.env.legalx`.
- `docker restart` does not re-read `env_file`. Recreate with `docker compose up -d <svc>`.
- Never `printenv` a container with secrets unredacted. A `LEGALX_MCP_TOKEN` was printed in plaintext during this work and should be rotated.
