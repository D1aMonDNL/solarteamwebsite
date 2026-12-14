# solarteamwebsite

Statische website van Solarteam Hydrovolt (zonneboot met hydrofoils). Pagina's: `index.html` (welkom), `verhaal.html`, `boot.html`, `team.html`, `contact.html`; opmaak in `style.css`, geen build-stap. Kop en menu staan in elke pagina: pas ze in alle vijf aan. Na een wijziging in `style.css`: verhoog `?v=` in de vijf pagina's, anders tonen browsers de oude opmaak uit hun cache.

Lokaal bekijken: open `index.html` in je browser.

Live op https://solarteamhydrovolt.nl (GitHub Pages vanaf `main`, domein in `CNAME`).

Nog in te vullen: sponsorlogo's en eventueel teamnamen en foto's van de boot.

## Vaste indeling

- Elke pagina: banner, menu, `section.hero` (gecentreerde titel + korte tekst), daarna gewone `section`s, footer.
- Alleen de hero is gecentreerd; alle andere secties staan links uitgelijnd.
- Knoppen altijd in een `div.buttons`; één `button` (blauw) als hoofdactie, de rest `button secondary`.
- Opsommingen als lijst (`ul.points` / `ol.points`, **kopje**: uitleg) in plaats van losse kaders; kaarten (`.cards`) alleen waar nodig. Formules via `.formula`.

## Ontwerpregels (uit "10 Niche Design Hacks" en "17 Design Polish Tips", Charles Liu)

Toegepast:
- Concentrische hoeken: een afgerond element binnen een afgerond vlak krijgt radius = buitenradius − tussenruimte (geen losse witte vlakjes binnen kaarten).
- Randen met transparantie (`--border`), zodat ze op elke achtergrond passen.
- Geen witte vlakken achter logo's/producten; logo's met transparante achtergrond.
- Meta-tags + voorbeeldafbeelding (`og:*`) op elke pagina.
- Alle tinten uit één kleurfamilie (tokens in `:root`), één ontwerpsysteem.
- Knoppen op één regel (`white-space: nowrap`).
- Zichtbare focusrand voor toetsenbordgebruikers (`:focus-visible`), die de vorm van het element volgt.
- Actieve menu-items verspringen niet (vaste onderrand, alleen kleur wisselt).
- Niets scrollt zijwaarts op telefoons; geen dunne, kleine tekst.

Gebruiken zodra het van toepassing is: OKLCH voor paletten en verlopen, `dvh`/`svh` i.p.v. `vh`, maskers aan de randen van carrousels, gelijke lijndikte voor iconen en tekst, `mix-blend-mode: multiply` voor productfoto's op wit, schaduwen getint in de achtergrondkleur, urgentie ook in woorden (niet alleen rood), animaties ≥ 24 fps, doorgestreepte nullen in codes, hangende aanhalingstekens.
