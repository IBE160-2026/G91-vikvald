# Utkast til refleksjonsrapporten

## 2026-12-10 kl. 20:52 — Silje Krokdal Vikvald

### Oppgave
Silje ville gå gjennom det som gjensto før rapporten skrives, og deretter få KI til å skrive utkast til de delene av refleksjonsrapporten som ikke er personlige.

### Plan
- Gjennomgang av arkitekturen i fire deler, på vanlig norsk (avtalt i [edge-test](929-2026-12-08-16-09-55-edge-test.md)).
- Dele malen i faktabaserte, delvis personlige og personlige deler.
- Skrive utkast til de faktabaserte delene ett avsnitt om gangen, sjekke påstandene mot KI-sporet og GitHub, og sette dem inn i rapportfila på skrivebordet etter Siljes ja.

### Resultat
- Del 1 og 2 av arkitekturgjennomgangen er tatt (oppbygging, og hvordan innholdet lages og kontrolleres). Del 3 og 4 gjenstår.
- Utkast satt inn i rapportfila utenfor repoet: 2.1–2.4, 3.1–3.3, «Kvalitet på koden» i 4.1, «Kvalitet og pålitelighet» i 4.2, 5.5 og 8. Rundt 3000 ord med innhold totalt.
- Tre feil fra KI rettet underveis: grunnen til PyMuPDF, når regelen om vanlig norsk kom inn i CLAUDE.md, og hvem som fant feilen med epic 6.
- KI-sporet er oppdatert med beslutning, korrigeringer og prompts (`7f8e9f3`). Branch `docs/ki-spor-rapportutkast`. Silje vil lese gjennom før PR-en flettes.
- En lesekopi av rapporten i HTML ble laget i den midlertidige mappa, utenfor repoet.

### Åpne punkter
- Skriv om KI-utkastene i rapporten med egne ord, og før det i `beslutninger.md` når det er gjort (#377).
- Del 3 (innlogging, personvern og sletting) og del 4 (testing og kodekvalitet) av arkitekturgjennomgangen.

## 2026-12-14 kl. 23:22 — Silje Krokdal Vikvald

### Oppgave
Siste sjekk før levering: se over repoet, lese gjennom refleksjonsrapporten mens Silje skrev ferdig, finne eksempler med kilde til enkeltpunkter, og lukke #377.

### Plan
- Sjekke åpne issues, `issues.md`, KI-sporet, testene og om det finnes hemmeligheter eller personopplysninger i repoet.
- Lese rapporten (utenfor repoet) flere ganger etter hvert som Silje skrev, og peke på faktafeil, gjentakelser og skrivefeil uten å endre teksten.
- Finne eksempler i KI-sporet og loggene når Silje ba om det.

### Resultat
- Repoet: `issues.md` har ingen åpne punkter utenom rapportpunktene, og bare #435 (LaTeX-formler, kjent begrensning) og #377 var åpne på GitHub. Frontend: 1119 tester grønne. Backend: 1064 grønne og 5 røde, de fem README-en nevner når `.env` ligger i rota. Å flytte `.env` for å kjøre dem på nytt ble stoppet av sperrene. E2e ble ikke kjørt, for ikke å endre testbrukeren i den lokale databasen. Ingen hemmeligheter eller personopplysninger i sporede filer.
- Rapporten: tallene ble kontrollert mot repoet (131 PR-er, 317 issues, 93 prompts, 240 korrigeringer, 78 logger), og lenkene i vedlegget virker. KI fant eksempler med kilde til avhengighet og kreativitet (4.2), med og uten KI (4.3), utdaterte eller dårlige forslag (6.2) og tekniske utfordringer i arbeidet med Claude (3.1). Silje skrev svarene selv. Siste versjon har rundt 4260 ord. Silje valgte å la noen småfeil stå.
- Rettet i minnet: Silje har noe bakgrunnskunnskap i programmering, men ikke nok til alle tekniske spørsmål. Utkastet til 3.2 fra 10.12 sa at hun var uten forkunnskaper. Silje rettet det i rapporten og ville ikke føre det i `korrigeringer.md`.
- #377 er lukket på GitHub.

### Åpne punkter
Ingen.
