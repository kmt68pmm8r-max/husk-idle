# Kart over index.html – hva henger sammen

Søk etter navnene. Linjenumre står ikke her, for de flytter seg. Fortell hvorfor noe er valgt i [design.md](design.md), ikke her.

## Slik er filen bygget
Delene `1. INNHOLD`, `2. MOTOR`, `3. UI` og `4. OPPSTART` er grunnspillet. Etter dem kommer blokker merket med versjon (`/* ===== v0.15: … */`). De **pakker inn** funksjoner fra før, for eksempel `const u0=window.update; window.update=function(){…}`. Den siste blokken bestemmer. Søk derfor etter alle treff på et navn før du endrer det.

| Navn | Hva det er |
|---|---|
| `Engine.s` | alt som lagres |
| `Content` | tidsaldre, bygg, ressurser, tekster og versjoner |
| `els` | elementene på skjermen |
| `build()` / `update()` | lager kortene på nytt / fyller dem fem ganger i sekundet |

## Endrer du dette, så se her også

| Endrer du | Henger sammen med | Test |
|---|---|---|
| lagring, nye felt i `s` | `migrate`, `restore()`. `restore()` kjører før de sene blokkene finnes, så noe derfra kan ikke brukes der | `ui`, `app`, `niva` |
| `MILESTONES`, `AMPMS`, `LVMS` | `overgang()` må få de gamle tabellene, `Content.byt` et nytt tall, og `s.lvv` øker | `niva`, `tools/hopp.js` |
| priser | `C.tempo`, `Content.byt`. Romalder påvirker Stillhetens tid | `niva`, `tools/tempo.js` |
| farten, priser, antall bygg | oppdragene (`Q` i v0.12-blokken). Øk `QV`, så nullstilles rekordene og uferdige oppdrag trekkes på nytt | `oppdrag` |
| `rates()`, `buildingMult()`, `ampMult()` | `sigOf` må se alt som endrer farten, ellers vises gamle tall. `_amp` gjelder bare mens `rates()` kjører | `niva`, `stille` |
| byggkortet | høyden ligger i CSS, fordi kort utenfor skjermen fylles sent (`__skipCard`). `.dyr` har mer enn to varer i prisen, `.rolle` har ingen nivåer | `ro`, `niva`, `varde` |
| hvilken tidsalder som vises | `velgAlder(a)` er eneste vei inn. Den setter `s.va` og fyller kortene. Skjulte kort oppdateres ikke. `hoppKlar` styrer prikkene | `ro`, `ui` |
| ressurslinjen ved rulling | `#mini`, `--mh` og panelet `#resp`. De leser tallene fra `els.res`. Rutene i `#res` ruller bort | `ro`, `ui` |
| himmelen, tekstfarger | `renderBg` demper himmelen til teksten har kontrast 4,5 | `ro` |
| meldinger, hint, bunnlinje | `#over` ligger oppå innholdet. `#dock` har fast høyde | `ro`, `ui` |
| rulling | bare `#page` ruller, aldri `window`. Bruk aldri `scrollIntoView`, den skyver hele siden på iPhone. Bruk aldri `100vh` til høyden på siden, da havner bunnmenyen utenfor | `ui`, `ro` |
| Arv | `nodeVisible`, `Content.arvAt`, `Engine.arvEver()` | `arv` |
| bygg med egen rolle, Varden | `Content.roles`, `s.varde` | `varde` |
| terreng | `Content.terrains`, `Engine.evEff`, tekster for hvert terreng. Terrengets egne oppdrag legges inn med `TQ`, og `trekk()` gir alltid ett av dem | `terreng`, `oppdrag` |
| Stillhetens tid | `Content.stars`, `s.slukk`, `tech_still` | `stille` |
| fortellingen | `Content.bear`, `Content.leaves`, `s.kap`, `s.val` | `story`, `late` |
| versjon | `Content.versions[0].v` og `version.json` må være like | `app` |

## Det som peker hit utenfra
- GitHub Pages legger ut `main` slik den er. Flyttes `index.html`, `sw.js` eller `manifest.webmanifest`, slutter appen på hjemskjermen å virke.
- Lagringen på telefonen heter `husk_v15`, og kopiene `husk_bak_*`. Endres navnene, er spillet tomt for den som spiller.
