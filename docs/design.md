# Husk – veien til et fullverdig idle-spill

**Hvorfor:** Husk skal være et langt idle-spill (mer enn to uker), med en start som er lett å komme inn i. Arv-treet kan gjerne være nesten uoppnåelig. Tonen, historien og klovnene beholdes. Gamle lagringer skal alltid virke.

**Vurderte måter å jevne tempoet på:** (1) bare monumentpriser: hjelper lite, fordi byggprisene er veggen. (2) bare byggpriser: gir ekstreme priser. (3) begge, én tabell per tidsalder: valgt.

## Rekkefølge
1. **v0.15 (ferdig): tempo og start.** Mål per tidsalder, aktiv spiller: 15, 28, 54, 100, 190, 360, 690, 1300 min.
2. **v0.17 (ferdig): faner** nederst, gamle tidsaldre som korte oppsummeringer. v0.16: app på hjemskjermen og sikkerhetskopier.
3. **v0.18 (ferdig): Bærerne.** Ett kapittel per runde fra runde 2 (24 stk. i fire bolker), 24 løse blader fra Renessansen og utover, og 12 korte tekster etterpå. Dette er slutten på fortellingen, og man kan spille videre etter den. Telleren er `s.kap`, uavhengig av `s.resets`. Tekstene ligger i `Content.bear`, `Content.leaves` og `Content.afterBear`.
   - Tegnene på skinnet: ti først, så ett per bærer. Bærer nummer n gir tegn 10 + n. Hold tallene like i nye tekster.
   - **v0.20 (ferdig): følget, nettverk og valg.** Hvert Ekko gir én av ni bærere for alltid (`FOL`, `s.fol`, `s.ekPick`), men bare bærere spilleren har møtt. Moderne tid har Nettverk (`s.net`, `netBonus`). Fire valg i `Content.bearVal` endrer bare tekst (`s.val`).
4. **v0.19: roligere utseende.** Retning: lun, håndlaget og stille; skinn, aske og bål. Scenen og Bærerne får skinne, resten er rolig.
   - `fillOf()` mørkner knappefarger til hvit tekst har kontrast 4,5. Bruk `--agef`/`--acf` som fyll, `--agec`/`--ac` til streker og ikoner.
   - Glo (`--ember`) betyr «klart». Mønster hører til overskriftene, ikke bak tekst. Hjørneradius følger terrenget (`--rad`) med vilje.
   - Gjenstår: «mens du var borte».
5. **v0.21 (ferdig): hendelser med valg** (`VAL`, `s.valEv`). De venter på svar og straffer aldri fravær.
   **v0.22:** rettelser. Følget (`Content.fol`) ligger i `calcFx`, og midlertidige bonuser er ikke med i lagret fart.
   **v0.23 (ferdig): bygg med egen rolle og Varden.** `Content.roles` har grense, tekst og virkning, og virkningen er grense × n/(n+12). De har `prod:{}` og `role:1`, ingen nivåer, og automatisk kjøp hopper over dem. Mål med testspilleren: ca. 10 % kortere tid per tidsalder. Bonusene legger seg oppå hverandre: med grensene 100/20/50/4 % gikk Industri 23 % raskere eller mer. Målingen svinger ca. 7 % av seg selv, så mål alle åtte tidsaldrene og sammenlign med flere kjøringer uten bonus. Varden (`s.varde`, `s.vardeR`, `Content.vardeN`) får én stein per hovedmonument og nullstilles aldri.
   **v0.25: fire nye terreng, ett per rytme.** Myrland (rolig, `off`), Jungel (aktiv, `trail`/`s.sti`), Terrasseland (optimerende, `steps`) og Stormland (risiko, `wild`). `Engine.evEff` gir hendelsens virkning der du er.
   Fem tidsaldre med samme testspiller, sum i minutter: Slette 384, Fjellrike 503, Terrasseland 545, Skog 637, Jungel 696–1140 (full sti til ingen klikk), Vulkanland 899, Øyrike 932, Kystland 945, Elvedal 986, Stormland 1026, Ørken 1129, Myrland 1223, Steppe 1342, Arktisk 1428. Én kjøring hver. Slette var klart sterkest (+1 % per 25 bygg uten tak), og eieren ville ha den vanskeligere. Nå gir den halvparten etter +40 % (`expN`).
   Åtte tidsaldre på Slette, første runde: 21/35/61/119/259/456/1187/1860 min, sum 67 t mot 46 t før. Hardt tak på +40 % ga 136 t og et hopp på 3,7 ganger til Moderne tid. En tredel ga 80 t.
   **v0.26: Stillhetens tid**, id `still`, etter Romalder. Valgt av eieren blant tre forslag. Tallene står direkte ved `registerAge`, og de gamle faktortabellene nevner den ikke. Bare `TEMPO` gjelder.
   Belønningen for Romalder følger fortsatt `tech_space` (+60 Arv, stjerne, `fin`). `tech_still` gir +60 til. `end` og `gl_end` fortelles nå først ved `tech_still`. Gamle lagringer med ferdig Romalder flyttes i `migrate`. Rekorden for en runde måles til Romalder er ferdig.
   Slukk stjernene: `Content.stars`, `s.slukk`, `slukk(id)`. Én per monumenttrinn. Til sammen +150 % produksjon, mens byggene i en slukket tidsalder lager halvparten. Vokterhus (`fx.guard`) demper det. Måling i første runde: 2773 min (46 t) med stjerner, over 79 t uten. Romalder 1855.
   **v0.27: nytt Arv-tre.** Eieren vil ha hundrevis av oppgraderinger, så alle 277 noder, priser og virkninger er uendret. Eieren vil ha penere og enklere bruk, ikke nye evner nå. Ett tre på forsiden (`PL` gir plass til hver gren), rekker i hver gren (`Arv.rows`), søk, «Har råd til», kjøp av flere og mål (`s.arvMal`).
   `mr` på en node er nå en bolk, og `Content.arvAt` gir hvor mye Arv som må være tjent (`Engine.arvEver()`, `s.arvBase` + `s.arvTotal`). Ekko flytter `arvTotal` til `arvBase`. Bruk bare `nodeVisible` for å avgjøre om en node kan kjøpes.
   **v0.28:** bunnlinjen løsnet på iPhone. Siden selv ruller aldri mer, bare `#page`. Bruk `#page` til rulling, ikke `window`, og ikke gi `#dock` `position:fixed`.
   **v0.29:** eieren syntes prosentkjøpene ikke ga noe ved 10, 25, 50 og 100. Det stemte: `amp`-bygg brukte aldri milepælene. Nå har de egne hopp (`AMPMS`), nivåene er delt i fem små med hopp (`LVMS`), og hvert hopp i en tidligere tidsalder gir +1 % (`grunnmur()`). Kortet må alltid vise hoppet bygget faktisk får (`nextReward(b,n)`).
   `f.lvl` regnes fortsatt per gammelt nivå, altså per fem nye. `s.lvv=2` betyr at nivåene i lagringen er ganget med fem. `tools/niva.js` tester dette, og `tools/hopp.js` viser hvor mange hopp som er innen ti minutter.
   **v0.30:** klikk ga ca. 1 mat uansett. Eieren valgte «Fart på alt», ca. +25 % ved fem klikk i sekundet (`s.varme`, `klikkTak()`). Farten holdes utenfor `rates(true)`. Jungel bruker `s.sti` i stedet.
   **v0.31:** tettere trapp (`MILESTONES`, `AMPMS`, `LVMS`), samme samlede styrke på de gamle trinnene. Endres trappen igjen, må `overgang()` få de gamle tabellene og `Content.byt` et nytt tall per tidsalder. Billigere bygg og dyrere monumenter bremser ikke den som er innom av og til, det er prøvd.
   **v0.33:** eieren syntes det ble mye rulling. Nå vises én tidsalder om gangen, valgt i en rad med ikoner. Eieren sa nei til en knapp som kjøper alle hopp, for da mister automatisk kjøp sin funksjon. Prikken viser bare hopp du har råd til. Skriftstørrelser: 11, 12, 13, 15 og 18 px (søkefeltet 16, ellers zoomer iPhone).
   **v0.37:** de fire nye terrengene har tre egne oppdrag hver, og ett av rundens tre er alltid terrengets eget, ellers ville de sjelden blitt trukket blant 76. Oppdrag i Stillhetens tid krever at forrige runde nådde dit. Oppdragene om Myrmalmovnen og Krydderhuset har frist før Renessansen, for Hjelperen når 75 alene like etter (v0.37.1). Byggene er like gode som i de andre terrengene. En tidligere måling sa noe annet fordi et trukket oppdrag fikk Hjelperen til å hoppe over dem. Prestasjonene gir fortsatt ingen bonus.
   **v0.38:** alle 15 terreng har egne oppdrag. «Uten bygg X» brukes ikke i nye oppdrag: Hjelperen hopper over forbudte bygg, og runden blir like rask (målt i Middelalder og Industri), så de er gratis. Det gjelder trolig også de eldre «uten»-oppdragene. Åkerbonusen kan ikke presses opp, for prisene bestemmer hvor mange bygg man når.
   Resten av innholdet: Eieren vil ha alt dette: hendelser med valg, flere terreng, flere bygg og monumenter, og en ny tidsalder etter Romalder.
6. **Tempo i starten (justert i v0.21).** Eierens lagring: Steinalder 12 min, Bronsealder 18 min, altså ca. 20 % raskere enn boten, og det føltes litt for fort. Boten bruker nå ca. 22, 35, 53, 97 og 194 min på de fem første. Første bygg må alltid ha råd fra start (13 bær).

Tester og målinger står i [tools/CONTEXT.md](../tools/CONTEXT.md).

## Den gamle designbibelen (v0.9–v0.11)
Eieren har sendt den som en pekepinn, ikke en fasit. Nyttig derfra: Steinalder var tenkt til 20–30 min (v0.15 gir ca. 15), terrengene har rytme (rolig, aktiv, optimerende, risiko), hver tidsalder har egen valuta, 1–3 nye ressurser, verksted, monument i fem trinn og gjennombrudd. Tonen er rolig og litt mystisk.
