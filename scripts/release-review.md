# Review voor publicatie

Alleen voor interne beoordeling. scripts/ valt buiten de Pages-build.

## Aanbod en voorwaarden

Atilla bevestigde op zondag 27 december 2026 de feiten: Google Maps €250 per maand gedurende drie maanden of €750 eenmalig, top 3 binnen 90 dagen of geld terug (alleen Maps), webdesign €500 tot €1.500, SEO/GEO op offerte, Google Ads niet actief aangeboden, KBO uitgesteld. Bestaande afspraken en rechten van klanten blijven intact.

## Open punten die publicatie op live blokkeren

- [ ] J1 Meting: meetinstrument, punt of raster, meetdag, en of één meting in de top 3 volstaat of de positie moet aanhouden.
- [ ] J2 Medewerking: wat de klant aanlevert, binnen welke termijn, en wat bij vertraging of een geschorst Google-profiel.
- [ ] J3 Terugbetaling: wat "investering" omvat, hoe aan te vragen en binnen welke termijn betaald wordt.
- [ ] J4 Start en einde: bevestig dat de 90 dagen starten bij toegang tot de accounts; wat gebeurt na drie maanden.
- [ ] J5 Juridische controle van garantietekst en voorwaarden, ook voor consumenten.
- [ ] J6 Btw: inclusief, exclusief of vrijgesteld. Daarna overal (ook structured data, `valueAddedTaxIncluded`) vermelden.
- [ ] J7 KBO uitgesteld: mogen betaalde opdrachten en facturen vóór inschrijving? `/terms` belooft een factuur.
- [ ] J8 Privacyverklaring ontbreekt (zie concept hieronder).

## Implementatietaken vóór productiepublicatie

- [ ] Google Analytics 4 (meet-ID G-WCFP2RYC5J) inbouwen.
- [ ] Cookieconsent: GA4 pas laden na toestemming, keuze kunnen intrekken, opnemen in de privacy-/cookieverklaring.
- [ ] Conversiemeting: verzonden aanvragen (`/apply`, `/samenwerken/`, `/en/collaborate/`), klikken op e-mail en op de aanvraagknoppen, met herkomstveld "gevonden_via".

## Overige publicatievoorwaarden

- [ ] Publicatiedatum: de vijf nieuwe pagina's, hun JSON-LD en `sitemap.xml` tonen 27 december 2026. Zet bij publicatie de echte datum.
- [ ] Controleer prijzen van Offlow en ClickForest op de publicatiedag; pas bedrag en controledatum aan.
- [ ] Test beide formulieren na overleg met Atilla (verstuurt echte e-mail), inclusief `gevonden_via`.
- [ ] Structured data controleren met de validators van Google en Schema.org.
- [ ] Na publicatie: sitemap-URL's (200), `/google-ads/` en onbekende URL (404), leesbaar e-mailadres in ruwe HTML, oude live URL's.
- [ ] Na publicatie: sitemap indienen in Search Console en opname in generatieve AI-functies controleren.
- [ ] 301 van `www` naar het hoofddomein in Cloudflare (alleen met toestemming, zie onderaan).
- [ ] Ontbrekende bedrijfsgegevens (telefoon, profiel-URL's) en tweede case: alleen toevoegen met echte gegevens.

## Privacyconcept voor beoordeling

Via het formulier voor drie tips gebruiken we je e-mailadres om de tips te sturen. Voor de gratis profielanalyse vragen we voornaam, achternaam, zakelijk e-mailadres, telefoonnummer met landcode, website, bedrijfsnaam, land, gemeente en gewenste timing. Daarmee bekijken we je bedrijfsprofiel en nemen we contact op over je aanvraag. De formulieren verzenden de gegevens via FormSubmit naar ata.marketing@hotmail.com. Voor vragen kun je dit adres gebruiken.

Technische controle van de bron: POST via FormSubmit (AJAX of formulieractie), sessionStorage voor taalkeuze, externe Google Fonts en op sommige pagina’s Tailwind CDN. Controleer externe verzoeken en opslag in de uiteindelijke productieomgeving. Er is geen nieuwe tracking toegevoegd.

Vóór publicatie van een privacyverklaring: bevestig officiële verwerkingsverantwoordelijke, vestigingsgegevens, ondernemingsnummer, contactpunt en eventuele functionaris. Documenteer per doel de grondslag, noodzakelijke velden, bewaartermijn en verwijderprocedure. Controleer verwerkers, overeenkomsten, ontvangers, locaties en eventuele doorgiften en waarborgen voor FormSubmit, e-mail, hosting en externe bronnen. Bevestig rechten, klachtenprocedure, cookies en eventueel afzonderlijk marketinggebruik. Laat de tekst toetsen en link de goedgekeurde versie bij beide formulieren en in de footer.

De samenwerkingsvragenlijst (/samenwerken/ en /en/collaborate/) verzendt antwoorden over bedrijf, marketingvraag en doel, naam, bedrijfsnaam, e-mailadres en optioneel website via FormSubmit. Neem dit op in de privacyverklaring.

## Bewijs en accounts

- Jasmin: bevestig toestemming voor publicatie van de case en apart voor screenshots. Lever geanonimiseerde cijfers voor vergelijkbare periodes met datum, bron, zoekterm en gebied. Voor aanvragen ook de meetdefinitie en herkomst. Geen persoonsgegevens of ruwe klantgegevens in Git.
- Bevestig directe openbare URL’s van Medium, Substack, LinkedIn, bedrijfsprofiel, andere vermeldingen en YouTube. Gebruik alleen publiceerbare, verifieerbare reviews met toestemming.
- Search Console: controleer sitemapindiening na release, indexering en nulmeting voor klikken, vertoningen en posities. Voor AI-vermeldingen dezelfde vragen, datum, taal, zoekdienst en bronlinks vastleggen. Geen extra tracking zonder akkoord.
- Bevestig beoogde landen en talen vóór verdere vertalingen en internationale claims. Alleen de homepages vormen een vertaalpaar.
- WWW 522: aparte toestemming voor Cloudflare vereist. Controleer proxy en TLS voor www. Match alleen http.host eq "www.atamarketing.be". Doel concat("https://atamarketing.be", http.request.uri.path), status 301, query behouden. Test HTTP en HTTPS met pad en query. Laat crawlerbeleid ongemoeid.

## Open punten uit de copyronde (zondag 27 december 2026)

- [ ] J9 Na de drie maanden: stopt het beheer (wekelijkse berichten en verslagen) of loopt het door? Voorwaarden zeggen alleen "tijdens de samenwerking".
- [ ] J10 Maandbetaling: wanneer worden de drie termijnen van €250 gefactureerd? Voorwaarden spreken over één factuur "voor het afgesproken bedrag".
- [ ] J11 Beschermde pagina: "De website wordt gevonden bij een webzoekopdracht naar laserontharing in Lommel" is niet bewezen; "beoordeel zelf mijn resultaten" terwijl er geen gemeten resultaten staan. Niet aangepast.
- [ ] J12 Het externe Blogger-artikel (gelinkt op de homepages) is niet gecontroleerd op aanbod en prijzen.
- [ ] J13 Antwoordtermijn op aanvragen en levertijd van de gratis video zijn nergens vermeld; alleen toevoegen als Atilla ze bevestigt.
