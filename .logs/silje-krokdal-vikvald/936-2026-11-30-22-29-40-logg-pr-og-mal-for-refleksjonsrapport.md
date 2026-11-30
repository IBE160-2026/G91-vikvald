# Logg-PR og mal for refleksjonsrapport

## 2026-11-30 kl. 22:29 — Silje Krokdal Vikvald

### Oppgave
Silje spurte om noe måtte gjøres nå. Brukertestloggen lå bare lokalt, så den ble pushet og flettet. Deretter ble malen for refleksjonsrapporten lagt inn i repoet. Silje ba også om en karaktervurdering etter sensorveiledningen og en sammenligning av det som er bygd med product brief.

### Plan
- Sjekke branch, åpne punkter og diskplass.
- Pushe `logg/brukertest-silje-2026-11-27`, lage PR og flette.
- Kopiere `reflection-report-template.md` fra skrivebordet uendret til `docs/refleksjonsrapport.md` på egen branch, med PR.
- Føre de åpne punktene som GitHub Issues og KI-feilen med flettingen i `korrigeringer.md` (teksten godkjent av Silje først).
- Vurdere repoet mot de sju kriteriene i sensorveiledningen for del 1, og briefen mot epics og PRD-ens «Endringer fra briefen».

### Resultat
- PR #374 (logg fra brukertesten 27.11) flettet til `main` (4c131a0). Auto-merge ble slått på i tro om at GitHub ventet på testene, men repoet krever ikke grønne tester, så PR-en ble flettet mens testene kjørte. Den inneholdt bare loggfiler, og testkjøringen endte grønt etterpå. Ført i `docs/ki-prosess/korrigeringer.md` (097d519).
- Malen lagt inn uendret som `docs/refleksjonsrapport.md` (d26b222). PR #375 flettet etter grønne tester (f03a2a5).
- Åpne punkter ført som issue #376 (grønne tester før fletting) og #377 (fylle ut refleksjonsrapporten).
- Karaktervurdering av del 1 (anslag, ikke ført i repoet): Prosess A, Funksjonalitet B, Testing A, Design B, Kode B, README B, Ryddighet B, som gir 4,45 = B, rett under grensen til A (4,5). Forbehold: KI-en har bygd mye selv, appen er ikke installert på en ren maskin, og koden er bare stikkprøvd. Det som kan løfte til A: rette #369–#373, teste README fra ren maskin, sortere de 212 åpne kanttilfelle-issuene, og forklare styringen av den automatiske kjøringen i refleksjonsrapporten.
- Sammenligning med briefen: må ha 1–5, bør ha 6–8 og første utvidelse er bygd. Avvikene (modellkort, begrepskort, ett detaljnivå i sammendraget, selvvurdering i fritekst, bare PDF, ingen publisering) er begrunnet i PRD-en. Kontrollene briefen lover, er ikke gjort ennå.
- Appen stoppet med `docker compose down` (volumene beholdt). Silje tar resten av brukertesten 01.12.
- `frontend/e2e-skjermbilder/` (midlertidig skript fra story 4.1) er urørt og fortsatt utracket.

### Åpne punkter
- Vurder å kreve grønne tester før fletting (branch protection på `main`, #376).
- Fyll ut refleksjonsrapporten (`docs/refleksjonsrapport.md`, #377), med student-ID/e-post holdt utenfor repoet.
- Gjør kontrollene briefen lover: simulert repetisjon på markedsføring med egenrefleksjon, en liten formeltest på økonomifag, og README testet fra en ren klone (#378; stikkprøven og modellvalget er alt ført som #299 og #4).
- Sorter de åpne kanttilfelle-issuene: lukk dem som ikke trengs, med begrunnelse (#379).
