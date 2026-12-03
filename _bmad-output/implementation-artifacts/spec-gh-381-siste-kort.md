---
title: 'Funn #381: si fra når det siste kortet kommer igjen'
type: 'bugfix'
created: '2026-12-03'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Når ett kort er igjen i flashcard-økten og studenten svarer «Kunne ikke», kommer det samme kortet igjen med en gang. Telleren og fremdriftslinja står stille, så det ser ut som appen henger (#381, funnet av Silje i brukertesten 02.12.2026).

**Approach:** Vis «Dette er det siste kortet. Det kommer igjen til du svarer «Kunne», eller du kan avslutte økten.» ved kortet når panelet viser «Repeterer: 1 kort igjen». Teksten er godkjent av Silje. FR-25 og køen endres ikke.

</frozen-after-approval>

## Implementation Notes

- Beskjeden står over kortet i `flashcard-session-page.tsx` og bruker `NoteSurface` med info-ikon, som «færre enn valgt» på forelesningssiden.
- Den følger `repeatingLeft(state) === 1`, altså nøyaktig når panelet viser «Repeterer: 1 kort igjen». Den vises derfor ikke på det siste kortet i første runde, før det er markert.
- Området rundt er en fast `aria-live="polite"`, ikke `role="status"`, fordi siden alt har ett statusfelt for «Økten er ferdig».
- Ny test i `flashcard-session-page.test.tsx`. Den feilet før endringen. Vitest: 1087 grønne. `tsc`: rent.
- Playwright mot en egen kopi i demomodus: 27 grønne i de fire filene for flashcard-økten, med axe på siden med beskjeden. Sett på i 1280 og 400 px. Hele Playwright-suiten er ikke kjørt.
- Silje prøvde rettelsen 03.12.2026, og den virker. Hun valgte at denne lille endringen ikke trenger en uavhengig KI-gjennomgang.
