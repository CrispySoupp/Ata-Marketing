# AGENTS.md — ATA Marketing

## Project
- Static HTML/CSS/JS website at repository root; public site: https://atamarketing.be/.
- Source of truth: GitHub repository `CrispySoupp/Ata-Marketing`. The December 2026 snapshot `Ata-Vier-Paginas-Cloudflare.zip` was synchronized and all 23 ZIP files verified on `preview`. Do not repeat the ZIP synchronization.
- Keep existing pages, filenames, SEO, URLs, links, images, brand identity, and unrelated functionality unchanged unless explicitly requested.
- Retain the original `brand_assets/0410.mp4` (referenced by the homepage; absent from the source ZIP).

## Permanent workflow
1. Read the relevant source files and make focused changes directly on `preview`, never directly on `master`.
2. Let Cloudflare Pages build the preview automatically. Verify the deployment matches the intended commit and test only the affected routes, critical navigation and mobile layout as relevant.
3. Return the verified preview URL and concise change/test summary. Wait for explicit user approval in the current chat.
4. Only when the user explicitly authorizes publication, merge the approved preview into `master` and verify the corresponding successful live deployment. While the one-time production safety gate below is in place, obtain approval before removing it.
5. Keep `backup/pre-sync-2026-12-25` untouched as the old repository restore point. Never delete or overwrite it.
6. Never commit secrets, keys, or credentials. No unrelated changes, rebuilds, unnecessary screenshots, or full audits.

## Cloudflare Pages
- Existing project: `ata-marketing`. Custom domain: `atamarketing.be`; default domain: `ata-marketing.pages.dev`.
- Native GitHub connection: `CrispySoupp/Ata-Marketing`.
- Production branch: `master`. Automatic production deployments: **disabled until explicit release approval**.
- Automatic preview: custom branch filter includes only `preview`.
- Build system: version 3, framework preset None, repository root, output directory `dist`.
- Preview-only build command: `if [ "$CF_PAGES_BRANCH" = "preview" ]; then bash scripts/build-pages.sh; else echo "Production blocked pending approval"; exit 1; fi`.
- `scripts/build-pages.sh` packages the existing static site; it stages only deployable files and makes a <=24 MiB copy of the large hero video when required. It retains the original video in GitHub and the same public asset path. Missing critical files or >25 MiB assets fail the build rather than publishing a broken site.
- Do not claim a preview is deployed before verification. Do not invent URLs. The branch alias is expected to be stable and must be confirmed from the successful Cloudflare preview deployment.
- Last known production deployment prior to release: `a2fd95c9` (existing Direct Upload deployment). The live site remained on that deployment after Git connection. Do not change domains or production settings without explicit approval.
- After the one-time preview test and separate release approval, merge approved changes into `master` while production is paused, switch the build command to `bash scripts/build-pages.sh`, enable automatic production deployments, trigger the correct master deployment if needed, verify the live site, and update this section with the final verified settings.

## Reporting
Communicate in Dutch and report succinctly: files changed, verified preview URL, test outcome, production status, and concrete blockers. Do not invent facts or claim completion without evidence.
