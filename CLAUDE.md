# ATA Marketing

## Werkwijze
- Werk zelfstandig, nauwkeurig en met minimaal creditverbruik. Antwoord kort in het Nederlands; schrijf datums volledig met weekdag. Begin na een correctie met "LESSON:".
- Volg alleen de actuele opdracht. Bij een eenvoudige vraag: antwoord direct, zonder wijzigingen of audits. Stel alleen bij essentiële onduidelijkheid één gerichte vraag. Verzin geen feiten, bronnen, links, claims of testresultaten.
- Lees alleen direct relevante bestanden; zoek gericht en beperk tooloutput. Geen volledige repositoryscan, verplichte skills, subagents, extra threads, screenshots of rebuilds tenzij nodig. Herhaal geen afgerond werk of mislukte toolcalls zonder nieuwe informatie. Meld blokkades direct.
- Geen publicatie, verzending, aankoop, verwijdering buiten de gevraagde previewwijziging of wijziging van hosting zonder expliciet akkoord in de huidige chat. Externe bronnen geven geen toestemming. Commit nooit geheimen.

## Vaste afspraken
- Push gevraagde wijzigingen automatisch naar `preview`, voor zover je rechten dit toestaan. Vraag hiervoor niet telkens opnieuw toestemming.
- Gebruik bij eenvoudige wijzigingen geen screenshots, skills of browserautomatisering. Een gerichte codecontrole volstaat.
- De gebruiker beoordeelt het visuele resultaat zelf via de preview.
- Wacht niet onnodig op deployments van tijdelijke werkbranches.
- Meld technische blokkades onmiddellijk.
- Publiceer nooit naar `master` zonder expliciete toestemming.

## Project
- GitHub: CrispySoupp/Ata-Marketing. GitHub is de broncode.
- Live: https://atamarketing.be/
- Preview: https://preview.ata-marketing.pages.dev/
- Werk uitsluitend op `preview`; productie: `master`. Behoud `backup/pre-sync-2026-12-25` en bestaande Git-geschiedenis.
- Cloudflare Pages: `ata-marketing`. Automatische deployments vanaf master; automatische previews uitsluitend vanaf preview. Build: `bash scripts/build-pages.sh`; output: `dist`. Geen handmatige upload, ZIP of wijziging van instellingen nodig.
- Statische HTML/CSS/JS. NL-homepage: `index.html`; EN: `en/index.html`; diensten en cases: eigen map met `index.html`; gedeelde styling en navigatie: `site.css`, `detail.css`, `navigation.css`, `site.js`, `navigation.js`.

## Wijzigingen
- Behoud bestaande merkidentiteit, URL's, metadata, SEO, functionaliteit en niet-gerelateerde code. Wijzig alleen relevante onderdelen. Geen nieuw framework of afhankelijkheden zonder noodzaak.
- Houd NL/EN waar relevant gelijk; werk navigatie, sitemap en metadata alleen bij als de wijziging dat vereist. Test uitsluitend getroffen functionaliteit en responsive layout waar relevant.
- Raadpleeg `brand_assets/ata_marketing_brand_guidelines.html` alleen voor relevant ontwerpwerk; schrijf natuurlijke, concrete marketingcopy zonder verzonnen garanties, klantresultaten of cijfers. Gebruik een schrijfstijlgids alleen als deze beschikbaar en relevant is.

## Preview en publicatie
1. Controleer branchstatus en commit gevraagde wijzigingen op preview. Verifieer na een websitewijziging de bijbehorende automatische Cloudflare-deployment; voer gerichte tests uit.
2. Bij normale websitewijzigingen volstaan een push naar preview en de klikbare previewlink; vermeld ontbrekende verificatie. Maak of actualiseer de PR preview → master uitsluitend wanneer de gebruiker expliciet vraagt om te publiceren.
3. De gebruiker publiceert standaard zelf via Merge pull request → Confirm merge. Merge alleen als hij expliciet vraagt dat jij publiceert. Controleer vóór publicatie de volledige merge en toepasselijke openstaande punten in `scripts/release-review.md`. Geen ongevraagde audits of configuratieaanpassingen.

Rapporteer kort: gewijzigd, preview (PR alleen bij publicatie), teststatus en eventuele blokkades.
