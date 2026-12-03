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

## 2026-12-02 kl. 17:37 — Silje Krokdal Vikvald

### Oppgave
Fullføre brukertesten fra 27.11, denne gangen med ekte innhold fra Gemini. Funnene skulle bli GitHub-issues som Silje godkjente ett for ett.

### Plan
- Starte appen med de samme dataene og `gemini-3.5-flash`, og la Silje gå gjennom funksjonene.
- KI sjekket kode og lokal database for å finne årsaken til hvert funn. Silje vurderte innholdet.

### Resultat
- **Testet av Silje uten feil:** quiz, redigere og slette flashcards (også avbryte), modellkort med endring av huskeregel, kontosiden (tallene stemte, og alt var der etter avbrutt sletting) og smalt vindu.
- **Nye issues:**
  - #381: «Kunne ikke» på det siste kortet ser ut som det ikke virker. Koden følger FR-25, men sier ikke fra.
  - #382: fritekst ble lagret med kontrolltegn i stedet for æ, ø og å i én jobb (fire spørsmål). Ny generering ga fem uten feil.
  - #383: «Inneholder formel» vises på sider uten formler. Bekreftet på side med figur og side med tabell.
  - #384: forbedring av fritekst («Jeg vet ikke» og en påminnelse ved korte svar). Lav prioritet.
  - #385: det riktige quizsvaret er lengst i 8 av 14 spørsmål (57 %, målet i SK-15 er høyst 35 %).
  - #386: Gemini bruker både «kondisjonering» og «betinging» når notatene er på engelsk.
- **Kommentarer:** #372 (etiketten «FORKLAR BEGREPET» på begrepskort) og #373 (tydeligere vilkår om materiale fra andre).
- **Gemini på 14 sider** fra kapittel 3 i *Principles of Marketing* (LibreTexts, CC BY-NC-SA 3.0): 30 flashcards på 22,0 s og 14 quizspørsmål på 23,7 s. Silje sjekket de fem første kortene mot kilden, og alle var riktige. Side 13 og 14 er mest kilder. Side 12 har fagtekst, men ga verken kort eller quizspørsmål.
- **OpenStax kan ikke brukes med Gemini uten tillatelse.** Nettsidene til *Principles of Marketing* og *Principles of Economics 3e* sier at bøkene ikke kan legges inn i språkmodeller uten skriftlig tillatelse. KI hadde først sagt at det var greit. Sider fra begge bøkene ble sendt til Gemini i testen 05.11. LibreTexts-boka ble valgt i stedet. Silje søkte i den etter KI-forbud uten treff.
- **Avtalt:** Edge (#297) droppes, og Safari (#298) tas senere.
- Beslutningene, KI-korrigeringene og Edge-raden i testplanen er ført etter at Silje godkjente tekstene.
- Ingen kode er endret.
- Tidsplanen fram til levering 13.12 ligger i `docs/tidsplan.md`. Den er veiledende. Stikkprøven (#299) er redusert til 25 kort og 10 quizspørsmål, med mulighet for å utvide.
- Plassholdernotatene i demomodus (#13) er skrevet av KI. Det er ikke dokumentert at OpenStax-boka de krediterer, ble brukt.

### Åpne punkter
- Rett funnene #381–#383, #385 og #386 sammen med #369–#373. Det sensor ser i demomodus, tas først. #384 bare hvis det blir tid.
- Finn ny kilde eller tillatelse for stikkprøven (#299) og formeltesten (#300), og rett omtalen av OpenStax i dokumentene. `docs/kvalitet/README.md` oppgir også feil lisens (CC BY 4.0). Ført som #387.
- Gjør de manuelle kontrollene som gjenstår: bare tastatur (#295), 200 % zoom (#296), Safari (#298) og README fra ren kopi (#290).
- Se etter om side 12 dekkes når SK-17 måles.
- Skriv eksempelnotatene på nytt med egne ord og riktige kilder før #372 rettes (#13).
