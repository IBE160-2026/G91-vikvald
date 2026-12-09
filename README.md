# G91 — AIene

Gruppeprosjekt i **IBE160 Programmering med KI** ved Høgskolen i Molde, høsten 2026 (15 studiepoeng).

Repoet inneholder gruppens applikasjon, **Studiekamerat**, og dokumentasjon av utvikling, testing og kvalitetssikring med KI.

## Medlemmer

- Silje Krokdal Vikvald

## Studiekamerat

Studiekamerat lager øvingsstoff fra dine egne forelesningsnotater, med kilde på alt.

Appen er laget for studenter i emner med mye stoff å lære. Etter hver forelesning laster studenten opp notatene sine og øver med flashcards og quiz, slik at repetisjonen skjer gjennom hele semesteret og ikke bare rett før eksamen. Bakgrunnen står i [product brief](_bmad-output/planning-artifacts/briefs/brief-G91-vikvald-2026-09-24/brief.md) og [PRD](_bmad-output/planning-artifacts/prds/prd-G91-vikvald-2026-11-09/prd.md). Hva som er endret fra briefen, og hvorfor, står i PRD-en under [«Endringer fra briefen»](_bmad-output/planning-artifacts/prds/prd-G91-vikvald-2026-11-09/prd.md#endringer-fra-briefen).

![Forsiden med emnene, semesterlinja og «Neste å øve på»](docs/skjermbilder/readme/forside.png)

Appen består av tre deler som kjører i Docker:

| Tjeneste | Hva den gjør |
| --- | --- |
| `frontend` | Next.js. Viser sidene på <http://localhost:3000> og sender alle kall til `/api/*` videre til backenden. |
| `backend` | FastAPI. Eier all logikk og alle data. Kan bare nås gjennom frontenden. Opplastede PDF-er ligger i Docker-volumet `uploads` (montert på `/app/data/uploads`), så de blir liggende når backenden startes på nytt. |
| `db` | Postgres 16. Dataene ligger i Docker-volumet `pgdata`. |

Bare port 3000 er åpen ut av Docker.

### Programmer du trenger

| Program | Versjon | Trengs til |
| --- | --- | --- |
| Git | Hvilken som helst nyere versjon | Å hente koden |
| Docker med Docker Compose | Docker Desktop 4 eller nyere (Compose v2) | Å starte appen |
| Node.js | 22 (se `.nvmrc`) | Frontend-testene og utviklingsmodus |
| Python | 3.12 | Backend-testene og utviklingsmodus |
| [uv](https://docs.astral.sh/uv/) | 0.12 eller nyere | Installerer Python-pakkene fra `backend/uv.lock` |

Appen er testet på macOS (Apple silicon) med Docker Desktop. Den er ikke testet på Windows eller Linux, men skal virke der med Docker Desktop.

## Hent koden

Hent en kopi av repoet og gå inn i mappa:

```bash
git clone https://github.com/IBE160-2026/G91-vikvald.git
cd G91-vikvald
```

Har du allerede en kopi, henter du de siste endringene med `git pull`.

## Start appen

Du trenger verken nøkler, kontoer eller `.env`-fil. Uten `.env` starter appen i demomodus, der en innebygd demomodell lager innholdet uten nett (se «Bruk Gemini (Vertex AI)» for ekte språkmodell). Kjør fra rota i repoet:

```bash
docker compose up
```

Første oppstart tar noen minutter, fordi Docker bygger appen. Har du hentet nye endringer i koden, bygger du appen på nytt:

```bash
docker compose up --build
```

Åpne så <http://localhost:3000>. Helsesjekken ligger på <http://localhost:3000/api/health> og svarer `{"status": "ok"}` når databasen kan nås.

En adresse som ikke finnes, for eksempel <http://localhost:3000/finnes-ikke>, viser «Fant ikke siden» med lenken «Gå til forsiden».

Backenden kjører databaseendringene (`alembic upgrade head`) før den starter. Stopp appen med `Ctrl+C`. Kjører den i bakgrunnen (startet med `-d`), stopper du den slik:

```bash
docker compose down
```

### Testbruker og eksempelemne

Første gang appen starter med tom database, lager backenden en ferdig testbruker. Logg inn på <http://localhost:3000/logg-inn> med:

- E-post: `test@studiekamerat.no`
- Passord: `studiekamerat`

Testbrukeren har godtatt vilkårene og har emnet «Markedsføring» med eksamen tre uker etter den dagen databasen ble fylt. Emnet har tre forelesninger fra de siste ukene (Markedsmiksen, Segmentering, AIDA-modellen), med ett kort PDF-notat hver, ferdige flashcards og quiz, et sammendrag av «AIDA-modellen» når `FEATURE_SUMMARY` er på, og to lagrede økter på den første forelesningen. Oversikten viser derfor både øvde og ikke øvde forelesninger, og du kan øve med en gang.

Innholdet er laget av demomodellen. Demoinnholdet er enkelt og mekanisk: det viser at funksjonene virker, ikke hvor godt en ekte språkmodell er.

Demomodellen er ikke en språkmodell. Den leter etter setninger av typen «X er …» og lager flashcards, quiz og fritekstspørsmål av dem. Punktlister med minst tre punkter blir modellkort. Vil du prøve med egne notater i demomodus, bør de ha minst fire slike setninger, hver med punktum til slutt. Med Gemini gjelder ikke dette.

Godt å vite:

- **Bare på tom database.** Testbrukeren lages bare når `APP_ENV=local` og databasen ikke har noen kontoer. Har du startet appen før og laget kontoer, lages hun ikke. Vil du begynne på nytt, sletter denne kommandoen databasen og de opplastede filene (alt forsvinner), og neste `docker compose up` lager testbrukeren:

  ```bash
  docker compose down -v
  ```

  En ny oppstart lager aldri en ekstra testbruker. Feiler fyllingen, slettes testbrukeren igjen, appen starter likevel, og neste oppstart prøver på nytt.
- **Hvem har skrevet notatene.** Silje har skrevet alle tre notatene: om markedsmiksen, segmentering og AIDA-modellen. KI har tilpasset setningene til demomodellen. I notatet om markedsmiksen rettet KI også to oversettelsesfeil, og i notatet om AIDA foreslo KI to tydeligere definisjoner. I notatet om segmentering gjorde KI fordelene om til en liste, la til to overskrifter og rettet fire språkfeil. Silje har godkjent tekstene.
- **Kilde og lisens.** Notatene bygger på *Principles of Marketing* (LibreTexts), som ikke oppgir forfatter og er satt sammen fra boka med samme navn fra University of Minnesota Libraries: `markedsmiksen` på kapittel 1.1, `segmentering` på kapittel 5.1 og 5.2, og `aida` på kapittel 11.5. De deles under CC BY-NC-SA 3.0, som kilden. Tekstene er oversatt, forkortet og endret, og hvert notat krediterer boka nederst (se `backend/app/seed/notater/LISENS.md`). Ingen lærebøker ligger i repoet. Vil du prøve appen med Gemini, bruk egne notater eller materiale som er tillatt i språkmodeller.
- **Endre et notat.** PDF-ene lages fra kildeteksten (`*.md`) med denne kommandoen:

  ```bash
  cd backend
  uv run python -m app.seed.build_notes
  ```

  En test sjekker at teksten i PDF-ene er den samme som i kildeteksten. Et notat som erstatter et av dem, må følge disse reglene, ellers lager demomodellen feil kort eller testene blir røde:
  - Minst fire definisjonssetninger med «er» (for eksempel «Prisen er summen kunden betaler.»), og «er» ingen andre steder i teksten.
  - Hver setning slutter med punktum.
  - Minst én punktliste med tre eller flere linjer som begynner med «• ». Hvert punkt må få plass på én linje i PDF-en, ellers ser ikke demomodellen lista.
  - Hver side i notatet får plass på én PDF-side. En linje med bare `---` begynner en ny side. `aida.md` er delt over minst fem sider, slik at seed kan lage et sammendrag av den (story 9.1); de andre notatene har én side.
  - Krediteringen (`# Kilde`) står nederst.
  - `EXPECTED_FRONTS` og `EXPECTED_MODEL_CARDS` i `backend/tests/test_seed.py` og `CARDS`/`QUESTIONS` i `frontend/e2e/testbruker.spec.ts` oppdateres til de nye kortene.
- **Datoene settes én gang**, når databasen fylles. Etter `docker compose down -v` og en ny oppstart får emnet nye datoer.
- **Feil i fyllingen** står som linja `Seed failed: <feiltype>` i backendloggen. Den ser du slik:

  ```bash
  docker compose logs backend
  ```

### Opprett en konto

Åpne <http://localhost:3000/registrer>, skriv inn en e-postadresse og et passord på minst 8 tegn, og trykk «Opprett konto». Du blir logget inn med en gang og kommer til forsiden. E-postadressen sjekkes ikke, så du kan bruke en oppdiktet adresse som `klara@eksempel.no`. Passordet lagres bare som en bcrypt-hash. Vil du ikke lage konto selv, kan du bruke testbrukeren (se «Testbruker og eksempelemne» under).

### Logg inn

Åpne <http://localhost:3000/logg-inn>, skriv inn e-postadressen og passordet du brukte da du opprettet kontoen, og trykk «Logg inn». Du kommer til forsiden. Er e-postadressen eller passordet feil, står «Feil e-post eller passord. Sjekk at Caps Lock er av.» under passordfeltet. Meldingen er den samme uansett hvilken av dem som er feil, slik at ingen kan bruke innloggingen til å finne ut hvilke adresser som har konto. Lenken «Opprett konto» på siden går til registreringen, og «Logg inn» der går tilbake.

Innloggingen varer i 30 dager. Alle sider i appen krever innlogging: åpner du <http://localhost:3000> uten å være logget inn, kommer du til «Logg inn». Går innloggingen ut mens du bruker appen i samme fane, står det «Du er logget ut. Logg inn igjen.» der.

### Logg ut

Trykk «Logg ut» øverst til høyre. Du kommer til «Logg inn» med en gang, uten spørsmål.

## Utviklingsmodus

I utviklingsmodus kjører databasen i Docker, mens backend og frontend kjører direkte på maskinen, slik at endringer i koden vises med en gang.

1. Åpne databaseporten for maskinen din (bare første gang):

   ```bash
   cp docker-compose.override.example.yml docker-compose.override.yml
   ```

   Docker Compose leser `docker-compose.override.yml` automatisk. Den åpner Postgres på `127.0.0.1:5432`, og ligger ikke i Git. Har du en annen Postgres som allerede bruker port 5432, stopper du den eller endrer porten i fila (og i `DATABASE_URL`).

2. Start databasen:

   ```bash
   docker compose up db
   ```

3. Start backenden i en ny terminal:

   ```bash
   cd backend
   uv sync
   uv run alembic upgrade head
   uv run uvicorn app.main:app --reload
   ```

4. Start frontenden i en ny terminal:

   ```bash
   cd frontend
   npm install
   API_INTERNAL_URL=http://localhost:8000 npm run dev
   ```

   Åpne <http://localhost:3000>.

## Bruk Gemini (Vertex AI)

Appen kjører i demomodus som standard og trenger da verken nøkkel, konto eller nett. Vil du ha innhold fra en ekte språkmodell, kan backenden bruke Gemini på Google Vertex AI. Notatene behandles da i EU: backenden bruker alltid EU-endepunktet `aiplatform.eu.rep.googleapis.com`, og det kan ikke endres i innstillingene. Prosjekt-ID og modellnavn blir på serveren og sendes aldri til nettleseren.

Du trenger et Google Cloud-prosjekt med fakturering og [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) (`gcloud`). Du trenger ingen API-nøkkel. I stedet logger du inn med Google-kontoen din i steg 1, og appen bruker den innloggingen. Gemini koster penger: Google tar betalt for hvert kall, og regningen går til prosjektet ditt.

1. Logg inn og slå på Vertex AI i prosjektet. Bytt `DITT-PROSJEKT` med prosjekt-ID-en din:

   ```bash
   gcloud auth login
   gcloud services enable aiplatform.googleapis.com --project DITT-PROSJEKT
   gcloud auth application-default login
   gcloud auth application-default set-quota-project DITT-PROSJEKT
   ```

   Den tredje kommandoen lagrer innloggingen (Application Default Credentials) i `~/.config/gcloud`. Backenden bruker den i stedet for en nøkkelfil.

2. Slå av mellomlagring (caching) hos Google for prosjektet, så notatene ikke lagres hos Google mellom kallene. Appen virker uten dette steget, men da holder den ikke det den lover om personvern. Gjør det derfor før du laster opp ekte notater. Du må være eier av prosjektet eller ha rollen Vertex AI Administrator:

   ```bash
   curl -X PATCH \
     -H "Authorization: Bearer $(gcloud auth print-access-token)" \
     -H "Content-Type: application/json" \
     https://aiplatform.googleapis.com/v1/projects/DITT-PROSJEKT/cacheConfig \
     -d '{"name": "projects/DITT-PROSJEKT/cacheConfig", "disableCache": true}'
   ```

   Dette er en innstilling for hele prosjektet, og den går til Googles felles adresse for prosjektinnstillinger (`aiplatform.googleapis.com`). Ingen notater sendes med. Backendens kall til modellen går alltid til EU-endepunktet.

   Sjekk at den er av. Svaret skal inneholde `"disableCache": true`:

   ```bash
   curl -H "Authorization: Bearer $(gcloud auth print-access-token)" \
     https://aiplatform.googleapis.com/v1/projects/DITT-PROSJEKT/cacheConfig
   ```

3. Lag `.env` i rotmappa (kopier `.env.example`) og sett:

   ```bash
   LLM_PROVIDER=vertex
   GOOGLE_CLOUD_PROJECT=DITT-PROSJEKT
   VERTEX_MODEL=gemini-3.5-flash
   VERTEX_THINKING=low
   ```

   Mangler `GOOGLE_CLOUD_PROJECT` eller `VERTEX_MODEL`, stopper backenden ved oppstart med en `CRITICAL`-logglinje som nevner innstillingen. `.env` ligger aldri i Git.

4. Lag `docker-compose.override.yml` i rotmappa, så backenden får lese innloggingen din (bare lese, `:ro`). Docker Compose leser fila automatisk, og den ligger i `.gitignore`, så den havner aldri i Git:

   ```yaml
   services:
     backend:
       volumes:
         - ~/.config/gcloud:/home/app/.config/gcloud:ro
   ```

   Har du allerede en `docker-compose.override.yml` fra utviklingsmodus, legger du `backend`-delen til i den samme fila. Backenden i Docker kjører som brukeren `app` (uid 1000). På Linux må den brukeren kunne lese `~/.config/gcloud/application_default_credentials.json`. På macOS med Docker Desktop går det av seg selv. Kjører du backenden rett på maskinen (utviklingsmodus), trengs ikke dette steget: den finner innloggingen i `~/.config/gcloud` selv.

5. Start appen på nytt:

   ```bash
   docker compose up --build
   ```

   Demomerket er borte, og kontosiden viser «Gemini fra Google, behandlet i EU». Feiler kallet til Gemini (for eksempel fordi innloggingen mangler), blir jobben merket som feilet, og appen viser «Prøv igjen». Backend-loggen viser da bare jobb-ID-en og typen feil, aldri notattekst eller svar fra modellen.

Tilbake til demomodus: sett `LLM_PROVIDER=mock` (eller fjern linja) og start appen på nytt.

Testene kaller aldri Vertex AI. De kjører alltid med `LLM_PROVIDER=mock`, og ekte kall til modellen er sperret i `backend/tests/conftest.py`.

## Testene

Det finnes tre sett med tester. Hver kodeblokk under starter i rota av repoet. Åpne en ny terminal i rota for hver blokk, eller gå tilbake dit med `cd ..` først.

**Backend** (pytest, med SQLite i minnet, trenger ikke Docker):

Kjør backendtestene uten `.env` i rota. Har du laget `.env` for Gemini, feiler fem tester som sjekker hva som skjer når Gemini-innstillingene mangler. Gi fila et annet navn mens testene kjører, for eksempel `mv .env .env.gemini`, og flytt den tilbake etterpå.

```bash
cd backend
uv sync
uv run pytest
```

**Frontend** (Vitest, trenger ikke Docker):

```bash
cd frontend
npm install
npm run test
```

**Ende-til-ende** (Playwright i nettleseren, med axe for universell utforming). Testene trenger at appen kjører. Start den i bakgrunnen:

```bash
docker compose up --build -d
```

Første gang må nettleseren til Playwright lastes ned:

```bash
cd frontend
npm install
npx playwright install chromium
```

Kjør så testene:

```bash
cd frontend
npx playwright test
```

To tester kjører samtidig. Med flere kan en maskin med lite minne gi tilfeldige feil (#396).

Testene av testbrukeren (`e2e/testbruker.spec.ts`) hopper over seg selv hvis databasen hadde kontoer fra før, siden testbrukeren da ikke lages. De venter også at ingen har øvd som testbrukeren. Har du gjort det, blir én av dem rød. Vil du at de skal feile i stedet, slik at en ødelagt fylling ikke skjules:

```bash
cd frontend
E2E_REQUIRE_SEED=1 npx playwright test
```

Kjerneflyten (`e2e/kjerneflyt.spec.ts`, NFR-15) kan også kjøres i nettleserne som er installert på maskinen. Velg dem med `E2E_BROWSERS` (`chrome`, `msedge` eller `webkit`, flere skilles med komma). Uten variabelen kjører bare Playwright sin egen Chromium:

```bash
cd frontend
E2E_BROWSERS=chrome npx playwright test --project=chrome
```

Stopp appen etterpå, fra rota:

```bash
docker compose down
```

Hver test har krav-ID-en den dekker i navnet, for eksempel `test_nfr1_health_svarer_ok` eller `FR-17: lager flashcards`.

### Testplan og testdekning

[`docs/testplan.md`](docs/testplan.md) viser hvilke tester som dekker hvert må ha-krav (FR-1–FR-41 og FR-56–FR-58), hvor suksesskriteriene SK-2–SK-22 kontrolleres, og hvilke krav som bare kan kontrolleres for hånd. En backend-test (`test_sk1_every_must_requirement_has_test_or_reason`) sjekker at hvert må ha-krav har en test med krav-ID-en i navnet eller en begrunnelse i testplanen.

[`docs/testing/brukerreiser.md`](docs/testing/brukerreiser.md) viser de fire brukerreisene fra start til slutt og hvilken Playwright-test som dekker hvert steg.

Hvordan den KI-skrevne koden er gjennomgått, med lenker til funnene, står i [testplanen under «Kodegjennomgang»](docs/testplan.md#kodegjennomgang).

[`docs/kvalitet/README.md`](docs/kvalitet/README.md) viser hvordan kvaliteten med Gemini kontrolleres (SK-13–SK-17), med skriptet som lager stikkprøven.

### Automatisk ved hver pull request

Backend-testene (pytest) og frontend-testene (Vitest) kjører automatisk i GitHub Actions ved hver pull request mot `main`, se [`.github/workflows/ci.yml`](.github/workflows/ci.yml). Sjekken vises som «CI / tests» i pull requesten. Feiler en test, blir pull requesten merket som feilet.

Playwright kjøres ikke automatisk, fordi den trenger hele appen i Docker. Den kjøres lokalt som vist under «Ende-til-ende» over.

## Innstillinger

Alle innstillingene har standardverdier, så `.env` er valgfri. Vil du endre noe, kopierer du `.env.example` til `.env` og endrer verdiene der. `.env` ligger aldri i Git.

| Innstilling | Standardverdi | Hva den gjør |
| --- | --- | --- |
| `APP_ENV` | `local` | Miljøet appen kjører i. `local` er demo- og utviklingsmodus på egen maskin. |
| `DATABASE_URL` | `postgresql+asyncpg://studiekamerat:studiekamerat@localhost:5432/studiekamerat` | Databasen backenden bruker i utviklingsmodus. I Docker Compose kobler backenden seg til tjenesten `db`. |
| `POSTGRES_PASSWORD` | `studiekamerat` | Passordet til den lokale Postgres-databasen i Docker. Bare for lokal bruk. Postgres setter passordet bare første gang databasen lages. Endrer du det senere, må du endre det både her og i `DATABASE_URL`, og kjøre `docker compose down -v` (det sletter den lokale databasen). |
| `LLM_PROVIDER` | `mock` | Hvilken språkmodell appen bruker. `mock` og `mock-invalid` er demomodus med ferdige svar, uten nøkkel og uten nett. `mock` lager ett flashcard per definisjonssetning i notatene («X er …» eller «X is …»): ordene før «er»/«is» på forsiden og hele setningen på baksiden. `mock-invalid` lager de samme kortene, men ødelegger tre av fire med vilje. De ugyldige kortene forkastes og telles i jobben (`discarded`), og Flashcards-raden sier at det ble laget færre kort enn valgt. Demoinnholdet er enkelt og mekanisk: det viser at funksjonene virker, ikke hvor godt en ekte språkmodell er. `vertex` er Gemini på Google Vertex AI, behandlet i EU, og krever `GOOGLE_CLOUD_PROJECT` og `VERTEX_MODEL` (se «Bruk Gemini (Vertex AI)»). En annen verdi stopper også backenden ved oppstart, med en logglinje som nevner `LLM_PROVIDER`. |
| `GOOGLE_CLOUD_PROJECT` | tom | Bare med `LLM_PROVIDER=vertex`, og da påkrevd. ID-en til Google Cloud-prosjektet ditt. Mangler den, stopper backenden ved oppstart med en logglinje som nevner `GOOGLE_CLOUD_PROJECT`. Sendes aldri til nettleseren. |
| `VERTEX_MODEL` | tom (`gemini-3.5-flash` i `.env.example`) | Bare med `LLM_PROVIDER=vertex`, og da påkrevd. Hvilken Gemini-modell som brukes. Valgt etter stikkprøven 08.12.2026, se [`docs/kvalitet/README.md`](docs/kvalitet/README.md). |
| `VERTEX_THINKING` | `low` | Bare med `LLM_PROVIDER=vertex`. Hvor mye modellen tenker før den svarer: `minimal`, `low`, `medium` eller `high`. Mer tenking er tregere og dyrere. |
| `FEATURE_MNEMONICS` | `true` | Slår huskeregler av (`false`) eller på (`true`). På: knappen «Lag modellkort» står på Flashcards-raden, og seed lager modellkort for eksempelforelesningene. Av: knappen er borte, `POST /api/lectures/{id}/jobs` med `kind: "models"` svarer `404` med koden `FEATURE_DISABLED`, og seed lager ingen modellkort. Modellkort som alt finnes, slettes fortsatt sammen med fila. |
| `FEATURE_FREETEXT` | `true` | Slår fritekstspørsmål av (`false`) eller på (`true`). På: forelesningssiden har raden «Fritekstspørsmål» med dialogen «Lag fritekstspørsmål» (kortsvar eller langsvar, inntil 5, 10 eller 15 spørsmål), og seed lager fritekstspørsmål for eksempelforelesningene. Av: raden er borte, `POST /api/lectures/{id}/jobs` med `kind: "freetext"` svarer `404` med koden `FEATURE_DISABLED`, og seed lager ingen fritekstspørsmål. Fritekstspørsmål som alt finnes, slettes fortsatt sammen med fila. |
| `FEATURE_SUMMARY` | `true` | Slår sammendrag av (`false`) eller på (`true`). På: forelesningssiden har raden «Sammendrag» med knappen «Lag sammendrag», som lager 5 til 15 hovedpunkter med kilde uten noen dialog og erstatter det gamle sammendraget, og seed lager et sammendrag for eksempelforelesningen «AIDA-modellen» (den eneste med minst 5 sider). Av: raden er borte, `POST /api/lectures/{id}/jobs` med `kind: "summary"` svarer `404` med koden `FEATURE_DISABLED`, og seed lager ikke sammendrag. Et sammendrag som alt finnes, slettes fortsatt når en av forelesningens filer slettes eller erstattes. |
| `JWT_SECRET` | tom (innebygd lokal nøkkel) | Den hemmelige nøkkelen som signerer innloggingscookien `sk_session`. Med `APP_ENV=local` brukes en innebygd nøkkel som bare er ment for egen maskin. I alle andre miljøer må den settes til en lang, tilfeldig verdi (for eksempel fra `openssl rand -hex 32`), ellers stopper backenden ved oppstart med en logglinje som nevner `JWT_SECRET`. |
| `UPLOAD_DIR` | `data/uploads` | Mappa der backenden lagrer opplastede PDF-er, som `<bruker-id>/<fil-id>.pdf`. En relativ sti regnes fra mappa backenden startes i. I Docker Compose er det `/app/data/uploads`, der volumet `uploads` er montert. Docker Compose sender ikke `UPLOAD_DIR` videre, så der gjelder innstillingen bare når backenden kjøres utenfor Docker. |
| `MAX_UPLOAD_MB` | `20` | Største PDF som kan lastes opp, i MB (1 MB = 1024 × 1024 byte). Må være et positivt heltall. Større filer avvises med koden `FILE_TOO_LARGE`. |
| `API_INTERNAL_URL` | `http://backend:8000` | Hvor frontenden sender `/api/*`. Leses når frontenden bygges. I utviklingsmodus: `http://localhost:8000`. |

## Mappestruktur

```
backend/          FastAPI-backenden
  app/core/       innstillinger, database, feil og sikkerhet
  app/modules/    én mappe per del av appen: identity (konto), subjects (emner og
                  forelesninger), files (PDF-er), generation (språkmodellen),
                  content (kort, quiz og sammendrag) og practice (øving)
  app/seed/       eksempelemnet og eksempelnotatene
  alembic/        endringer i databasen
  tests/          pytest-testene
frontend/         Next.js-frontenden
  app/            sidene
  modules/        de samme delene som i backenden
  components/     felles komponenter
  e2e/            Playwright-testene
docs/             testplan, kvalitet, KI-prosessen, skjermbilder og rapporten
_bmad-output/     planleggingen (brief, PRD, arkitektur, UX, epics) og spesifikasjonen for hver story
.logs/            sesjonsloggene
.claude/, _bmad/  oppsettet for Claude Code og BMAD
```

## Planleggingsdokumentene

- [Product brief](_bmad-output/planning-artifacts/briefs/brief-G91-vikvald-2026-09-24/brief.md)
- [Produktkrav (PRD)](_bmad-output/planning-artifacts/prds/prd-G91-vikvald-2026-11-09/prd.md)
- [Arkitektur](_bmad-output/planning-artifacts/architecture/architecture-G91-vikvald-2026-11-14/ARCHITECTURE-SPINE.md) og [faglærers technology.md](_bmad-output/planning-artifacts/architecture/technology.md)
- [UX: utseende (DESIGN.md)](_bmad-output/planning-artifacts/ux-designs/ux-G91-vikvald-2026-11-10/DESIGN.md) og [oppførsel (EXPERIENCE.md)](_bmad-output/planning-artifacts/ux-designs/ux-G91-vikvald-2026-11-10/EXPERIENCE.md)
- [Epics og stories](_bmad-output/planning-artifacts/epics.md)
- [KI-prosessen](docs/ki-prosess/)
- [Testplanen](docs/testplan.md) og [brukerreisene](docs/testing/brukerreiser.md)

## Lisens og kreditering

Koden er lisensiert under **GNU Affero General Public License versjon 3 (AGPL-3.0)**, se [`LICENSE`](LICENSE). Grunnen er at backenden bruker [PyMuPDF](https://pymupdf.readthedocs.io/) til å lese PDF-er, og PyMuPDF er lisensiert under AGPL-3.0. Den som deler et program som bygger på PyMuPDF, eller lar andre bruke det over nett, må dele kildekoden under AGPL-3.0. Repoet er offentlig og deles, så koden har samme lisens. Lar du andre bruke en endret utgave av appen over nett, må du også tilby dem kildekoden til endringene.

Eksempelnotatene i `backend/app/seed/notater/` er ikke under AGPL. Notatene bygger på *Principles of Marketing* (LibreTexts), kapittel 1.1, 5.1, 5.2 og 11.5, og deles under **CC BY-NC-SA 3.0**, som kilden (se [`backend/app/seed/notater/LISENS.md`](backend/app/seed/notater/LISENS.md)). Ingen lærebøker ligger i repoet.

Appen bygger på åpen kildekode, blant annet FastAPI, SQLAlchemy, PyMuPDF og pydantic-ai i backenden og Next.js og React i frontenden. Pakkene og versjonene står i `backend/uv.lock` og `frontend/package-lock.json`, og lisensen til hver pakke følger med pakken når den installeres.
