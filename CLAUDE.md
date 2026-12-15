# Context: website Solarteam Hydrovolt

Deze repository is de website van Solarteam Hydrovolt (https://solarteamhydrovolt.nl), gehost via GitHub Pages vanaf `main`.
Technische uitleg (bestanden, updates, Instagram-workflow, tests) staat in `README.md`. Dit bestand bevat de inhoudelijke context en de afspraken.
**De repository is openbaar:** zet hier en op de site alleen informatie die openbaar mag zijn (zie Privacy).

## Het team en het project

- Solarteam Hydrovolt: drie leerlingen van het **Linde College in Wolvega** (Technasium). De schoolnaam mag op de site.
  - **Sem Wardenier** (16): hydrofoilontwerp & projectcoördinatie.
  - **Matthijs Bathoorn** (17): ontwerp & berekeningen.
  - **Bram Dingerdis** (17): communicatie & elektrisch systeem; vraagt de meeste aanpassingen aan de site aan.
- Het project is hun **meesterproef** voor O&O (Onderzoeken & Ontwerpen). Start augustus 2026, inleveren **maart 2027**.
- **Opdrachtgever:** de Young Solar Challenge (YSC), een zonnebootwedstrijd voor middelbare scholieren in Nederland.
- **Opdracht:** hydrofoils ontwikkelen en testen waarmee de **V6-romp** van de YSC loskomt van het water. Hydrofoils worden binnen de YSC nu alleen in de A/M-klasse gebruikt, nog niet in de Young Solar-klasse. Kennis en resultaten gaan naar de YSC, zodat andere teams erop verder kunnen bouwen.
- Geschiedenis bij de YSC: **2023 RC-klasse (Nederlands kampioen)**, 2024–2025 Young Solar-klasse.
- Doel formuleren als haalbaar en stapsgewijs ("ontwikkelen en testen"), niet als alles-of-niets. De eerste vlucht heeft geen datum en hoeft niet genoemd te worden; maart 2027 is alleen de inleverdatum.

## De boot (bekende feiten, niets verzinnen)

- Romp: V6-romp van de YSC, 5,5 m lang en 1,4 m breed.
- Hydrofoils: **voor en achter**, van **aluminium**, NACA 2412-profiel, invalshoek 5°. Waar ze geproduceerd worden is nog niet bekend.
- Aandrijving: Torqeedo-elektromotor met lange staart, 3.0 (3,0 kW) of 6.0 (6,0 kW); keuze volgt nog. Energie: zonnepanelen (niet noemen bij de GoFundMe).
- Sleeptest december 2026: één meting bij 12 km/u, doel was de **wrijvingscoëfficiënt** van de romp bepalen.
- Stand (december 2026): ontwerpen en berekenen grotendeels klaar; wachten op groen licht van de expert om te produceren. Daarna productie, testen op het water, inleveren maart 2027.
- Nog onbekend (vragen, niet invullen): vleugeloppervlak, loskomsnelheid, gewicht, meetwaarden sleeptest, productiepartner.

## Geld en sponsoren

- GoFundMe: https://www.gofundme.com/f/solarteam-hydrovolt, doel € 1.800. Besteding: materiaal hydrofoils, productie, motor/elektra.
- Standen staan in `updates/gofundme.json` (lijst met datum + bedrag; regels toevoegen, niet vervangen). Feed meldt elke nieuwe € 100 en 25/50/75/100%.
- Sponsoren (op de welkomstpagina, logo + link, namen op één lijn): CADBureau.nl (https://cadbureau.nl) en Edwin Bathoorn (LinkedIn).
- Sponsorpakketten bestaan, maar worden alleen gedeeld wanneer een bedrijf contact opneemt. Mogelijke tegenprestaties (afhankelijk van pakket): logo op de website, vermelding op Instagram, logo op de boot.

## Doelgroep en toon

- Vooral voor **sponsoren en donateurs** en voor **familie, vrienden en volgers**.
- Schrijf **"ons team"** in plaats van "wij"/"we". Je-vorm voor bezoekers, **u-vorm** voor sponsoren en op de contactpagina.
- Elke tekst staat in het Nederlands én in **Brits Engels** (`*-en.html`); pas altijd beide aan.
- Twee significante cijfers bij wetenschappelijke waarden; lengtes in meters; geen wetenschappelijke notatie in gewone lopende tekst.
- Geen emoji's op de site.

## Privacy (nooit op de site of in deze repository)

- De naam van de expert (altijd "onze expert").
- Geldbedragen van individuele sponsoren.
- De testlocatie (liever niet noemen).
- Privécontactgegevens: alleen info@solarteamhydrovolt.nl en Instagram @solarteamhydrovolt.
- Instagram-token en andere geheimen alleen als GitHub-secret, nooit in code of chat.

## Werkwijze

- Het hele team levert teksten aan; werk direct op `main`.
- Na een wijziging in `style.css` het `?v=`-nummer in alle pagina's ophogen.
- De site blijft na maart 2027 online, met het eindresultaat erbij als naslag voor de YSC en andere teams.
- Nog open: Instagram-token (paginatoken als `IG_TOKEN`), Cloudflare Web Analytics-token, foto van Matthijs, meetgegevens voor De boot.
