# Grunnlag for refleksjonsrapporten

Eksempler og tall fra repoet, ordnet etter kapitlene i [`refleksjonsrapport.md`](refleksjonsrapport.md). Samlet av KI 06.12.2026 fra KI-sporet, loggene og GitHub. Det er et oppslagsverk, ikke rapporttekst: Silje velger eksemplene og skriver rapporten selv. Tallene er oppdatert 08.12.2026.

## Tall om prosjektet

| Hva | Tall | Kilde |
| --- | --- | --- |
| Commits på `main` | 1124 | `git rev-list --count main` |
| Flettede pull requests | 124 | GitHub |
| Issues totalt | 317, av dem 248 kanttilfeller KI avgjorde selv. 2 er åpne | GitHub, etiketten `kanttilfelle` |
| Epics og stories | 9 epics, 43 stories | `_bmad-output/planning-artifacts/epics.md` |
| Tester | 1069 backend, 1119 frontend, 217 ende-til-ende | Kjøringene 06.12.2026, backend og frontend kjørt på nytt 08.12.2026 (se `testplan.md`) |
| Rader i KI-sporet | 90 prompts, 469 beslutninger, 235 korrigeringer | `docs/ki-prosess/` |
| Korrigeringer funnet av Silje | 26 av 235, av dem 2 sammen med KI. Resten ble funnet av KI selv, ofte en egen KI-agent som gikk gjennom arbeidet, eller av testene og tillatelsene i Claude Code | `korrigeringer.md`, kolonnen «Hvem oppdaget det» |

## 2. Utviklingsprosessen

### 2.4 Utviklingsfaser

| Periode | Fase | KI sin rolle | Spor |
| --- | --- | --- | --- |
| 28.10–05.11 | Research: språkmodell, opphavsrett, testemne og testmateriale | Foreslo alternativer. Testet Gemini på åpent materiale | `prompts.md` 2026-10-28 til 2026-11-05 |
| 09.11 | PRD | Skrev PRD-en med BMAD og sjekket den mot faglærers tilbakemelding | `prompts.md` 2026-11-09 |
| 10.–11.11 | UX: ti designkonsepter, hybrider, valgt retning | Lagde skisser. Silje valgte og avviste | `prompts.md` 2026-11-10 og 11 |
| 14.11 | Arkitektur, epics og stories | Bygde på faglærers technology.md, med begrunnede avvik | `prompts.md` 2026-11-14, `beslutninger.md` 2026-11-14 |
| 20.–26.11 | Autonom kjøring: alle 43 stories | Én KI-subagent per story, med egen gjennomgang og tester. Silje gikk gjennom epic 1 før kjøringen fortsatte, og epic 2–9 samlet etter at alt var bygd | `_bmad-output/implementation-artifacts/autonom-kjoring.md`, `prompts.md` |
| 27.11 og 02.12 | Brukertester | Silje testet hele appen, og funnene ble issues | `.logs/…/937-…brukertest-av-hele-appen.md` |
| 03.–06.12 | Rettelser, kanttilfeller, notater og manuelle kontroller | KI rettet, og Silje godkjente hver endring | `.logs/…/935-…rettelser-fra-brukertesten.md` |

**Fordelingen av commits.** Briefen ble laget i midten og slutten av september, til fristen faglæreren satte. Deretter gikk undervisningen gjennom teori i flere uker, og prosjektet sto stille til PRD-en ble laget og hadde fått tilbakemelding. Resten av arbeidet kom etter det. 91 % av commitene er fra ukene 46–49, og halvparten fra uke 47, da storyene ble bygd i den automatiske kjøringen.

## 3. Utfordringer og løsninger

### 3.1 Tekniske utfordringer (kandidater)

- **Lisens:** PyMuPDF, som leser PDF-ene, er AGPL. Derfor er hele appen AGPL-3.0 (`beslutninger.md` 2026-11-14, #25).
- **Formler i PDF:** formler forsvinner fra tekstuttrekket, så sider med formler sendes også som bilde (FR-40). Regelen er målt med PyMuPDF, men formeltesten med Gemini ble kuttet (#9, #300).
- **Ustabile ende-til-ende-tester:** noen tester feilet av og til under last. Årsaken var tidsgrensen for keep-alive i Uvicorn (issues.md 2026-11-22, #396).
- **Demomodellen:** den kjenner bare igjen definisjoner med «er». Notatet om segmentering måtte derfor få en annen form før det ga riktige kort (#391, #13).

### 3.3 KI-spesifikke utfordringer (kandidater)

- **Opphavsrett:** KI sa at OpenStax-bøkene kunne sendes til Gemini. De krever skriftlig tillatelse, og sider fra dem var allerede brukt i en test. LibreTexts ble brukt i stedet (`korrigeringer.md` 2026-12-02, #387).
- **Fagbegreper fra Gemini:** «Promotering» i stedet for «Påvirkning», «Perseptjon», og «atmosfæriske egenskaper» for «atmospherics». Silje fant dem med fagkunnskap, og instruksene ble rettet (`korrigeringer.md` 2026-11-05 og 2026-12-04, #386).
- **Riktig svar røpet:** Gemini satte engelsk i parentes bare på det riktige alternativet. Før rettelsen var det riktige svaret det lengste i 8 av 14 quizspørsmål (#385, #386).
- **KI tolket for mye:** «ja liker» om hybrid F ble ført som et endelig valg (`korrigeringer.md` 2026-11-11). Orkestratoren tolket et lukket issue som godkjenning av epic 1 (2026-11-20, #67).
- **KI sa at noe var gjort når det ikke var det:** 12 funn fra arkitekturgjennomgangen var verken lagt fram eller rettet (2026-11-14). Seks lokale testfeil ble skyldt på `.env`, men én var KI sin egen (2026-12-06).
- **For teknisk forklaring:** Silje ba om enklere forklaringer (2026-11-14). Det ble en fast regel i `CLAUDE.md`.

## 4. Kritisk vurdering av KI sin påvirkning

### 4.1 Fordeler (kandidater)
- Hele appen, 43 stories, ble bygd på sju dager med automatiske tester i hver story.
- De fleste feilene ble fanget uten Silje: 209 av 235 korrigeringer ble funnet av KI, testene eller tillatelsene, ofte av en egen KI-agent som gikk gjennom arbeidet.
- KI-sporet ble ført underveis, så hvert valg har dato og begrunnelse.

### 4.2 Begrensninger (kandidater)
- KI kan ikke vurdere fag. Feil fagbegreper ble funnet av Silje, ikke av testene (#386).
- Seks feil fra brukertesten slapp gjennom alle de automatiske testene, blant annet manglende æ, ø og å (`korrigeringer.md` 2026-12-02, #381–#386).
- 248 kanttilfeller ble avgjort av KI, og Silje måtte gå gjennom dem etterpå (#379).
- Silje kunne ikke vurdere teknologistakken selv (`refleksjoner.md` 2026-11-13).

## 5. Etiske implikasjoner

- **Ansvar:** KI vurderer ikke sitt eget innhold. Stikkprøven vurderes av Silje mot læreboka (`beslutninger.md` 2026-11-13, `refleksjoner.md`).
- **Transparens:** alle prompts, korrigeringer og beslutninger står i `docs/ki-prosess/`. Hvem som har skrevet notatene, står i `backend/app/seed/notater/LISENS.md`.
- **Opphavsrett:** OpenStax-saken (#387), og lisensen CC BY-NC-SA 3.0 for notatene.
- **Personvern:** data i EU og ingen trening (Gemini på Vertex AI, `beslutninger.md` 2026-10-28), demomodus uten nett, vilkårstekst før opplasting (FR-11), og databasefeil skjuler personopplysninger i loggen (#404).

## 6. Teknologiske implikasjoner

- **Kodekvalitet:** tester i hver story, gjennomgang av en egen KI-agent, og CI på hver pull request.
- **Standarder:** universell utforming med axe i ende-til-ende-testene. Silje testet tastatur og 200 % zoom (testplanen).

## Kjente begrensninger (til rapporten)

Samlet i kommentarene på #377:
- Demomodellen kjenner bare igjen definisjoner med «er» eller «is» (#391).
- Fritekst kan besvares med ett tegn før modellsvaret vises (#384).
- Semesterlinja viser bare månedene fra første forelesning til eksamen (#371).
- Ved 200 % zoom krever flashcardøkta mye rulling (#296).
- Formeltesten (SK-16) er kuttet (#300).
- Formler fra Gemini kan vises som LaTeX-kode i stedet for ferdig formel, funnet i repetisjonsøkta (#435).
- SK-18: «Neste å øve på» ble ikke prøvd ordentlig i repetisjonsøkta, fordi alt stoffet var øvd fra før. Semesterlinja virket som oversikt.
- Fra før: #252, #269, #273, #280, og engelske notater (`docs/kvalitet/README.md`).
