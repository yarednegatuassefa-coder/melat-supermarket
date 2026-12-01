# Optional Linux NGINX alternative

Melat’s supported local-first deployment remains **Windows + Caddy**. The store deployment guide requires Caddy because the current target is a dedicated Windows store PC and Caddy supplies the internal HTTPS certificate workflow described in `docs/local-deployment.md`.

`deploy/nginx/melat.conf.example` records the equivalent reverse-proxy shape for a future, deliberately approved Linux deployment:

- NGINX is the only LAN-facing service.
- The Melat Node API remains on `127.0.0.1:4000`.
- NGINX proxies the application and `/api/health` to that API.
- HTTPS is required; certificate paths are placeholders and must be replaced with certificates issued by the approved private CA.
- PostgreSQL remains private and is never proxied.
- No router port forwarding is allowed.

This file is a deployment reference only. It is not enabled by the Windows installer, is not used by Vercel, and has not been claimed as store-acceptance evidence. Before using it, an owner must approve the Linux host, certificate authority, firewall rules, backup/restore plan, reboot recovery, and full store acceptance checklist.
