---
title: "Produktbrief: Studiekamerat"
status: final
created: 2026-09-24
updated: 2026-11-09
---

# Produktbrief: Studiekamerat

*Senere endringer står i [PRD-en](../../prds/prd-G91-vikvald-2026-11-09/prd.md), under «Endringer fra briefen» og de neste avsnittene.*

## Sammendrag

Studiekamerat er en norskspråklig webapp som hjelper studenter med å gjøre forelesningsfoiler og notater om til materiell de kan øve på: sammendrag med valgbart detaljnivå, nøkkelbegreper, flashcards, flervalgsquiz med valgbar vanskelighetsgrad og huskeregler. Alt innhold viser til kilden i materialet.

Mange studenter bruker eksamensperioden på å rydde i et semester med rotete notater og tynne foiler, i stedet for å repetere. Det er repetisjonen som gir læring. Studiekamerat følger studenten fra første forelesning. Stoffet legges inn fortløpende per emne og forelesning, slik at studenten går inn i eksamensperioden klar til å teste seg selv.

Studiekamerat er et soloprosjekt i IBE160 høsten 2026. Omfanget er bevisst holdt nøkternt, og kvaliteten skal ligge i gjennomføringen. Appen testes ved at jeg bruker den selv på markedsføring, med en simulert repetisjon, fordi jeg ikke har et emne dette semesteret der den passer å bruke.

## Problemet

Tre uker før eksamen sitter mange studenter med et semester med rotete notater, tynne forelesningsfoiler og opptak de knapt har fulgt med på. Før de kan begynne å repetere, må de først sette seg inn i stoffet på nytt. Tiden de skulle brukt på å lære, går med til å rydde.

Det finnes metoder som virker. Man kan skrive ryddige notater etter hver forelesning med fast struktur og fargekoder, lage huskeregler av forbokstaver og quizze hverandre i kollokviegrupper. Men de koster mye tid, og det er ekstra krevende når foreleserens egne notater er lite forklarende. Når studenten ikke har tid til å bearbeide hver forelesning, hoper stoffet seg opp. Forelesningen går på i bakgrunnen mens mobilen tar oppmerksomheten, og eksamensperioden blir en kamp for å ta igjen det tapte i stedet for å repetere.

Resultatet er for lite tid til repetisjon. Studenten ender med å lese det samme om igjen, noe som er en svak strategi, i stedet for å teste seg selv jevnlig gjennom semesteret.

## Løsningen

Studiekamerat er en norskspråklig webapp som følger studenten gjennom semesteret. Etter hver forelesning laster studenten opp foiler eller notater til riktig emne. Appen gjør stoffet om til materiell studenten kan jobbe aktivt med:

- **Sammendrag** med valgbart detaljnivå: kort, middels eller detaljert.
- **Nøkkelbegreper** med korte forklaringer.
- **Flashcards** der studenten må tenke ut svaret før kortet snus.
- **Quiz** med flervalg og valgbar vanskelighetsgrad, med forklaring etter hvert svar.
- **Huskeregler** for lister og modeller som må pugges, for eksempel en forkortelse av forbokstavene.

Alt generert innhold viser til kilden, altså hvilken fil og side det kommer fra, slik at studenten kan sjekke det og stole på det. Fordi stoffet legges inn fortløpende per forelesning, har studenten et ryddig og samlet grunnlag for repetisjon når eksamen nærmer seg. Tre uker før eksamen skal studenten repetere, ikke begynne på nytt.

Poenget er ikke at KI-en skal lære stoffet for studenten. Poenget er å fjerne ryddearbeidet, slik at tiden går til å teste seg selv. Det er det som faktisk gir læring. I både flashcards og quiz må studenten svare før fasiten vises.

## Hva gjør Studiekamerat annerledes

Det finnes allerede gode verktøy som lager sammendrag, flashcards og quiz fra dokumenter, blant annet Google NotebookLM, Quizlet og Knowt. Studiekamerat prøver ikke å slå dem på bredde. Studiekamerat skiller seg ut på fire punkter:

- **Bygd for semesteret, ikke bare for eksamensinnspurten.** Stoffet organiseres per emne og forelesning mens semesteret pågår. De generelle verktøyene er laget for å behandle ett og ett dokument.
- **Huskeregler.** Ingen av verktøyene jeg har sett på, lager huskeregler. Metoden har fungert godt for meg når jeg har pugget modeller og lister.
- **Norsk fra grunnen av.** Grensesnittet og det genererte innholdet er på norsk, og norske fagbegreper står sammen med de engelske der pensum blander språkene.
- **Kilder på alt.** Hvert kort og hvert spørsmål viser hvor i materialet det kommer fra. Det gjør det mulig for studenten å oppdage feil i det KI-en har laget.

Studiekamerat har ingen teknisk fordel som andre ikke kan kopiere. Styrken ligger i at Studiekamerat er tilpasset én konkret studiehverdag.

## Visjon

Etter IBE160 kan Studiekamerat vokse til å dekke flere emner og flere studenter på HiMolde, med spaced repetition og deling i kollokviegrupper. I dette prosjektet er visjonen kun en retning, ikke noe som skal bygges.

## Hvem er det for

**Primærbruker:** en student i høyere utdanning i Norge med et teoritungt emne, der forelesningsfoilene er for tynne til å lese alene. Studenten lærer lite av å bare høre på foreleseren og mister lett oversikten i løpet av semesteret. Studenten vet at det å teste seg selv og repetere virker, men har ikke tid til å lage materialet selv.

Suksess for denne studenten er å gå inn i eksamensperioden med oversikt over stoffet og bruke den tiden på repetisjon. I første omgang er brukerne studenter ved HiMolde med norsk som hovedspråk.

## Suksesskriterier

Jeg tester Studiekamerat på markedsføring, der jeg kan vurdere innholdet faglig, og gjør en mindre test på økonomifag for å se hvordan formler håndteres. Jeg har ikke et emne dette semesteret der appen passer å bruke, fordi ingen av dem krever mye pugging. Testen bruker derfor egne notater, der kopiert innhold fra foiler og lærebøker er fjernet, og åpent lisensiert materiale. Forelesningsfoiler brukes ikke som testmateriale. Det er appen som måles, ikke meg. Testen viser ikke om appen hjelper en student som faktisk forbereder seg til eksamen, fordi repetisjonen er simulert.

**I bruk (simulert repetisjon)**
- Stoffet i testemnet legges inn forelesning for forelesning, slik en student ville gjort gjennom et semester.
- Jeg gjennomfører en repetisjonsøkt med flashcards, quiz og huskeregler, som om det var før en eksamen.
- En kort egenrefleksjon vurderer om appen ga oversikt over stoffet: hva som hjalp, og hva som manglet.

**For kvaliteten**
- En stikkprøve av generert innhold sjekkes mot kildene, og feilene registreres: 50 flashcards, med mål om under 5 % faglige feil.
- Kildehenvisningene peker på riktig fil og side.

**Funksjonelle kriterier (testbare)**
- En bruker ser bare sine egne emner og forelesninger etter innlogging.
- En opplastet PDF gir flashcards der hvert kort har et kildehenvist sidetall som finnes i den opplastede filen.
- Quizen viser forklaring først etter at studenten har svart, ikke før.
- Et flashcard kan redigeres eller slettes av brukeren som opprettet det.
- Appen starter lokalt etter oppskriften i README, med en testbruker og eksempelmateriale, uten at sensor trenger egne API-nøkler eller betalte kontoer.

**For IBE160**
- Målet er at appen er ferdig **5. desember**, slik at det er tid til den egne rapporten, som teller 30 % av karakteren. Dette er et mål, ikke et krav.
- Må ha-funksjonene (1–5) og det som er med av bør ha-funksjonene, virker og kan kjøres lokalt etter README innen innleveringsfristen **15. desember 2026**. Publisert webapp er en bonus, ikke et krav.
- Bruken av KI i utviklingen er dokumentert, slik emnet krever.

## Omfang (MVP)

MVP står for *minimum viable product*: den minste versjonen av appen som er nyttig å bruke. Rammer: én utvikler og tre måneder (IBE160, høsten 2026). Omfanget skal være håndterbart. Kvaliteten skal ligge i gjennomføringen, ikke i antall funksjoner.

**Med i MVP.** Listen er foreløpig og finjusteres i PRD-en. Den følger oppgaveteksten, pluss huskeregler. Punktene står i den rekkefølgen de bygges, slik at det som står sist, er det første som kuttes hvis tiden blir knapp.

*Må ha (1–5), den minste versjonen som er nyttig å bruke:*
1. Norsk grensesnitt og norsk generert innhold. Dette gjelder hele appen.
2. Innlogging, fordi brukerens materiale lagres.
3. Emner og forelesninger: opprette emne og laste opp PDF eller tekst per forelesning.
4. Flashcards med kildehenvisning. Studenten må svare før fasiten vises.
5. Flervalgsquiz med valgbar vanskelighetsgrad og forklaring.

*Bør ha (6–8), legges til hvis tiden strekker til etter at 1–5 er ferdig og stabilt:*
6. Huskeregler: KI-en foreslår måter å huske lister og modeller på, for eksempel forkortelser av forbokstaver.
7. Nøkkelbegreper.
8. Sammendrag med valgbart detaljnivå.

**Utvidelser hvis tiden strekker til**
- **Første utvidelse:** quiz med fritekstsvar og tilbakemelding fra KI-en. Det er vanskeligere enn flervalg og ligner mer på en eksamen.
- Spaced repetition, der appen velger hvilke kort som skal øves i dag.

**Utenfor**
- Transkribering av lyd- og videoopptak.
- Deling og quizzing mellom studenter.
- Mobilapp.
- Integrasjon med Canvas.
- Tolkning av tabeller og figurer. Bilde av siden brukes bare for å få med formler som mangler i teksten.

## Risiko og åpne spørsmål

- **Feil i generert innhold.** En studie fra 2025 fant feil i omtrent 5 % av KI-genererte flashcards. Tiltaket er at alt innhold viser til kilden, og at studenten kan redigere eller slette kort.
- **Opphavsrett.** Kopinor-avtalen tillater foreløpig ikke at kurslitteratur lastes opp i KI-verktøy, og foilene tilhører foreleseren. MVP-en skal derfor tydelig si at brukeren er ansvarlig for eget materiale, og være ment for egne notater og materiale brukeren har rett til å bruke. Dette ser ut til å være godt nok for et skoleprosjekt. Faglæreren bekreftet 2026-11-09 at vilkårstekst er greit, og at appen ikke er ansvarlig for det brukeren laster opp.
- **Personvern og valg av LLM-leverandør.** HiMoldes KI-retningslinjer og GDPR krever at innhold ikke brukes til å trene modeller, og at data helst lagres i EU/EØS. Dette valget påvirker også kostnad og kjørbarhet, og tas derfor tidlig i arkitekturen, ikke utsettes til implementasjon. Researchen fra 2026-10-28 ([rapport](../../research/technical-valg-av-sprakmodell-og-demomodus-2026-10-28/research.md)) gir dette utgangspunktet:
  - **Hovedvalg:** Gemini Flash på Vertex AI via EU-endepunktet `eu`, med mellomlagring slått av. Test 2026-11-05: `eu` svarte for flest modeller, `europe-west3` bare for `gemini-3.5-flash`, og `europe-west4` for ingen av de testede. Google trener ikke på dataene, men kan logge prompts for å oppdage misbruk. Dette må vurderes opp mot personvernkravene. Google Clouds prøveperiode gir $300 i 90 dager, men krever kredittkort.
  - **Azure OpenAI forsøkt og forkastet:** Azure for Students tillater bare noen EU-regioner, og abonnementet har ikke kvote for deployeringer som holder data i EU. Søknad om kvote ble avslått 2026-10-28. Global Standard brukes ikke, fordi data da kan behandles utenfor EU.
  - **Faller bort:** Anthropics eget API, Gemini via AI Studio og Sikt KI, fordi de ikke oppfyller kravene til EU/EØS eller ikke har API.
  - **Kostnad:** under $1 per semester. Prisen avgjør derfor ikke valget.
  - **Før valget låses:** test kvaliteten på norsk med åpent materiale. Vertex AI ble satt opp 2026-11-05.
- **Demomodus.** MVP-en skal ha en demomodus der appen kan kjøres og testes uten min egen API-nøkkel, slik at sensor kan starte appen lokalt etter README. Demomodusen består av ferdiglaget eksempelinnhold og en mock-modell som gir faste svar. Da trengs verken nøkkel, konto eller internett, og mock-modellen kan også brukes i de automatiske testene. Appen bygges slik at leverandøren kan byttes med én innstilling (mock, lokal modell eller skytjeneste). En lokal modell via Ollama kan være et valgfritt tillegg, men er svakere på norsk.
- **For passiv bruk.** KI-sammendrag kan gjøre studenten mer passiv. Tiltaket er at flashcards og quiz krever svar før fasiten vises. Å bare lese sammendrag er ikke hovedbruken.
- **Omfang og tid.** Prosjektet har én utvikler, og både appen og rapporten skal leveres 15. desember 2026. Prosjektet er vurdert som enkelt, så karakteren avhenger særlig av design, testing, dokumentert prosess og en README som virker. Når tiden blir knapp, kuttes derfor funksjoner før kvalitet. Utvidelsene må vente til MVP-en er ferdig og fungerer. Planen er:
  - **5.–12. november:** Kort test av huskeregler og quiz, teknologistakk, PRD, designskisser og arkitektur.
  - **13.–27. november:** Epics og stories, deretter må ha-funksjonene (1–5) og demomodus, med tester underveis. Virker ikke hovedflyten 27. november, kuttes bør ha-funksjonene.
  - **28. november–5. desember:** Huskeregler, og nøkkelbegreper og sammendrag bare hvis tiden strekker til. Deretter design, universell utforming, simulert repetisjon, stikkprøve, feilretting og README testet fra en ren klone. Etter 5. desember rettes bare feil som stopper appen.
  - **6.–13. desember:** Rapporten.
  - **14.–15. desember:** Buffer og innlevering.
- **Formler og figurer.** Tekniske emner har ofte mange formler og diagrammer, og tolkning av figurer er utenfor MVP. En test 2026-11-05 viste at formler tegnet som vektorgrafikk forsvinner når bare teksten leses, men at de ble lest riktig fra bilde av siden. Bestemt: MVP-en bruker teksten som standard, og sender bilde av siden når siden ser ut til å ha formler som ikke er med i teksten. Reglene for å oppdage slike sider må testes.
- **Åpne beslutninger fra oppgaveteksten** tas i PRD-en og arkitekturen: valg av LLM og konfidensnivå, lokal behandling eller sky, og hvor detaljerte sammendragene skal være. Valg av LLM og lokal behandling eller sky er researchet (se over); den endelige beslutningen tas i arkitekturen.
- **Ryddighet i repoet.** API-nøkler og andre hemmeligheter skal ligge i `.env`, utenfor Git. Foiler og kurslitteratur jeg ikke har rettigheter til, skal ikke legges i det offentlige repoet; testdata skal være egne notater eller fritt tilgjengelig materiale.
