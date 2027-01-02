# tools – test og mål spillet

Én jobb: vise om en endring i `index.html` er trygg. Trenger Node og Playwright med Chromium. Alt kjøres fra roten.

## Inn
- Det som testes: `index.html`
- Hvilke tester en endring krever: `docs/kart.md`

## Slik
1. Rett en feil? Skriv testen først, og se at den er rød.
2. Kjør testene som gjelder mens du jobber.
3. Kjør alle elleve før du publiserer. `<mappe>` er en mappe utenfor repoet der bildene havner.

```
M=<mappe>; for t in ui app story late niva; do node tools/$t.js $M | tail -1 & done; wait
for t in varde terreng stille arv ro; do node tools/$t.js $M | tail -1 & done; wait
node tools/oppdrag.js vanlige | tail -1
node tools/oppdrag.js terreng | tail -1
node tools/oppdrag.js flere | tail -1
node tools/oppdrag.js alene | tail -1
```

## Sjekk
Alle elleve skriver «Alt grønt». Ser du `FEIL` eller `STOPP`, er den ikke grønn. Chromium er ikke en iPhone, så si fra når noe ikke er prøvd der.

## Tester
- `node tools/app.js <mappe>` tester appen på hjemskjermen, sikkerhetskopier og oppdatering.
- `node tools/niva.js <mappe>` tester nivåer, hopp, tekst på knappene og overgang fra gamle lagringer.
- `node tools/arv.js <mappe>` tester Arv-treet.
- `node tools/ui.js <mappe>` tester start, gammel lagring og nullstilling.
- `node tools/story.js <mappe>` tester Bærerne gjennom 38 runder.
- `node tools/late.js <mappe>` tester følget, Nettverk og valgene.
- `node tools/varde.js <mappe>` tester bygg med egen rolle og Varden. `tempo.js` kjøper dem bare med 1 som siste valg.
- `node tools/terreng.js <mappe>` tester at hvert terreng har alt innhold, og de fire nye rytmene.
- `node tools/stille.js <mappe>` tester Stillhetens tid. Tester som laster siden på nytt, må bruke http: nettleseren mister av og til lageret for `file://`, også uten spillet.
- `node tools/ro.js` tester at ingenting hopper, raden med tidsaldre og kontrasten mot himmelen. Kort utenfor skjermen fylles sent (`__skipCard`), så høyden må ligge i CSS, ikke i innholdet. Meldinger og hint legges i `#over`, over bunnlinjen.
- `node tools/oppdrag.js [vanlige|terreng|flere|alene] [vis]` spiller runder og tester at alle oppdragene kan nås. `alene` sjekker at Hjelperen ikke klarer oppdragene med frist uten spilleren. `vis` skriver når hvert av dem blir klart.
- Sett `Engine.s.quests=[]` før du måler med `sim.js`. Et oppdrag som forbyr et bygg, får Hjelperen til å hoppe over det, og da blir målingen feil.

## Målinger
- `node tools/tempo.js index.html [0 | sek mellom besøk] [antall tidsaldre] [runder]` måler tempo.
- `node tools/tune.js <fil uten TEMPO-tabell>` finner faktorer. Den må kjøres mot v0.14, ellers ganges faktorene dobbelt.
- `node tools/hopp.js index.html [antall tidsaldre]` viser hvor mange hopp som er nær, midt i hver tidsalder.
- `node tools/fin.js index.html '{"stone":[g,b]}' [antall tidsaldre]` finjusterer monumentprisene.
- `sim.js` er simuleringen de andre bruker. `ikon.js` lager ikonene.
- Mål før og etter med samme spiller. Én kjøring svinger ca. 7 % av seg selv.
