# Review voor publicatie

Alleen voor interne beoordeling. scripts/ valt buiten de Pages-build.

## Vastgelegde beslissingen (zondag 27 december 2026)

- Google Maps-traject: 90 kalenderdagen, €750 totaal; vooraf ineens, of €250 op dag 1, 31 en 61. Stopt automatisch, geen abonnement of verlenging.
- Klant behoudt profiel en optimalisaties; na afloop geen rankinggarantie; vervolgdiensten op aanvraag, zonder gepubliceerde prijs.
- Garantie: top 3 aantoonbaar behaald op dag 90, anders volledig betaald trajectbedrag terug als de garantievoorwaarden vervuld zijn. Zoekterm(en), regio, meetlocaties en meetmethode vooraf schriftelijk.
- Start: na eerste betaling, toegang en benodigde informatie. Eén klant per sector en werkgebied tijdens het traject.
- Pakketten (woensdag 30 december 2026): AI SEO Focus €395 per maand; Google Maps Ranking €750 voor 90 dagen (of 3 × €250); AI SEO Complete €1.999 per maand, maandelijks opzegbaar, drie maanden aanbevolen.
- Webdesign €500 tot €1.500, lokale SEO op offerte, Google Ads en Meta Ads niet aangeboden.
- Case Jasmin (copy op opdracht van Atilla, zondag 27 december 2026): volledige website, Google-bedrijfsprofiel en lokale SEO door ATA Marketing, "van nul opgebouwd", nummer 1 op Google Maps voor "laserontharing Lommel", bevestigd in incognitovenster; 4,9 uit 12 reviews. Nuance over garantie en posities staat in de algemene voorwaarden.

- Uitsluitend B2B: ondernemingen en zelfstandigen die voor professionele doeleinden afnemen. Vastgelegd in voorwaarden en aanvraagformulieren.

## Open vóór de commerciële start

Bedrijf en juridisch:
- [ ] KBO-inschrijving, ondernemingsnummer, vestigingsadres; daarna in footer, voorwaarden en privacyverklaring. Tot dan geen betaalde opdrachten zonder juridisch advies.
- [x] Telefoonnummer: FOD Economie noemt bij online diensten e-mail en telefoon; +32 456 70 11 25 toegevoegd.
- [ ] Btw-regeling en prijsvermelding (incl., excl. of vrijgesteld), ook in structured data.
- [ ] Juridische controle van voorwaarden, privacyverklaring en cookiebeleid; daarna conceptmelding en noindex verwijderen.
- [ ] Juridisch laten bevestigen dat de B2B-bepaling en de bevestiging in de formulieren volstaan, ook voor zelfstandigen en oprichters zonder ondernemingsnummer.

Voorwaarden, nog niet geregeld (niet verzonnen):
- [ ] AI SEO Focus: opzegging en minimumlooptijd; AI SEO-pakketten: betaalmoment, opzegtermijn en betaalwijze.
- [ ] Termijn en wijze om terugbetaling aan te vragen en uit te voeren.
- [ ] Welke medewerking de klant levert en wat bij vertraging, ontbrekende informatie of een geschorst profiel.
- [ ] Wat bij een gemiste termijnbetaling of voortijdig stoppen.
- [ ] Aansprakelijkheid, toepasselijk recht, bevoegde rechtbank en klachtenprocedure.
- [ ] Bevestigen dat PayPal, Apple Pay en kaarten echt beschikbaar zijn.

Privacy:
- [ ] Bewaartermijnen per doel.
- [ ] FormSubmit: privacyvoorwaarden, opslag, locatie en verwerkersovereenkomst niet geverifieerd (formsubmit.co niet bereikbaar vanuit de werkomgeving, opnieuw geprobeerd op 27 december 2026).
- [ ] Doorgiftewaarborgen voor FormSubmit, Microsoft, Cloudflare en Google.
- [ ] Verwerkersovereenkomst met klanten als het reviewsysteem gegevens van hun klanten verwerkt.
- [ ] Overweeg Google Fonts zelf te hosten.

Bronnen: FOD Economie (identificatiegegevens op bedrijfswebsites) en Richtlijn 2011/83/EU alleen via zoeksamenvattingen geraadpleegd, niet de volledige officiële teksten.

## Analytics, toestemming en conversies (zondag 27 december 2026, op preview)

- [x] GA4 G-WCFP2RYC5J centraal via `analytics.js`; laadt alleen na toestemming en alleen op atamarketing.be. Preview stuurt niets (events blijven in `window.dataLayer`).
- [x] Toestemmingsbanner met gelijke knoppen, "Cookie-instellingen" in footer en cookiebeleid; keuze 6 maanden; intrekken stopt meting en wist `_ga`-cookies.
- [x] Events: `aanvraag_profielanalyse`, `aanvraag_samenwerking` (alleen na geslaagde FormSubmit-respons), `contact_email_click`, `contact_phone_click`. Geen persoonsgegevens; `gevonden_via` gaat alleen per e-mail.
- [x] Privacyverklaring en cookiebeleid aangepast; honeypot op het aanvraagformulier.
- [x] Lokaal getest met nagebootste Google- en FormSubmit-antwoorden (27 controles geslaagd). Niet getest: echt GA4-verkeer en echte verzending.
- Niet ingebouwd (niet gevraagd): klikken op aanvraagknoppen.

Handmatig in Google Analytics, vóór publicatie:
- [x] Verbeterde meting: "Formulierinteracties" uitgezet (anders telt GA4 eigen form_start/form_submit).
- [x] Gegevensbewaring (gebeurtenisgegevens): 2 maanden (zo staat het in de privacyverklaring).
- [x] Google-signalen uit; gegevensverwerkingsvoorwaarden geaccepteerd. (Bevestigd door Atilla op zondag 27 december 2026; niet door Claude in GA4 gecontroleerd.)
- [ ] Na publicatie: toestemming geven, in Realtime controleren, en de twee aanvraag-events als belangrijke gebeurtenis markeren.

## Technische eindcontrole

FormSubmit blijft het formuliersysteem; de configuratie blijft behouden.

- [x] Configuratie gecontroleerd (zondag 27 december 2026): drie formulieren naar ata.marketing@hotmail.com, verborgen spamveld, verplicht e-mailveld en B2B-bevestiging, "gevonden via".
- [x] Conversietracking telt alleen een antwoord met HTTP-succes én `success: true`; fout, weigering (ook met HTTP 200) en ingevuld spamveld tellen niet. 28 controles met nagebootste antwoorden geslaagd.
- [ ] Privacycontrole FormSubmit en doorgiften (zie Privacy hierboven).

Verzendtest op preview (zondag 27 december 2026): /apply en /samenwerken/ gaven geen antwoord binnen 20 seconden en er kwam geen mail aan. /en/collaborate/ niet verstuurd. Besluit Atilla: mogelijk domeingebonden (niet bewezen), geen verdere debugging op preview.

## Definitieve technische eindcontrole (zondag 27 december 2026, preview cd9c1d7)

Geslaagd:
- [x] Build en `scripts/check-site.py`: 16 sitemap-URL's, interne links, canonicals, unieke titles en descriptions, één H1, geldige JSON-LD, geen weespagina's, beschermde marketingexpertpagina ongewijzigd.
- [x] 21 pagina's in Chromium op 1366 px en 360 px: geen horizontale scroll, scriptfouten, ontbrekende bestanden of kapotte ankers; mobiel menu opent. /samenwerken/ en /en/collaborate/ hebben bewust geen menu.
- [x] GA4: niets vóór toestemming of na weigering; script alleen op (www.)atamarketing.be, niet op preview.
- [x] Drie formulieren met nagebootste FormSubmit: validatie, succes, weigering, HTTP 500 en netwerkfout; conversie alleen bij succes en toestemming.
- [x] Preview-deployment geslaagd; preview heeft `x-robots-tag: noindex`. Interne bestanden geven 404.
- [x] Prijzen (€750, 3 × €250, webdesign €500 tot €1.500) en garantie consistent.
- [x] Cloudflare: productie = master, preview alleen vanaf preview, build en output juist.
- [x] Herstelpunt: huidige live deployment 2df8ee6c (master dd3825c) voor Rollback in Cloudflare Pages; `backup/pre-sync-2026-12-25` (a0c942b) aanwezig. Preview is fast-forward op master.

Opmerkingen:
- De nu live site geeft 200 (homepage) op onbekende URL's; de nieuwe versie heeft een echte 404.
- `/google-ads/` op preview kan uit de cache nog 200 geven; met een nieuwe query 404 en niet in het buildpakket.
- /apply heeft geen time-out bij een hangende verbinding (bewust verwijderd in bb87674).
- WWW-fout (522) opgelost op zondag 27 december 2026; `http://atamarketing.be` geeft 301 naar https.
- Niet getest: echte verzending, echt GA4-verkeer, externe links, Google- en Schema.org-validators.

## Gepubliceerd op zondag 27 december 2026

PR 2 gemerged (89a3955), deployment fcced0ab geslaagd. Herstelpunt: deployment 2df8ee6c (dd3825c) via Rollback in Cloudflare Pages.

## Formuliertest live (zondag 27 december 2026)

Drie formulieren elk één keer met TEST verzonden. Atilla: mails ontvangen. In de test verscheen geen succesmelding: /apply gaf na 45 s niets, de twee samenwerkingsformulieren toonden de foutmelding na de time-out van 20 s. Open: nagaan of bezoekers de succesmelding zien (anders dubbele aanvragen en geen GA4-conversie).

## Verplichte productiecontrole direct na publicatie (atamarketing.be)

- [x] (zondag 27 december 2026, commit 89a3955) Live pagina's en redirects: alle sitemap-URL's 200, `/apply.html` 308 naar `/apply`, `/google-ads/` en onbekende URL 404.
- [x] WWW: `http://` en `https://www.atamarketing.be` met pad en query geven 301 naar het hoofddomein (of herstellen, zie onderaan; alleen met toestemming).
- [ ] Toestemmingsbanner: vóór keuze en na weigeren geen verzoek naar Google en geen `_ga`-cookie; na accepteren wel.
- [ ] Sitemap op het live domein controleren en indienen in Google Search Console en Bing Webmaster Tools.
- [ ] /apply, /samenwerken/ en /en/collaborate/ elk een keer verzenden met "TEST", inclusief "gevonden via". Verstuurt echte e-mail.
- [ ] Succesmelding zichtbaar en mail ontvangen in ata.marketing@hotmail.com (ook ongewenste mail). Activatiemail van FormSubmit eerst bevestigen en opnieuw verzenden.
- [ ] Na toestemming voor statistieken: GA4 Realtime toont `aanvraag_profielanalyse` of `aanvraag_samenwerking` alleen na een geslaagde verzending.
- [ ] Komt een mail niet aan: meteen oplossen; aanvragen kunnen anders verloren gaan.

## Overige publicatievoorwaarden

- [ ] Publicatiedatum: de vijf nieuwe pagina's, hun JSON-LD en `sitemap.xml` tonen 27 december 2026. Zet bij publicatie de echte datum.
- [ ] Controleer prijzen van Offlow en ClickForest op de publicatiedag; pas bedrag en controledatum aan.
- [ ] Structured data controleren met de validators van Google en Schema.org.
- [ ] Na publicatie: sitemap-URL's (200), `/google-ads/` en onbekende URL (404), leesbaar e-mailadres in ruwe HTML, oude live URL's.
- [ ] Na publicatie: sitemap indienen in Search Console en opname in generatieve AI-functies controleren.
- [x] 301 van `www` naar het hoofddomein: ingesteld met akkoord van Atilla op zondag 27 december 2026 (Redirect Rule). HTTP en HTTPS met pad en query getest.
- [ ] Ontbrekende bedrijfsgegevens (telefoon, profiel-URL's) en tweede case: alleen toevoegen met echte gegevens.

## Bewijs en accounts

- Bewijs Jasmin: uitsnede in cases/jasmin-laser-ontharing/. De volledige schermafbeelding staat bewust niet in Git (openbare repository; herkenbaar gezicht en gegevens van derden): Atilla bewaart het origineel.
- [x] Toestemming voor de case en schermafbeelding verkregen (bevestigd door Atilla op zondag 27 december 2026).
- [x] Meting in incognitovenster: de aangeleverde schermafbeelding is zo gemaakt (bevestigd door Atilla op zondag 27 december 2026).
- [ ] Pas na definitieve websiteafwerking: artikelen op Blogger, Medium en Substack controleren en eventueel aanpassen.
- Bevestig directe openbare URL’s van Medium, Substack, LinkedIn, bedrijfsprofiel, andere vermeldingen en YouTube. Gebruik alleen publiceerbare, verifieerbare reviews met toestemming.
- Search Console: controleer sitemapindiening na release, indexering en nulmeting voor klikken, vertoningen en posities. Voor AI-vermeldingen dezelfde vragen, datum, taal, zoekdienst en bronlinks vastleggen. Geen extra tracking buiten de hierboven beschreven GA4-meting zonder akkoord.
- Bevestig beoogde landen en talen vóór verdere vertalingen en internationale claims. Alleen de homepages vormen een vertaalpaar.
- WWW: Redirect Rule `http.host eq "www.atamarketing.be"`, 301, pad en query behouden. Terugdraaien: regel uitschakelen onder Rules in Cloudflare.

## Designupgrade (zondag 27 december 2026)

- [x] `premium.css` en `motion.js` op alle pagina's; homepage NL/EN heringedeeld. 21 pagina's op 360, 768 en 1280 px zonder horizontale scroll of fouten; formulieren, toestemming, menu en FAQ opnieuw getest met nagebootste antwoorden. Visuele eindbeoordeling: Atilla.

## Formulierverzending via Resend (zondag 27 december 2026, preview)

FormSubmit is verwijderd (vervangt de eerdere FormSubmit-punten hierboven). `form-send.js` + `functions/api/aanvraag.js`, afzender aanvraag@mail.atamarketing.be.

- [x] Echte TEST-verzending op preview, één per formulier: HTTP 200, apply 265 ms, samenwerken 232 ms, collaborate 259 ms; GA4-event alleen in dataLayer (preview stuurt niets).
- [ ] Atilla: drie mails in de inbox (ook ongewenste mail) bevestigen.
- [ ] Vóór publicatie: `RESEND_API_KEY` als secret in Cloudflare Pages **productie**. Zonder die sleutel werkt geen enkel formulier.
- [ ] Privacy: voorwaarden, opslaglocatie en verwerkersovereenkomst van Resend niet geverifieerd.
- [ ] Optioneel: Cloudflare rate limiting op /api/aanvraag (wijzigt instellingen, akkoord nodig).
