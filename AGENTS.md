# AGENTS.md — ATA Marketing

## Project
Static HTML/CSS/JS website at repository root; public site: https://atamarketing.be/.
Source repository: CrispySoupp/Ata-Marketing. Cloudflare Pages project: ata-marketing.
Preserve existing pages, filenames, SEO, links, images, and brand assets. In particular retain brand_assets/0410.mp4 (referenced by index.html, absent from the source ZIP).

## Workflow
- Work on `preview`, never deploy directly to production.
- Keep `backup/pre-sync-2026-12-25` untouched as the old repository restore point.
- Use `Ata-Vier-Paginas-Cloudflare.zip` as the authoritative December 2026 website snapshot, after checking deployed page parity.
- Make focused edits only; no rebuilds, unnecessary screenshots, or full audits.
- Do not change production branches, domains, or deployment settings without explicit user approval.
- Before a production merge: verify preview deployment, critical navigation, mobile layout, and live contact routes.
- Never commit secrets, keys, or credentials.
- Report succinctly: files changed, preview URL if confirmed, testing outcome, blockers.

## Deployment
The existing Cloudflare project may be a Direct Upload project. Confirm in Cloudflare before assuming native Git integration is possible. If Direct Upload, keep the current live project intact; use approved GitHub Actions + Wrangler or a separately tested Git-integrated Pages project. Do not invent preview URLs or claim that a Git push is already deployed.
