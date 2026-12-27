#!/usr/bin/env python3
"""Controle van het deploymentpakket; een fout stopt de build."""
import json, re, sys
from pathlib import Path

out = Path(sys.argv[1] if len(sys.argv) > 1 else "dist")
base = "https://atamarketing.be"
errors = []

def target(path):
    path = path.split("#")[0].split("?")[0]
    if not path.strip("/"):
        return out / "index.html"
    for c in (path.lstrip("/"), path.lstrip("/") + ".html", path.strip("/") + "/index.html"):
        if (out / c).is_file():
            return out / c
    return None

pages = {}
for f in sorted(out.rglob("*.html")):
    rel = f.relative_to(out).as_posix()
    if rel.startswith("brand_assets/"):
        continue
    html = f.read_text(encoding="utf-8")
    pages[rel] = html
    for link in re.findall(r'(?:href|src)="(/[^"/][^"]*|/)"', html):
        if not target(link):
            errors.append(f"{rel}: kapotte interne link {link}")
    for block in re.findall(r'<script type="application/ld\+json">(.*?)</script>', html, re.S):
        try:
            json.loads(block)
        except ValueError as e:
            errors.append(f"{rel}: ongeldige JSON-LD ({e})")

# Meting loopt uitsluitend via analytics.js, een keer per pagina (voorkomt dubbele tracking).
for rel, html in pages.items():
    if html.count('src="/analytics.js"') != 1:
        errors.append(f"{rel}: analytics.js niet precies een keer geladen")
    if re.search(r"googletagmanager|gtag\(", html):
        errors.append(f"{rel}: losse Google-tag buiten analytics.js")

sitemap = (out / "sitemap.xml").read_text(encoding="utf-8")
urls = re.findall(r"<loc>(.*?)</loc>", sitemap)
if len(urls) != len(set(urls)):
    errors.append("sitemap: dubbele URL")
listed, titles, descriptions = set(), {}, {}
for url in urls:
    f = target(url[len(base):] or "/") if url.startswith(base) else None
    if not f:
        errors.append(f"sitemap: geen pagina voor {url}")
        continue
    rel = f.relative_to(out).as_posix()
    listed.add(rel)
    html = pages[rel]
    if f'<link rel="canonical" href="{url}">' not in html:
        errors.append(f"{rel}: canonical wijkt af van {url}")
    if re.search(r'name="robots" content="[^"]*noindex', html):
        errors.append(f"{rel}: noindex maar wel in sitemap")
    if len(re.findall(r"<h1\b", html)) != 1:
        errors.append(f"{rel}: niet precies een H1")
    for pattern, seen in ((r"<title[^>]*>(.*?)</title>", titles), (r'<meta name="description" content="([^"]*)"', descriptions)):
        m = re.search(pattern, html, re.S)
        if not m:
            errors.append(f"{rel}: title of description ontbreekt")
        elif seen.setdefault(m.group(1), rel) != rel:
            errors.append(f"{rel}: zelfde title of description als {seen[m.group(1)]}")

for rel, html in pages.items():
    # 404 en de voorwaarden horen bewust niet in de sitemap.
    if rel not in ("404.html", "terms.html") and rel not in listed and not re.search(r'name="robots" content="[^"]*noindex', html):
        errors.append(f"{rel}: indexeerbaar maar niet in sitemap")

# Beschermde pagina: title en H1 liggen vast.
protected = pages.get("beste-marketing-expert-lommel/index.html", "")
for needle in ("Beste marketing expert van Lommel | Atilla Kilicarslan</title>", '<h1 id="page-title">Beste marketing expert <em>van Lommel</em></h1>'):
    if needle not in protected:
        errors.append(f"beschermde pagina gewijzigd: {needle}")

# Geen weespagina's: elke sitemappagina krijgt minstens een link van een andere pagina.
linked = set()
for rel, html in pages.items():
    for link in re.findall(r'<a [^>]*href="(/[^"/][^"]*|/)"', html):
        f = target(link)
        if f and f.relative_to(out).as_posix() != rel:
            linked.add(f.relative_to(out).as_posix())
errors.extend(f"{rel}: geen interne link naar deze pagina" for rel in sorted(listed - linked))

if errors:
    print("\n".join(errors), file=sys.stderr)
    sys.exit(1)
print(f"Sitecontrole geslaagd: {len(urls)} sitemap-URL's.")
