# solarteamwebsite

Statische website van Solarteam Hydrovolt (zonneboot met hydrofoils). Pagina's: `index.html` (welkom), `verhaal.html`, `team.html`, `contact.html`; opmaak in `style.css`, geen build-stap. Kop en menu staan in elke pagina: pas ze in alle vier aan. Na een wijziging in `style.css`: verhoog `?v=` in de vier pagina's, anders tonen browsers de oude opmaak uit hun cache.

Lokaal bekijken: open `index.html` in je browser.

Live op https://solarteamhydrovolt.nl (GitHub Pages vanaf `main`, domein in `CNAME`).

Nog in te vullen: sponsorlogo's en eventueel teamnamen en foto's van de boot.

## Vaste indeling

- Elke pagina: banner, menu, `section.hero` (gecentreerde titel + korte tekst), daarna gewone `section`s, footer.
- Alleen de hero is gecentreerd; alle andere secties staan links uitgelijnd.
- Knoppen altijd in een `div.buttons`; één `button` (blauw) als hoofdactie, de rest `button secondary`.
- Inhoud in blokken via `.cards` / `.card`; uitgelichte tekst via `.goal` of `.formula`.
