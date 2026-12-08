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
- Minnet er oppdatert: vurderinger mot sensorveiledningen skal bygge på selve PDF-en.

### Åpne punkter
- I rapporten: forklar at commits samlet seg i uke 46–49 (den automatiske kjøringen), og nevn linter som noe som ville vært gjort annerledes (#377).
