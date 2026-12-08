# README etter sensorveiledningen

## 2026-12-08 kl. 16:37 — Silje Krokdal Vikvald

### Oppgave
Silje spurte om KI hadde lest sensorveiledningen eller bare oppsummeringen. KI hadde bare brukt oppsummeringen i `research-temaer.md`, del F, fra 28.10. Silje la PDF-en på skrivebordet. KI leste hele veiledningen for del 1 og sjekket prosjektet mot den.

### Plan
- Lese alle sju kriteriene, nivåbeskrivelsene og varseltegnene.
- Sjekke repoet: rotmappen, `.env` i historikken, README, linter og fordelingen av commits.
- Branch `docs/readme-sensorveiledning`, med branchen til #442 og #443 flettet inn, fordi alle tre endrer `korrigeringer.md` og tallene i rapportgrunnlaget.

### Resultat
- **Kodekriteriet:** veiledningen sier at studentene ikke skal ha skrevet koden selv. KIs anslag av kodekvalitet til B fordi KI skrev koden, var feil. Ført i `korrigeringer.md`.
- **README:**
  - mangler fant KI ved å lese veiledningen: skjermbilde, mappestruktur, målgruppe og lenke til product brief
  - lagt inn (`9acc5ea`)
  - skjermbildet er tatt av Silje med testbrukeren og skalert til 1600 px (`4e79c41`)
- **Linter:** ingen er satt opp. Veiledningen sier «gjerne». Ikke lagt til etter kodestoppen, men foreslått nevnt i rapporten.
- **Commit-historikken:** 506 av 1124 commits kom i uke 47. Det bør forklares i rapporten.
- **Varseltegnene:** ingen treffer. Det er ingen `.env` eller nøkler i historikken, og ingen byggefiler i repoet.
- **Proposal:** Silje bekreftet at proposal er product brief.
- **Tall i rapportgrunnlaget:** 90 prompts og 26 av 235 korrigeringer funnet av Silje.
- **Testene:** `test_testplan.py` og `settings.test.ts` er grønne.
- **Kodegjennomgang:** ingen PR-er har kommentarer, så sporene av gjennomgangen var vanskelige å finne. `docs/testplan.md` har fått avsnittet «Kodegjennomgang» med lenker. Det viser 1289 funn fra KI-gjennomgåerne, 382 rettet, gjennomgangen av epic 1 før kjøringen fortsatte, epic 2–9 gjennomgått samlet etterpå (rettet av Silje i utkastet) og 15 issues med `funn-fra-silje`. README lenker dit.
- **Prosjekt-ID-en** til Google Cloud ligger i historikken fra testskriptet 05.11 (#10). Den er ikke en hemmelighet og blir liggende, siden omskriving av historikken krever tvungen push.
- **Andre gjennomgang** av sensorveiledningen: README sier nå at appen er testet på macOS, ikke på Windows eller Linux. Tre prompts i `prompts.md` fikk henvisning til commit eller issue (Wikipedia-prompten er fra 02.12, ikke fra i dag, som KI først sa). Én ubrukt variabel i en testfil (`lecture-page.test.tsx`) er latt være på grunn av kodestoppen.
- **Tredje gjennomgang**, med hele PDF-en lest på nytt side for side: README lenker nå til «Endringer fra briefen» i PRD-en (kriterium 2), og forklarer at fem backendtester feiler når `.env` for Gemini ligger i rota (varseltegnet «Testene feiler»). Selve testene er ikke endret på grunn av kodestoppen.
- **Fordelingen av commits:** Silje forklarte hullet i september–oktober. Briefen ble laget til faglærerens frist, og deretter var det teori i undervisningen til PRD-en. Ført under 2.4 i `docs/rapport-grunnlag.md`.
- **Vurdering mot hele sensorveiledningen:** KIs anslag er B nær A på kriterium 1, A på 2, 3, 6 og 7, A–B på 4 og B på 5, til sammen rundt 4,4–4,6. KI har laget mye av det som vurderes, så anslaget er ikke nøytralt. 25 punkter som må forklares i rapporten, er ført i `docs/rapport-grunnlag.md`. Silje la til at faglæreren brukte `/goal` til å bygge eksempelprosjektet.
- **Korrigering:** rapportgrunnlaget sa at Silje gikk gjennom epicene under kjøringen. Rettet (`cb027ac`) og ført i `korrigeringer.md`.
- Minnet er oppdatert: vurderinger mot sensorveiledningen skal bygge på selve PDF-en.

### Åpne punkter
- I rapporten: forklar at commits samlet seg i uke 46–49 (den automatiske kjøringen), og at epic 2–9 ble bygd uten at kjøringen ventet på Siljes gjennomgang. Nevn linter som noe som ville vært gjort annerledes (#377).
