---
title: 'Sak #396: ustabile Playwright-tester'
type: 'bugfix'
created: '2026-12-04'
status: 'in-review'
route: 'oneshot'
review_loop_iteration: 0
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Noen nettlesertester feiler av og til når hele suiten kjøres (#396).

**Approach (fra issuet):** Finn årsakene og rett dem. Ikke skjul feil med automatiske nye forsøk.

</frozen-after-approval>

## Årsaker og rettelser

1. **Fast dato.** `emner.spec.ts` hadde eksamen 04.12.2026. Den dagen står det «Eksamen i dag», og testen feilet hver gang. Testen bruker nå en fast dag, som testene av semesterlinja.
2. **Fast port.** `logg-inn.spec.ts` ventet alltid port 3000. Den bruker nå adressen testene kjøres mot.
3. **Piltaster.** Radioknappene velger bare når piltasten fortsatt er nede når fokus flytter seg. To tester slapp tasten for tidlig. Hjelperen som alt fantes i `quiz.spec.ts`, ligger nå i `e2e/tastatur.ts` og brukes av alle tre.
4. **Lukkede forbindelser.** Frontenden lukket stille forbindelser etter rundt 6 sekunder, og en forespørsel på samme tid feilet med ECONNRESET. `KEEP_ALIVE_TIMEOUT` er nå 65 sekunder, som i backenden (#222). Dette er en endring i appen, i `frontend/Dockerfile`.
5. **For lite minne.** Maskinen har 8 GB minne og brukte over 10 GB vekselfil. Målt under testene ble opptil 180 MB lest inn fra disken mellom to målinger. Da kan flere tester stoppe samtidig. Minnemangel er den mest sannsynlige årsaken, men er ikke bevist. To tester kjører nå samtidig i stedet for fire.

## Testet

| Kjøring 04.12.2026 | Resultat |
|---|---|
| Hele suiten, 2 samtidige, før rettelsene av 1, 3 og 4 | 215 av 217, to ganger. Røde: `emner.spec.ts:137` begge ganger, `erstatt.spec.ts:91` og `fritekst.spec.ts:86` én gang hver |
| Seks mistenkte tester × 12, 4 samtidige | 80 av 84. Alle fire feilene kom samtidig |
| Det samme, med måling av svartid og vekselfil | 83 av 84. Feilen var ECONNRESET |
| Hele suiten etter rettelsene, 2 samtidige, med `KEEP_ALIVE_TIMEOUT` satt på containeren | 217 av 217 |
| Hele suiten på et nytt bygg av `frontend/Dockerfile`, 2 samtidige | 217 av 217 |

## Uavhengig KI-gjennomgang

Ingen alvorlige funn. Rettet etterpå:

- En enhetstest i `lecture-page.test.tsx` ville feilet fra 1. august 2027. Den bruker nå en fast dag.
- En kommentar påsto at fire samtidige tester ikke var raskere. Det var ikke målt, og påstanden er fjernet.
- En ufullstendig forklaring i README om andre porter er fjernet.

## Ikke avklart

- Med to tester samtidig får en maskin med bare to kjerner flere enn Playwrights eget valg (én). Det er ikke prøvd.
- Full kjøring med nettleserens dato flyttet fram i tid er ikke gjort. Testene er lest gjennom: de andre kontrollene av «Eksamen …» bruker enten den fulle datoen eller regner ut datoen fra dagen de kjøres.

## Oppfølging: filvelgeren

`erstatt.spec.ts:91` og `vilkar.spec.ts:68` ventet av og til forgjeves på filvelgeren. Appen åpnet filfeltet riktig også da. Playwright rakk ikke å begynne å lytte før tasten ble trykket. Hjelperen `e2e/filvelger.ts` venter nå på nettleseren først.

| Måling 04.12.2026 | Feilet |
|---|---|
| Uten ventingen | 15 av 240 |
| Med ventingen | 0 av 240 |
