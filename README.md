# solarteamwebsite

Statische website van Solarteam Hydrovolt (zonneboot met hydrofoils). Pagina's: `index.html` (welkom), `verhaal.html`, `boot.html`, `team.html`, `updates.html`, `contact.html`; opmaak in `style.css`, geen build-stap. Elke pagina heeft een Engelse versie met `-en` in de naam (`index-en.html` enz.); de vlaggetjes NL/EN links in de menubalk wisselen tussen beide (`flag-nl.svg`, `flag-gb.svg`). De Engelse teksten zijn in Brits Engels. Bij een bezoek kiest `taal.js` de taal van het systeem (Nederlands → NL, anders EN); een klik op EN/NL wordt onthouden. Test: `node scripts/test_taal.js`. Pas een tekst altijd in beide talen aan. Kop en menu staan in elke pagina: pas ze in alle twaalf aan. Na een wijziging in `style.css`: verhoog `?v=` in alle pagina's, anders tonen browsers de oude opmaak uit hun cache.

Lokaal bekijken: open `index.html` in je browser.

Live op https://solarteamhydrovolt.nl (GitHub Pages vanaf `main`, domein in `CNAME`).

Nog in te vullen: foto van Matthijs. Foto's van de boot staan op De boot (`boot-foto-*.jpg`, max. 1200 px, zonder metadata; geen herkenbare personen zonder toestemming).

## Vaste indeling

- Elke pagina: compacte balk (`header.nav`: bootlogo + naam, menu, taalkeuze), `section.hero.split` (grote titel + korte tekst links, beeld op een roze schijf rechts), daarna `section`s, footer. Beelden: de boot (Welkom, Ons verhaal), een foto van het geraamte (De boot, `boot-foto-1.jpg`), de portretten (Het team), `tekening-updates.svg` en `tekening-contact.svg`.
- Stijl: lichtblauwe basis, bootblauw als tweede kleur, bannerroze alleen als accent (schijf achter de boot, "nu" in de tijdlijn, sponsor-oproep, footer). Zacht: geen donkere randen, afgeronde hoeken, zachte blauwe schaduwen, subtiele verlopen.
- Ritme: na de kop wisselen witte banden (`band-white`) en lichtblauw af; per pagina springt één onderdeel eruit met een blauwe band (`band-blue`).
- Lettertypen: koppen in Berlin Sans FB Demi (zoals het logo) met Fredoka als vervanging; lopende tekst in Outfit (`fonts/`, OFL).
- Knoppen altijd in een `div.buttons`; de hoofdactie krijgt `button primary` (blauw), de rest is `button` (wit).
- Sponsorlogo's staan in een vak van gelijke hoogte (`.sponsor img`, `object-fit: contain`), zodat de bedrijfsnamen eronder op één lijn staan. Nieuwe sponsor: logo met transparante achtergrond, ongeveer 600 px breed.
- Opsommingen met een kopje zijn tegels (`ul.tiles`, of `ol.tiles` voor stappen met grote nummers): `<li><strong>Kopje</strong> Uitleg</li>`, zonder dubbele punt. Uitleg van symbolen bij formules blijft een lijst (`ul.points`). Formules via `.formula`.
- Beweging (`speels.js` + CSS): koppen worden scherp, tekst schuift zacht omhoog, kaarten wiebelen binnen en kantelen mee met de muis; alles verschijnt al net vóór het in beeld komt. Langs de randen vervormen roze ringen, dobberen rondjes en draaien gestippelde bogen. Bovenaan dobbert het beeld en stijgt het op als je scrolt; de tijdlijn gaat stap voor stap mee met het scrollen. Voor soepel scrollen: alleen `transform`/`opacity` animeren (geen `border-radius`, geen `backdrop-filter`), bewegende vormen met `will-change: transform`. Alles staat uit bij "minder beweging".
- `boot-logo.png` is de boot uit `banner.jpg` met doorzichtige achtergrond.

## Ontwerpregels (uit "10 Niche Design Hacks" en "17 Design Polish Tips", Charles Liu)

Toegepast:
- Concentrische hoeken: een afgerond element binnen een afgerond vlak krijgt radius = buitenradius − tussenruimte (geen losse witte vlakjes binnen kaarten).
- Randen met transparantie (`--line`), zodat ze op elke achtergrond passen.
- Geen witte vlakken achter logo's/producten; logo's met transparante achtergrond.
- Meta-tags + voorbeeldafbeelding (`og:*`) op elke pagina.
- Alle tinten uit één kleurfamilie (tokens in `:root`), één ontwerpsysteem.
- Knoppen op één regel (`white-space: nowrap`).
- Zichtbare focusrand voor toetsenbordgebruikers (`:focus-visible`), die de vorm van het element volgt.
- Actieve menu-items verspringen niet (vaste onderrand, alleen kleur wisselt).
- Niets scrollt zijwaarts op telefoons; geen dunne, kleine tekst.

Gebruiken zodra het van toepassing is: OKLCH voor paletten en verlopen, `dvh`/`svh` i.p.v. `vh`, maskers aan de randen van carrousels, gelijke lijndikte voor iconen en tekst, `mix-blend-mode: multiply` voor productfoto's op wit, schaduwen getint in de achtergrondkleur, urgentie ook in woorden (niet alleen rood), animaties ≥ 24 fps, doorgestreepte nullen in codes, hangende aanhalingstekens.

## Updates-pagina (`updates.html`)

Eén feed, van nieuw naar oud (`updates.js`), gevuld uit twee bestanden in `updates/`:

- `instagram.json`: wordt automatisch gevuld door de workflow `.github/workflows/instagram.yml` (elke 6 uur, of met de hand via **Actions → Instagram-updates → Run workflow**). Die haalt de laatste 12 posts op via de Instagram API en zet de afbeeldingen in `updates/ig/`, zodat de site geen scripts of cookies van Instagram laadt. Nodig: een Instagram-account van het type Zakelijk of Maker en een token als repository-secret `IG_TOKEN` (**Settings → Secrets and variables → Actions**): een Instagram-token (`IG…`) of een Facebook-token (`EAA…`, bij voorkeur een pagina-token van de Facebook-pagina waaraan het Instagram-account gekoppeld is). Het script kiest zelf de juiste route. Zonder token doet de workflow niets.
- `gofundme.json`: `doel` in hele euro's en een lijst `stand` met per update de datum en het opgehaalde bedrag, bijvoorbeeld `{"datum": "2026-12-20", "opgehaald": 520}`. Voeg bij elke nieuwe stand een regel toe (oude regels laten staan). Elke keer dat er een nieuwe honderd of 25/50/75/100% van het doel bij komt, verschijnt er een bericht in de feed. De contactpagina toont de laatste stand als voortgangsbalk (`gofundme.js`). GoFundMe heeft geen openbare API, dus dit vul je met de hand in.

Tests: `python3 scripts/test_fetch_instagram.py` (vanuit `scripts/`) en `node scripts/test_updates.js`.
