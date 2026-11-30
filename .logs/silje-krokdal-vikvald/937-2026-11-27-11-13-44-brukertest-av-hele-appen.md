# Brukertest av hele appen

## 2026-11-27 kl. 11:13 — Silje Krokdal Vikvald

### Oppgave
Finne ut hva som gjenstår etter at alle 9 epicene er ferdige (bmad-help), og så prøve hele appen selv. Funnene skal bli GitHub-issues og rettes samlet senere.

### Plan
- bmad-help: sjekket sprint-status (alle 41 stories er `done`) og åpne issues. Anbefalte først Siljes egne kontroller (stikkprøven #299, formlene #300, modellvalget #4) og rapporten, deretter en retrospektiv.
- Startet appen i Docker og testet med testbrukeren. Funnene ble ført som issues med etiketten `funn-fra-silje`, ett per tema.
- Satte opp Gemini lokalt, så ekte innhold kan prøves.

### Resultat
- **Lokal database tømt** (`docker compose down -v`, avtalt med Silje). Den hadde 11 262 kontoer fra testkjøringer og ingen testbruker. Seed laget testbrukeren og eksempelemnet på nytt.
- **Issues opprettet ut fra Siljes funn:**
  - #369: demomodus viser «Notatene ga ikke grunnlag …» når demomodellen allerede har laget alt den kan (jobbene endte med `created = 0`). Sammendraget feiler på notater med én side (`TOO_FEW_SUMMARY_POINTS`).
  - #370: semesterlinja. «Du er her» og «I dag» ser like ut, eksamen mangler dato under firkanten, linja slutter ved månedsslutt, forklaringen har en annen farge og en annen firkant enn linja, og fremdriftslinja på emnekortet skal ha emnets farge.
  - #371: semesterlinja viser ikke hele semesteret (bare NOV–DES med eksempeldataene).
  - #372: begrepskort viser bare et ord. Demoinnholdet har stor forbokstav midt i setninger («Hva er Et segment?») og rare forsider på modellkortene.
  - #373: vilkårene mangler en personvernerklæring etter GDPR art. 13. Utkastet til tekst og Siljes avklaringer (kontaktadresse, tittelen «Vilkår og personvern», «kontakt oss» for utlevering av data) står i issuet.
- **Gemini er satt opp lokalt:** `.env` med `LLM_PROVIDER=vertex` og `gemini-3.5-flash`, og `docker-compose.override.yml` som monterer gcloud-innloggingen. Begge filene er git-ignorert. Sjekket først at innloggingen, Vertex AI og `disableCache: true` var på plass. Test: sammendraget for «Markedsmiksen» ga 7 punkter på omtrent 5 sekunder.
- **Sammendraget for AIDA** (meldt som «fungerer ikke»): siden virket, men seed-sammendraget fra demomodellen var dårlig. Det hadde plassholderlinja som første punkt, en overskrift slått sammen med en setning, filnavnet som tema, og «Handling» manglet. Ført i #372. «Lag nytt sammendrag» med Gemini ga 5 gode punkter, og Silje bekreftet at det var bedre.
- Ingen kode er endret.

### Åpne punkter
- Rette funnene #369–#373 samlet på en egen branch med PR, og føre dem i `docs/ki-prosess/korrigeringer.md`. Beslutningen om rettslig grunnlag for personvern skal i `beslutninger.md`.
- Teste resten av appen: en hel flashcard-økt og en hel quiz, modellkort, fritekst, opplasting av egne notater med Gemini, rette og slette, konto og mobil.
- Appen bruker Gemini lokalt nå. Sett `LLM_PROVIDER=mock` i `.env` før rettelsene i #369 og #372 sjekkes, siden de bare gjelder demomodus.
