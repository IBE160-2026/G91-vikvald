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

## 2026-12-04 kl. 22:51 — Silje Krokdal Vikvald

### Oppgave
Rette #382 og finne årsaken til de ustabile testene (#396) mens Silje skriver notatet om AIDA. Deretter gjøre klart så mye som mulig til Silje kan prøve.

### Plan
- Én branch per endring. Det som trenger Siljes godkjenning, ligger bare lokalt til teksten er godkjent.
- En egen KI-agent går gjennom rettelsene før fletting.

### Resultat
- **#382** (PR #399, flettet): svar med ødelagte tegn fra språkmodellen avvises, og modellen spørres én gang til.
- **#396** (PR #400, flettet): fast dato og port i testene, for rask piltast, forbindelser som ble lukket for tidlig, og for mange tester samtidig. Målingene står i `_bmad-output/implementation-artifacts/spec-gh-396-ustabile-tester.md`.
- **#396, oppfølging** (PR #403, flettet): Playwright rakk ikke å lytte før filvelgeren ble åpnet. Uten ventingen feilet 15 av 240 forsøk, med den 0 av 240.
- **#13, delvis** (PR #401, flettet): Siljes notat om AIDA erstatter plassholderen. Kilden er LibreTexts, kapittel 11.5, oppgitt av Silje. README og LISENS er oppdatert.
- **#373** (PR #402, flettet): personverndel og tydeligere vilkår, godkjent av Silje. Dialogen åpner øverst, med fokus på tittelen. Gjennomgangen fant at Shift+Tab gikk ut av dialogen. Det er rettet. Epics, PRD og UX er oppdatert. Etter Siljes valg sier teksten også at retting skjer ved å ta kontakt, og at setningene om Google gjelder når appen bruker Gemini.
- Hele Playwright-suiten med #373 og #403 på et nytt bygg: 217 av 217. Etter siste tekstendring i #373: 1115 enhetstester grønne, Playwright ikke kjørt på nytt.
- KI-sporet er ført for #13, #80, #357, #373, #379, #382, #385, #386, #387 og #396.
- **#379, påbegynt:** de 212 åpne kanttilfellene er sortert i seks grupper i `_bmad-output/implementation-artifacts/sortering-kanttilfeller.md`. Silje gikk gjennom gruppe 1 og 2. 26 issues er lukket, og 186 gjenstår. #80 ble løst av PR #409 (flettet).
- **#379, gruppe 3:** KI har laget en oversikt over tekstene i de 37 issuene og foreslår to endringer. Silje har ikke vurdert dem ennå, og ingenting er endret eller lukket.
  - A (#171, #214): «ØKT AVBRUTT» og «QUIZ AVBRUTT» når økten er avbrutt, i stedet for «ØKT FERDIG» og «QUIZ FERDIG».
  - B (#183, #219): «Markedsføring, hele emnet» med komma også i flashcards, som i quiz og fritekst.
- **#357** (PR #410, flettet): «Det gamle sammendraget er beholdt» vises bare når det finnes et sammendrag. Enhetstestene: 1116 grønne. Ikke prøvd med Gemini eller Playwright.
- **#102** (PR #411, flettet): riktig versjon av PyMuPDF i arkitekturen.
- Ny issue: #404 (databasefeil kan skrive personopplysninger i backendloggen, lav prioritet).
- **#385 og #386** (PR #406, flettet): tydeligere instrukser til Gemini om svarlengde og norske fagbegreper, godkjent av Silje. Før endringen var riktig svar lengst i 8 av 14 quizspørsmål. Etter endringen, på de samme sidene: 3 av 10. Quizen bruker ikke lenger «kondisjonering». Ett begrep varierer fortsatt: «flokkmentalitet» og «flokkinstinkt». Silje leste innholdet: tre av 19 kort hadde feil eller uvanlige fagord, resten var riktig. Instruksene fikk derfor et punkt til, som er lagt inn i Siljes app. Andre nye quiz ga 4 av 10, så de to nye samlet er 7 av 20 (35 %), akkurat på grensen i SK-15. Gemini satte engelsk i parentes bare på det riktige svaret i ett spørsmål, så den regelen er strammet inn. Den siste regelen er ikke prøvd med Gemini. Begrensningen for engelske notater står i `docs/kvalitet/README.md`.
- **#387** (PR #407, flettet): OpenStax er tatt ut av README, kvalitetsdokumentet, PRD, epics og testplanen. Formeltesten bruker en side Silje skriver selv. #299 og #300 er oppdatert.
- PR #405 (logg og KI-spor) ble flettet før testene på GitHub var ferdige. De ble grønne etterpå.
- Prøvekopien på port 3100 kjører koden fra #402 og #403, uten siste tekstendring i #373. Siljes egen app på port 3000 er bygd på nytt med alle rettelsene og instruksene fra #406. Antall rader i databasen var uendret etter byggingen av rettelsene.

### Åpne punkter
- Gå gjennom gruppe 3–6 av kanttilfellene, 186 issues. Begynn med gruppe 3 og forslagene A og B (#379).
- Fullfør gjennomgangene av epic 2–9 (#133, #196, #232, #266, #311, #328, #351 og #367).
- Skriv notatet om segmentering, én side (#13).
- Se i stikkprøven om svarlengdene holder målet, og om svaralternativene er uten engelske parenteser (#299).
- Nullstill Siljes app på port 3000 når segmenteringsnotatet er lagt inn, så den får de nye notatene. Spør Silje rett før (#13).
- Rett #384 bare hvis det blir tid.
- Skjul verdiene i databasefeil i loggen hvis det blir tid (#404).

## 2026-12-05 kl. 17:26 — Silje Krokdal Vikvald

### Oppgave
Gå gjennom resten av kanttilfellene (#379), gruppe 3–6, med Silje.

### Plan
- KI lager en kort oversikt per gruppe. Silje godtar eller ber om endringer.
- Endringer gjøres på egen branch med PR, og godtatte valg lukkes med en kommentar som sier hva Silje faktisk har gjort.

### Resultat
- **Gruppe 3, tekster (37):** to endret i PR #413 (flettet): «ØKT AVBRUTT» og «QUIZ AVBRUTT» når økten er avbrutt, og «Markedsføring, hele emnet» med komma også i flashcards. 1119 enhetstester og 46 berørte Playwright-tester mot demokopi var grønne. Silje prøvde det i appen. 33 tekster godtatt.
- **Gruppe 4, utseende (37):** alle godtatt.
- **Gruppe 5, oppførsel (49):** alle godtatt. #252 (fritekst er ikke med i «Neste å øve på») er en kjent begrensning.
- **Gruppe 6, tekniske valg (63):** godtatt etter KI sin oppsummering, med kommentaren «Silje har lest KI sin oppsummering … Det er et teknisk valg.». #269, #273 og #280 er kjente begrensninger.
- Alle 212 kanttilfeller er lukket. Sorteringslista og KI-sporet er oppdatert.
- I går skrev KI at to issues lå utenfor gruppene. Det stemte ikke.

### Åpne punkter
- Stikkprøven (#299): bruk 25 kort og 10 spørsmål som i testplanen, ikke standardverdiene 50 og 20 i skriptet.

## 2026-12-06 kl. 09:44 — Silje Krokdal Vikvald

### Oppgave
Prøverunde mens Silje var borte (05.12.2026): følge README fra en ny kopi (#290) og sjekke 200 % zoom og tastatur (#295, #296). Ingenting skulle rettes uten at Silje så det først.

### Plan
- Klone main (`22a4b53`) til en egen mappe uten `.env`, starte den som eget Docker-prosjekt på port 3100 og kjøre testene slik README beskriver.
- Kjøre et Playwright-skript i 640 × 400 CSS-piksler (200 % av et 1280 × 800-vindu) og tabbe gjennom alle sidene i 1280 × 800. Skriptet lagret ingen økter.

### Resultat
- **README fra ny kopi:** appen startet uten `.env`, i demomodus, og testbrukeren ble laget. Helsesjekk og «Fant ikke siden» virket. 1067 backend-, 1119 frontend- og 217 Playwright-tester var grønne. Eneste avvik fra README var port 3100, fordi Siljes app bruker 3000.
- **200 % zoom:** ingen vannrett rulling på 14 sider og tre dialoger. Dialogene er 352 px høye av 400.
- **Tastatur:** fokusringen synes på alle tabstoppene, og rekkefølgen er logisk.
- **README-feil:** linje 301 viser til «kommandoen i tabellen over», men det finnes ingen tabell. Silje godtok ny setning: «Den kjøres lokalt som vist under "Ende-til-ende" over.» Den rettes i samme PR som segmenteringsnotatet (#13).
- Prøverunden teller ikke som Siljes egne kontroller. Testplanen er ikke endret. Prøvekopien er tatt ned, og Siljes app på 3000 er ikke rørt.

### Åpne punkter
- Rett README linje 301 i samme PR som segmenteringsnotatet (#13).

## 2026-12-06 kl. 12:37 — Silje Krokdal Vikvald

### Oppgave
Legge inn Siljes notat om segmentering i stedet for plassholderen (#13), ta OpenStax ut av README, lisensfila og testene, rette README linje 301 og nullstille Siljes app.

### Plan
- KI prøvde notatet med demomodellen før noe ble lagret. Silje godkjente endringene i formen.
- Én PR med notatet, README, lisens, tester og KI-spor. Flettes etter grønne tester på GitHub.

### Resultat
- **PR #416 (flettet):** notatet bygger på LibreTexts kapittel 5.1 og 5.2. Slik teksten var, laget demomodellen bare fire kort, og to var feil: de lange punktene ble delt over to linjer i PDF-en, og to manglet punktum. KI gjorde fordelene om til en liste, la til to overskrifter og rettet fire språkfeil. Silje valgte «Beholde kunder som står i fare for å gå over til konkurrentene» i stedet for «risikokunder». Demomodellen lager nå fem kort og modellkortet «Forklar fordeler med segmentering» (UUIIOB). Forelesningen heter «Segmentering».
- OpenStax og plassholdermerket er tatt ut av koden, testene, README og `LISENS.md`. Alle notatene deles under CC BY-NC-SA 3.0. README har fått regelen om at hvert listepunkt må få plass på én linje. Linje 301 viser til «Ende-til-ende».
- To rader i `beslutninger.md`, godkjent av Silje.
- Tester: 217 Playwright-tester grønne mot en ny kopi. På GitHub feilet først en README-test som krevde «CC BY-NC-SA 4.0». KI hadde sagt at alle lokale feil kom fra `.env`, men den ene var KI sin egen. Rettet, og alle testene ble grønne. Fem Vertex-tester feiler bare lokalt, på grunn av Siljes `.env`.
- Siljes app på port 3000 er nullstilt etter Siljes ja og bygd fra main (`1f5f79e`). Eksempelemnet har Markedsmiksen, Segmentering og AIDA-modellen. Demokopien `sk-fiks` er tatt ned.

- Korrigeringen om de lokale testfeilene er ført i `korrigeringer.md` etter Siljes ja.
- **Kreditering (`5a770f0`):** LibreTexts oppgir forfatteren som «Anonymous». Boka er satt sammen av LibreTexts fra *Principles of Marketing* fra University of Minnesota Libraries. Silje godkjente teksten, som står i `LISENS.md` og README.

- #13 er lukket.
- **Safari (#298, PR #419):** Silje gikk gjennom kjerneflyten i Safari 26.6.2 (21624.5.1.11.3). Ingenting var annerledes enn i Chrome. Raden står i testplanen, og #298 er lukket.
- **Epic-gjennomgangene:** Silje godkjente å lukke alle åtte (#133–#367) med én kommentar. Punktet om å forstå PR-ene tas i rapporten (#377).
- **Kjente begrensninger:** #391, #384 og #371 er lukket som kjente begrensninger. De er notert i #377 sammen med de fra før, så de kommer med i rapporten. To rader i `beslutninger.md`, godkjent av Silje.

- **#404 (PR #422, ikke flettet):** mens Silje var borte, laget KI rettelsen `hide_parameters=True` med to tester. Testene feiler uten rettelsen. 1064 backend-tester er grønne lokalt, og testene på GitHub er grønne. PR-en venter på Siljes ja.
- KI gikk gjennom de 24 åpne issuene og laget en oversikt med forslag. Ingenting er lukket uten Siljes ja.

- Etter Siljes ja: PR #422 (#404) og #423 er flettet. Ti gamle issues og #348 er lukket med begrunnelse. Formeltesten er kuttet (#300, #278, #9) og ført som kuttet i testplanen og `docs/kvalitet/README.md`.
- #376 (krev grønne tester): Silje ba KI gjøre det, men tillatelsessystemet stoppet endringen av innstillingene på GitHub. KI prøvde ikke på nytt.

- PR #424 er flettet. #376 er lukket: Silje har bare skrivetilgang, fordi repoet eies av emneorganisasjonen, og valgte å la det være. Raden står i `beslutninger.md`.

- **Tastatur (#295):** Silje gikk gjennom hele kjerneflyten med bare tastatur i Chrome 158.0.8127.91, med en ny konto slik at vilkårsdialogen kom. Alle seks stegene er bestått.
- **200 % zoom (#296):** bestått i samme nettleser. Flashcardøkta krever mye rulling opp og ned, og det er ført som kjent begrensning i #377.

- **README (PR #427, flettet):** nytt avsnitt «Hent koden» med `git clone`, og Git i tabellen over programmer. Silje godkjente det.
- Sjekklisten for README-testen ligger som kommentar på #290. Silje kloner til `~/readme-test`, slik at testkopien ikke bruker databasen til appen hennes.

- **Stikkprøven (#299):** sjekkliste for tirsdag ligger som kommentar på #299. Gemini er slått på i Siljes app (`gemini-3.5-flash`, `low`). Testplanen og `docs/kvalitet/README.md` sier nå 25 flashcards og 10 quizspørsmål, som i beslutningen 02.12. Loggen fra 05.12 sa feilaktig at 25 og 10 sto i testplanen.
- **Rapporten (#377, PR #429):** `docs/rapport-grunnlag.md` med tall og eksempler fra KI-sporet, ordnet etter kapitlene i malen. Silje vil ha den i repoet.

### Åpne punkter
- README fra en ny kopi (#290), mandag 07.12.
- Stikkprøven (#299), repetisjonsøkta (#378) og modellvalget (#4), tirsdag 08.12.

## 2026-12-07 kl. 18:52 — Silje Krokdal Vikvald

### Oppgave
Start på dagen: status, og så README fra en ren kopi (#290) etter tidsplanen for mandag 07.12, med kodestopp. Silje visste ikke hvordan testen gjøres, og ba om veiledning.

### Plan
- KI forklarte ett steg om gangen og ga kommandoene. Silje kjørte dem selv med `!` i chatten og sjekket nettleseren.
- Sjekklisten i kommentaren på #290 ble fulgt. Raden i testplanen ble vist og godkjent før den ble lagret.

### Resultat
- **README fra ren kopi (#290):** Silje stoppet sin egen app, klonet `fc81239` til `~/readme-test` og startet med `docker compose up -d`. Helsesjekk, «Fant ikke siden» og innlogging med eksempelemnet virket. Backend 1069 av 1069, frontend 1119 av 1119 og Playwright 217 av 217 grønne. Testkopien ble ryddet med `docker compose down -v`, og Siljes app på port 3000 ble startet igjen. Silje syntes ingenting i README var uklart.
- **Testplanen (`cffab3e`, branch `docs/sk-11-silje`):** ny rad i SK-11-tabellen («Silje, med KI som veileder i chatten»), avsnittet «Siljes kjøring 07.12» med avvikene, «Bestått 07.12.2026» i hovedtabellen og ny innledning. Silje godkjente alle fire punktene. KI la først til en mellomoverskrift som ikke var godkjent, og fjernet den før commit.
- Det er ikke ført noe i `docs/ki-prosess/` for denne økten.
- **`frontend/e2e-skjermbilder/` er slettet** etter Siljes ja. Det var skjermbildeskriptet fra story 4.1, som aldri ble committet. Skjermbildene ligger i `docs/skjermbilder/story-4-1/`. KI la først inn punktet i `issues.md` som nytt, selv om det sto der fra 22.11. Begge linjene er lukket.

- **Stikkprøven (#299), steg 1–3, på kvelden:** Silje laget emnet «Markedsføring» på sin egen konto med Gemini (`gemini-3.5-flash`, `low`) og tre forelesninger: AIDA-modell (aida.pdf + kap. 11.5, 12 sider), Markedsmiks (markedsmiksen.pdf + kap. 1.1, 6 sider) og Segmentering (segmentering.pdf + kap. 5.1 og 5.2, 19 sider). Sidetallene er hentet fra databasen. Silje trodde kap. 11.5 hadde 5 sider, men det har 6.
  - Flashcards (stoppeklokke / appens måling): AIDA-modell 12 kort, 12 s / 11 s; Markedsmiks 15 kort, 13 s / 12 s; Segmentering 18 kort, under 14 s / 12 s. Ingen kort forkastet.
  - Quiz: AIDA-modell 6, Markedsmiks 4 og Segmentering 5 spørsmål. Første quiz for Segmentering feilet etter 155 s med `GENERATION_FAILED` (`OutputTokenLimitExceeded` i backendloggen). Andre forsøk virket på 23 s. Trolig et engangstilfelle. Ingenting halvferdig ble lagret.
  - Silje prøvde «Lag modellkort» på Markedsmiks (3 modellkort). Modellkort er ikke med i stikkprøven.
  - Eksporten ga `docs/kvalitet/stikkprove-markedsforing.csv` med 25 flashcards og 10 quizspørsmål, uten e-poster. Fila er ikke committet ennå.
- **Opprydding i `issues.md`:** av 118 åpne punkter er 109 krysset av etter Siljes ja til tre grupper: 74 der GitHub-issuen er lukket, 17 som er gjort senere eller ikke lenger er aktuelle, og 18 kjente begrensninger. KI oppga først 105 åpne punkter og 13 og 15 i gruppe 3 og 4, men det riktige er 118, 17 og 18; punktene var de samme som i tabellen Silje så. Ni punkter er åpne: stikkprøven, modellvalget, rapporten, repetisjonsøkta og README-tekstene om bryterne, som Silje vil lese selv.

- **PRD og brief (`fb90b12`, branch `docs/prd-etter-bygging`):** Silje spurte om brief og PRD stemmer med det som er laget. Funksjonene stemmer, men åtte ting i PRD-en var utdatert. PRD-en har fått avsnittet «Endringer under byggingen» med fem avvik, rettede tall og datoer merket *(endret 2026-12-07)*, kjente begrensninger og nye åpne punkter. Briefen har fått én linje som viser til PRD-en. Etter at Silje spurte, ble forslaget sjekket mot faglærers tilbakemeldinger og justert på tre punkter (Edge/Safari, hva 25 kort betyr, «sensor» i kravene). En rad i `beslutninger.md` og en i `korrigeringer.md`, godkjent av Silje.

### Åpne punkter
- Vurder de 35 radene i stikkprøven mot læreboka, kjør `summary` og tell overskriftene for SK-17, tirsdag 08.12 (#299).
- Før ventetiden for flashcards (NFR-17) i `docs/kvalitet/README.md`, og vis raden før den lagres (#299).
- Nevn i rapporten at én quiz på 19 sider feilet med `OutputTokenLimitExceeded` og virket ved nytt forsøk (#377).
- Repetisjonsøkta (#378) og modellvalget (#4), tirsdag 08.12.
- Les forklaringene av bryterne i README (skrevet av KI), før levering.
