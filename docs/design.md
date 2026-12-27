# Husk – veien til et fullverdig idle-spill

**Hvorfor:** Husk skal være et langt idle-spill (mer enn to uker), med en start som er lett å komme inn i. Arv-treet kan gjerne være nesten uoppnåelig. Tonen, historien og klovnene beholdes. Gamle lagringer skal alltid virke.

**Vurderte måter å jevne tempoet på:** (1) bare monumentpriser: hjelper lite, fordi byggprisene er veggen. (2) bare byggpriser: gir ekstreme priser. (3) begge, én tabell per tidsalder: valgt.

## Rekkefølge
1. **v0.15 (ferdig): tempo og start.** Mål per tidsalder, aktiv spiller: 15, 28, 54, 100, 190, 360, 690, 1300 min.
2. **v0.17 (ferdig): faner** nederst, gamle tidsaldre som korte oppsummeringer. v0.16: app på hjemskjermen og sikkerhetskopier.
3. Sent spill: valg i Ekko, særpreg i Moderne tid, ordentlig slutt.
4. Finpuss: «mens du var borte», PC-visning, installering på mobil.
5. Mer innhold (avtales).

## Verktøy
- `node tools/tempo.js index.html [0 | sek mellom besøk] [antall tidsaldre] [runder]` måler tempo.
- `node tools/tune.js <fil uten TEMPO-tabell>` finner faktorer. Den må kjøres mot v0.14, ellers ganges faktorene dobbelt.
- `node tools/ui.js <mappe>` tester start, gammel lagring og nullstilling.
