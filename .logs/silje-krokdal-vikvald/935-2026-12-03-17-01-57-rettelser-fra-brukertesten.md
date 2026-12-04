# Rettelser fra brukertesten

## 2026-12-03 kl. 17:01 — Silje Krokdal Vikvald

### Oppgave
Rette funnene fra brukertestene 27.11 og 02.12 og få Siljes egne notater inn i eksempelemnet. Silje prøver hver rettelse selv før den flettes.

### Plan
- Én branch og pull request per rettelse, etter [tidsplanen](../../docs/tidsplan.md).
- En egen KI-agent går gjennom rettelsene før fletting, bortsett fra den lille i #381.
- Silje prøver i en egen kopi av appen i demomodus på port 3100 og godkjenner alle nye tekster.

### Resultat
- **#381** (PR #389): flashcard-økten sier fra når det siste kortet kommer igjen.
- **#370** (PR #390): semesterlinja har bare merkelappen «I dag» og viser hvor lenge det er til eksamen.
- **#13, delvis** (PR #392): Siljes notat om markedsmiksen erstatter plassholderen. Kilden er LibreTexts, kapittel 1.1. README og LISENS er oppdatert.
- **#372** (PR #393 og #394): «FORKLAR BEGREPET» på begrepskort, «Begrep» i «Rediger» og bedre formuleringer i demoinnholdet.
- **#369** (PR #395): meldingene i demomodus sier hva demomodellen gjorde.
- **#383** (PR #397): merket sier «Siden kan ha formel, figur eller tabell – sjekk mot kilden», og står under spørsmålet i feillistene.
- Nye issues: #391 (la demomodellen forstå flere setninger, lav prioritet) og #396 (ustabile Playwright-tester).
- KI-sporet er oppdatert for alle rettelsene.
- Testene på GitHub var grønne på alle pull requestene. Siste fulle Playwright-kjøring, med koden fra #383: 216 grønne, 1 rød. Den røde (`logg-inn.spec.ts`) forventer port 3000. Tidligere kjøringer samme dag hadde også andre røde tester, som var grønne da de ble kjørt på nytt. Årsaken er ikke funnet (#396).
- Prøvekopien på port 3100 er stoppet, men ikke slettet. Siljes egen app på port 3000 og dataene i den er ikke rørt.

### Åpne punkter
- Skriv notatene om AIDA (minst fem korte sider, ett steg per side) og segmentering (én side), før kodestopp 07.12 (#13).
- Rett resten av funnene: #373, #382, #385, #386 og #387.
- Finn årsaken til de ustabile Playwright-testene, og la `logg-inn.spec.ts` bruke riktig adresse (#396).
- Utvid demomodellen bare hvis det blir tid før kodestopp (#391).
- Bygg Siljes egen app på port 3000 på nytt, så den får rettelsene. Avtal tidspunkt med Silje.

## 2026-12-04 kl. 12:17 — Silje Krokdal Vikvald

### Oppgave
Rette #382 og finne årsaken til de ustabile testene (#396) mens Silje skriver notatet om AIDA. Deretter gjøre klart så mye som mulig til Silje kan prøve.

### Plan
- Én branch per endring. Det som trenger Siljes godkjenning, ligger bare lokalt til teksten er godkjent.
- En egen KI-agent går gjennom rettelsene før fletting.

### Resultat
- **#382** (PR #399, flettet): svar med ødelagte tegn fra språkmodellen avvises, og modellen spørres én gang til.
- **#396** (PR #400, ikke flettet): fast dato og port i testene, for rask piltast, forbindelser som ble lukket for tidlig, og for mange tester samtidig. Hele Playwright-suiten er 217 av 217 på et nytt bygg. Testene på GitHub er grønne. Målingene står i `_bmad-output/implementation-artifacts/spec-gh-396-ustabile-tester.md`.
- **#13, utkast** (lokal branch `innhold/13-aida`): Siljes notat om AIDA er delt på seks sider og tilpasset demomodellen. Kilden mangler, så én test er rød med vilje.
- **#373, utkast** (lokal branch `endring/373-personvern`): personverndel og tydeligere vilkår. Dialogen åpner nå øverst, med fokus på tittelen, fordi den lange teksten ellers ble hoppet over. Enhetstestene er grønne. Playwright med begge utkastene og #396 i appen: 215 av 217. De to røde rettes av testendringene i #396, som ikke er på utkastbranchen.
- Prøvekopien på port 3100 har #396, AIDA-utkastet og personvernutkastet. Siljes egen app på port 3000 er ikke rørt.

### Åpne punkter
- Godkjenn og flett #396 (PR #400).
- Oppgi kapittel og lisens for AIDA-notatet og godkjenn teksten. Oppdater så README og LISENS (#13).
- Skriv notatet om segmentering, én side (#13).
- Godkjenn personvernteksten. Oppdater så epics, PRD og UX, og før beslutningen om rettslig grunnlag (#373).
- Før #382 og #396 i KI-sporet etter at Silje har godkjent radene.
- `erstatt.spec.ts:91` ventet én gang forgjeves på filvelgeren. Årsaken er ikke funnet.
