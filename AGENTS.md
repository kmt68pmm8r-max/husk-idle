# Husk – start her

Et rolig idle-spill på norsk, laget for iPhone. Hele spillet er `index.html`, og det som ligger på `main`, er live.

**Les [docs/status.md](docs/status.md) først.** Der står hvor vi er, hva som venter på svar, og neste steg.

## Hvor ting ligger

| Sted | Hva |
|---|---|
| `index.html` | spillet: stil, innhold, motor og skjerm. Nesten 500 kB, så søk i den, ikke les alt |
| [docs/kart.md](docs/kart.md) | hvor i `index.html` hver del er, og hva som ryker når du endrer den |
| [docs/design.md](docs/design.md) | hva eieren vil, hva som er valgt, og hva som er prøvd |
| [tools/CONTEXT.md](tools/CONTEXT.md) | tester og målinger, og når de brukes |
| [README.md](README.md) | slik lages en ny versjon |
| `sw.js`, `manifest.webmanifest`, `version.json`, `icons/` | det som gjør spillet til en app |
| `husk_v0.14.html` | gammel utgave. Bare `tools/tune.js` trenger den. Ikke rett i den |

## Gå til

| Du skal | Les | Ferdig når |
|---|---|---|
| rette en feil | kartet | en test var rød før og er grønn nå, og resten er grønne |
| endre priser, nivåer eller fart | kartet og `tools/CONTEXT.md` | tempoet er målt før og etter |
| lage nytt innhold | `docs/design.md` og kartet | testene er grønne |
| publisere | `README.md` | eieren har sagt ja, og utleggingen er bekreftet |
| fortsette der forrige økt slapp | `docs/status.md` | statusfilen er oppdatert |

## Faste regler
- Oppdater `docs/status.md` før økten slutter og ved hver publisering.
- Gamle lagringer skal alltid virke.
- Push til `main` bare når eieren har sagt ja.
- Repoet er åpent for alle. Legg aldri inn navn, e-post eller lagringen til eieren.
