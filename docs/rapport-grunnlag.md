# Grunnlag for refleksjonsrapporten

Eksempler og tall fra repoet, ordnet etter kapitlene i malen for refleksjonsrapporten. Rapporten leveres som egen fil og ligger ikke i repoet. Samlet av KI 06.12.2026 fra KI-sporet, loggene og GitHub. Det er et oppslagsverk, ikke rapporttekst: Silje velger eksemplene og skriver rapporten selv. Tallene er oppdatert 08.12.2026.

## Målet med appen

Silje sa det slik 08.12.2026, ordrett:

> målet med appen er at man skal kunne laste opp forelesninger etter hver forelesning, slik at man får øvd gjennom hele semesteret og ikke bare lastet opp alt rett før eksamen. det er poenget med at det er lagd for semesteret. semesterlinja øverst er bare en oversikt som viser hvor lenge det er igjen til eksamen

## Tall om prosjektet

| Hva | Tall | Kilde |
| --- | --- | --- |
| Commits på `main` | 1124 | `git rev-list --count main` |
| Flettede pull requests | 124 | GitHub |
| Issues totalt | 317, av dem 248 kanttilfeller KI avgjorde selv. 2 er åpne | GitHub, etiketten `kanttilfelle` |
| Epics og stories | 9 epics, 43 stories | `_bmad-output/planning-artifacts/epics.md` |
| Tester | 1069 backend, 1119 frontend, 217 ende-til-ende | Kjøringene 06.12.2026, backend og frontend kjørt på nytt 08.12.2026 (se `testplan.md`) |
| Rader i KI-sporet | 90 prompts, 469 beslutninger, 236 korrigeringer | `docs/ki-prosess/` |
| Korrigeringer funnet av Silje | 27 av 236, av dem 2 sammen med KI. Resten ble funnet av KI selv, ofte en egen KI-agent som gikk gjennom arbeidet, eller av testene og tillatelsene i Claude Code | `korrigeringer.md`, kolonnen «Hvem oppdaget det» |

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
- De fleste feilene ble fanget uten Silje: 209 av 236 korrigeringer ble funnet av KI, testene eller tillatelsene, ofte av en egen KI-agent som gikk gjennom arbeidet.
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

## Punkter som må forklares i rapporten

Satt opp 08.12 etter en gjennomgang av prosjektet mot sensorveiledningen for del 1. Rapporten har en egen veiledning, så punktene må fordeles på kapitlene etter den.

**Prosessen**

1. **Fordelingen av commits.** Briefen ble laget til fristen i september, så var det teori i oktober, og deretter kom PRD, tilbakemelding og bygging (se 2.4).
2. **Den automatiske kjøringen.** Faglæreren brukte `/goal` til å bygge hele eksempelprosjektet, og den samme arbeidsmåten ble valgt her. Forklar hvordan den ble styrt: instruksen i `autonom-kjoring.md`, én story om gangen, og KI-gjennomgang og tester per story. Epic 1 ble godkjent før kjøringen fortsatte, og epic 2–9 ble gjennomgått etterpå. Si også hva du ville gjort annerledes, for eksempel å gå gjennom hver epic før neste startet.
3. **Siljes rolle når KI skrev koden.** Krav, beslutninger, testing og godkjenning. Forklar at 27 av 236 korrigeringer ble funnet av Silje: de fleste fant KI-gjennomgåerne, men Siljes var ofte de viktigste, for eksempel OpenStax, Wikipedia, semesterlinja og kortkvaliteten.
4. **Hvorfor pull requestene ikke har kommentarer.** Én person i gruppa. Gjennomgangen ble ført i spesifikasjonene og i issues (se «Kodegjennomgang» i `docs/testplan.md`).
5. **Hvorfor fullstendige KI-økter ikke ligger i repoet.** Repoet er offentlig. Promptene er valgt ut og gjengitt ordrett.
6. **Hvordan BMAD ble brukt.** Kjeden fra brief til PRD, UX, arkitektur og epics, hva faglærerens tilbakemelding endret, og at dokumentene ble oppdatert underveis.
7. **Avvik fra `technology.md`,** med begrunnelse.
8. **Kodestoppen 07.12** og hvorfor den ble valgt.

**Funksjonaliteten**

9. **Endringer fra briefen:** bare PDF, huskeregler som modellkort, fritekst med selvvurdering, ett detaljnivå i sammendraget og ingen publisering (PRD, «Endringer fra briefen»).
10. **Det som ikke er bygd:** KI-tilbakemelding på fritekst, spaced repetition og mobil.
11. **SK-15 er ikke nådd.** Det riktige svaret er det lengste i 5 av 10.
12. **LaTeX-formler** vises som kode (#435).
13. **Kilder på quiz og overskrifter:** to spørsmål med feil kilde, og SK-17 på 91 %.
14. **Hovedideen er ikke prøvd i praksis.** Å laste opp etter hver forelesning og bruke «Neste å øve på» gjennom et helt semester er ikke testet. Det er naturlig videre arbeid.
15. **Demomodus og Gemini.** Hvorfor appen har en demomodell, og at kvaliteten bare kan vurderes med Gemini.
16. **Modellvalget:** `gemini-3.5-flash`, data i EU, tenkenivå `low` og ventetid. Grensen for lengden på svaret ble nådd én gang (OutputTokenLimitExceeded).
17. **Opphavsrett:** ingen foiler, OpenStax tatt ut, LibreTexts og egne notater brukt.
18. **Personvern:** personvernerklæringen, data i EU og sletting av konto.

**Testingen**

19. **Hvordan Silje vet at testene KI skrev, tester noe meningsfullt:** testplanen, og begrensningen «testen måler navn, ikke innhold».
20. **Silje vurderte stikkprøven selv,** fordi KI ikke skal vurdere innhold KI har laget.
21. **Fem backendtester feiler med `.env` for Gemini.** Det skyldes testene, ikke appen. Det er dokumentert i README og ikke rettet på grunn av kodestoppen.
22. **Testet bare på macOS** (Chrome, Safari og Edge), ikke på Windows eller Linux.

**Koden og repoet**

23. **Ingen linter.** Noe som burde vært satt opp fra starten.
24. **Hvordan Silje sikrer at koden henger sammen uten å lese kode selv:** arkitekturdokumentet og gjennomgangene.
25. **Prosjekt-ID-en i historikken** fra testskriptet 05.11. Den er ikke en hemmelighet, og historikken er bevisst ikke skrevet om.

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
