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
- KI-sporet er oppdatert for alt unntatt #383.
- Testene på GitHub var grønne på alle pull requestene. Siste fulle Playwright-kjøring, med koden fra #383: 216 grønne, 1 rød. Den røde (`logg-inn.spec.ts`) forventer port 3000. Tidligere kjøringer samme dag hadde også andre røde tester, som var grønne da de ble kjørt på nytt. Årsaken er ikke funnet (#396).
- Prøvekopien på port 3100 er stoppet, men ikke slettet. Siljes egen app på port 3000 og dataene i den er ikke rørt.

### Åpne punkter
- Skriv notatene om AIDA (minst fem korte sider, ett steg per side) og segmentering (én side), før kodestopp 07.12 (#13).
- Rett resten av funnene: #373, #382, #385, #386 og #387.
- Finn årsaken til de ustabile Playwright-testene, og la `logg-inn.spec.ts` bruke riktig adresse (#396).
- Før #383 i KI-sporet. Silje må godkjenne teksten.
- Utvid demomodellen bare hvis det blir tid før kodestopp (#391).
- Bygg Siljes egen app på port 3000 på nytt, så den får rettelsene. Avtal tidspunkt med Silje.
