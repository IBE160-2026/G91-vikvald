# Viktige prompts

Nyeste først. Brukt med Claude Code. Prompts skrevet før 2026-11-05 er hentet tilbake fra øktene.

## 2026-12-10: Utkast til de upersonlige delene av refleksjonsrapporten

> oversikt over prosjektet kan ai gjøre

> er det noen andre deler som ikke er personlige og handler om mine tanker og opplevelser?

**Resultat:** KI delte malen i deler som kan skrives fra fakta, deler som er delvis personlige, og deler jeg skriver selv. KI skrev utkast til de faktabaserte delene, ett avsnitt om gangen, og satte dem inn i rapportfila utenfor repoet etter at jeg sa ja. To påstander ble rettet før de ble satt inn (se `korrigeringer.md`). Jeg skal skrive om utkastene.

## 2026-12-09: Refleksjonsrapporten leveres utenfor repoet

> har forelesning nå i faget, refleksjonsrapporten skal levers som md fil og ikke inn i repoet

> fjern malen fra repoet

**Resultat:** KI foreslo å fjerne malen og la rapportgrunnlaget bli liggende. Malen er kopiert til skrivebordet og fjernet fra repoet (`86e3867`).

## 2026-12-09: Er nøklene til appen dokumentert, og er det forståelig?

> er det dokumentert hva slags api nøkler man trenger for å kjøre appen lokalt?

> er det forståelig?

> gjør det enkelt for sensor å forstå

**Resultat:** Demomodus trenger ingen nøkler, og det sto tydelig i README. Gemini-avsnittet sa ikke rett ut at det ikke trengs API-nøkkel, sa ikke at det koster penger, og var uklart om steg 2 måtte gjøres. README og `.env.example` ble rettet med enkelt språk (`bc8d297`).

## 2026-12-08: Har KI lest sensorveiledningen?

> har du lest sensorveiledning eller bare tips til tema?

**Resultat:** KI hadde bare lest oppsummeringen. Silje la sensorveiledningen på skrivebordet, og KI leste den. Det rettet anslaget for kodekvalitet og viste tre mangler i README, som ble lagt inn (`9acc5ea`).

## 2026-12-08: Er appen klar til innlevering?

> dersom refleksjonsrapporten ikke hadde vært en del av oppgaven, hadde det vært 100% klart til innlevering?

**Resultat:** KI sjekket repoet mot vurderingskriteriene og fant at 16 rader i resultatkolonnen i testplanen var tomme, og at denne fila ikke var oppdatert siden 26.11. Testene ble kjørt, og testplanen fikk resultatene (branchen `docs/testplan-resultater`).

## 2026-12-08: Hvem vurderer dekningen av overskriftene (SK-17)?

> kan du gjøre det eller er noe jeg må gjøre?

**Resultat:** KI svarte at vurderingen må gjøres av Silje, etter beslutningen 2026-11-13 om at KI ikke vurderer innhold laget av KI. KI laget avkrysningslister, og Silje krysset av selv. Se [`docs/kvalitet/sk17-overskrifter.csv`](../kvalitet/sk17-overskrifter.csv) og PR #434.

## 2026-12-07: Er PRD-endringene i tråd med faglærer?

> er dette i tråd med tilbakemeldinger fra faglærer?

**Resultat:** KI hadde ikke sjekket forslaget til PRD-endringer mot faglærers tilbakemeldinger. Etter spørsmålet ble forslaget justert på tre punkter (Edge/Safari, hva 25 kort betyr, «sensor» i kravene). Se `korrigeringer.md` 2026-12-07 og `fb90b12`.

## 2026-12-04: Karakteranslag uten rapporten

> hvilken karakter ville du gitt hvis du ser bort i fra rapporten og hvor er de største forbedringspotensialene?

**Resultat:** KI vurderte repoet mot sensorveiledningen og ga B med A innen rekkevidde, med forbehold om at KI har laget mye selv og ikke er nøytral. De største forbedringene var å vise egen kontroll, rydde i issues (#379), gjøre stikkprøven (#299) og prøve README fra en ren kopi (#290). Det styrte prioriteringen de siste dagene.

## 2026-12-04: Faglig vurdering av kort fra Gemini

> kort 1, selektiv erindring er ikke så mye brukt i markedsføring, kort 12 Perseptjon er feil, kort 14 ville brukt selfideal og ikke ideelt selv

**Resultat:** Tre av 19 kort hadde feil eller uvanlige fagord. Instruksene til Gemini fikk et punkt til om etablerte norske fagbegreper (#385, #386, PR #406).

## 2026-12-03: Demomodellen forstår bare «er»-setninger

> men det er en stor svakhet hvis den bare forstår setninger med "er"

**Resultat:** Ført som kjent begrensning (#391), fordi demomodellen bare skal vise at funksjonene virker. Se `beslutninger.md` 2026-12-06.

## 2026-12-02: Fagbegrep i quizen

> quizen bruker ordet klassisk kondisjonering istedet for klassisk betinging

**Resultat:** Instruksene til Gemini ble strammet inn for norske fagbegreper og svarlengde (#385, #386, PR #406).

## 2026-12-02: Fritekst med én bokstav

> bør man kunne bare skrive en bokstav? det gjør det letter å bare svare en bokstav for å få svart uten å egt må svare

**Resultat:** Ført som kjent begrensning (#384). Se `beslutninger.md` 2026-12-06.

## 2026-12-02: Hvem tester det KI har laget?

> hvordan sikre at ki ikke tester seg selv om det sto om i tilbakemelding

> gjelder at ki tester seg selv hele appen eller bare den faglige testen?

**Resultat:** KI fant spørsmålet i tilbakemeldingen på PRD-en (SK-13) og forklarte skillet: den faglige vurderingen gjør Silje alene, mens resten av appen testes med automatiske tester som Silje godkjenner kravene til og prøver selv. Det ble fulgt i stikkprøven 08.12 (PR #434).

## 2026-12-02: Avviste Wikipedia som kilde

> wikipedia er ikke pålitelig kilde

**Resultat:** KI var enig og lette etter en åpen lærebok i markedsføring i stedet. Testmaterialet ble *Principles of Marketing* (LibreTexts, CC BY-NC-SA 3.0). Se #387 og `0789ddd`.

## 2026-11-30: Er det som er bygd i tråd med briefen?

> er det som er bygd i tråd med productbrief?

**Resultat:** Må ha 1–5, bør ha 6–8 og første utvidelse var bygd, og avvikene var begrunnet i PRD-en. Kontrollene briefen lover var ikke gjort, og ble issue #378 (fullført 08.12, PR #436).

## 2026-11-26: Brukerreisetestene utvidet etter epic 9

En subagent i den autonome kjøringen utvidet brukerreisetestene etter epic 9, slik avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) sier. Oppdraget var steg 11 i flyt 1 («Lag sammendrag» og sammendragssiden med kilde på hvert punkt), å sjekke om andre steg nevner sammendrag, og at alle stegene i alle fire flytene står som testet.

**Resultat:** branchen `brukerreiser/epic-9`, testene i [`frontend/e2e/brukerreiser/`](../../frontend/e2e/brukerreiser/) og oversikten i [brukerreiser.md](../testing/brukerreiser.md).

## 2026-11-26: Story 9.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `9-2-les-sammendraget-og-lag-et-nytt`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-9-2-les-sammendraget-og-lag-et-nytt.md), branchen `story/9-2` og kanttilfellene #360–#364.

## 2026-11-26: Story 9.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `9-1-lag-sammendrag-av-en-forelesning`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-9-1-lag-sammendrag-av-en-forelesning.md), branchen `story/9-1` og kanttilfellene #352–#358.

## 2026-11-26: Brukerreisetestene utvidet etter epic 8

En subagent i den autonome kjøringen utvidet brukerreisetestene etter epic 8, slik avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) sier. Oppdraget var steg 5–7 i flyt 2 (fritekst) og årsaken til de ustabile testene i #343.

**Resultat:** branchen `brukerreiser/epic-8`, testene i [`frontend/e2e/brukerreiser/`](../../frontend/e2e/brukerreiser/) og oversikten i [brukerreiser.md](../testing/brukerreiser.md).

## 2026-11-25: Story 8.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `8-3-fritekst-for-hele-emnet-og-slett-dårlige-spørsmål`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-8-3-fritekst-for-hele-emnet-og-slett-darlige-sporsmal.md), branchen `story/8-3` og kanttilfellene #344–#347.

## 2026-11-25: Story 8.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `8-2-øv-på-fritekst-og-vurder-deg-selv`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-8-2-ov-pa-fritekst-og-vurder-deg-selv.md), branchen `story/8-2` og kanttilfellene #336–#341.

## 2026-11-25: Story 8.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `8-1-lag-fritekstspørsmål`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-8-1-lag-fritekstsporsmal.md), branchen `story/8-1` og kanttilfellene #329–#334.

## 2026-11-25: Brukerreisetestene utvidet etter epic 7

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 7 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** flyt 2 har fått steg 4 med modellkortet «Forklar AIDA-modellen» midt i flashcard-økten og «Endre huskeregel», og modellkortet er talt med i tellingene og i økten for hele emnet. Oversikten [brukerreiser.md](../testing/brukerreiser.md) viser status for hvert steg. Commit `04eee4a`, `2f86241`.

## 2026-11-25: Story 7.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `7-2-øv-på-modellkort-og-endre-huskeregelen`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-7-2-oev-paa-modellkort-og-endre-huskeregelen.md), branchen `story/7-2` og kanttilfellene #320–#324.

## 2026-11-25: Story 7.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `7-1-lag-modellkort-fra-en-forelesning`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-7-1-lag-modellkort-fra-en-forelesning.md), PR-en for `story/7-1` og kanttilfellene #312–#317.

## 2026-11-23: Brukerreisetestene utvidet etter epic 6

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 6 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** flyt 2 har fått feilveien «Inneholder formel – sjekk mot kilden» (formelmerket fra story 6.3), og steg 2 og 3 sjekker at bare innhold fra formelsiden er merket. Oversikten [brukerreiser.md](../testing/brukerreiser.md) viser status for hvert steg. Commit `4a6ba32`, `75a0149`, `7e013ef`.

## 2026-11-23: Story 6.6 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `6-6-gjør-den-avsluttende-kontrollen-av-universell-utforming-skje`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-6-6-gjoer-den-avsluttende-kontrollen-av-universell-utforming-skjerm-nettlesere-og-kvalitet.md), [testplanen](../testplan.md), [kvalitetsmalen](../kvalitet/README.md), PR-en for `story/6-6`, kanttilfellene #301–#308 og Siljes kontroller #295–#300.

## 2026-11-23: Story 6.5 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `6-5-fullfør-readme-legg-til-lisens-og-vis-testdekningen`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-6-5-fullfoer-readme-legg-til-lisens-og-vis-testdekningen.md), [testplanen](../testplan.md), PR-en for `story/6-5`, kanttilfellene #291–#293 og det åpne punktet #290.

## 2026-11-23: Story 6.4 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `6-4-lag-testbruker-og-eksempelemne-med-eksempelnotater`.

**KI-laget innhold som skal erstattes:** de tre eksempelnotatene i `backend/app/seed/notater/` (markedsmiksen, segmentering, AIDA) er skrevet av KI som plassholdere og merket «PLASSHOLDER – skrives av Silje». De er ikke Siljes egne notater og er ikke lest faglig. Silje skriver eller godkjenner de endelige notatene (#13).

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-6-4-lag-testbruker-og-eksempelemne-med-eksempelnotater.md), PR-en for `story/6-4` og kanttilfellene #285–#288.

## 2026-11-23: Story 6.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `6-3-send-sider-med-formler-som-bilde-og-merk-innholdet-kan-kutte`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-6-3-send-sider-med-formler-som-bilde-og-merk-innholdet.md), PR-en for `story/6-3`, kanttilfellene #279–#283 og det åpne punktet #278.

## 2026-11-23: Story 6.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `6-2-fastsett-instruksene-til-modellen-for-flashcards-og-quiz`. Instruksene til modellen er en del av koden, i `backend/app/modules/generation/instructions/`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-6-2-fastsett-instruksene-til-modellen-for-flashcards-og-quiz.md), PR-en for `story/6-2`, kanttilfellene #273–#275 og det åpne punktet #276.

## 2026-11-23: Story 6.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `6-1-koble-gemini-på-vertex-ai-inn-bak-språkmodellporten`. Hensikten til `bmad-build-auto` var «Story 6.1 fra `_bmad-output/planning-artifacts/epics.md`: Koble Gemini på Vertex AI inn bak språkmodellporten».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-6-1-koble-gemini-paa-vertex-ai-inn-bak-spraakmodellporten.md), PR-en for `story/6-1`, kanttilfellene #267–#271.

## 2026-11-23: Brukerreisetestene utvidet etter epic 5

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 5 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** flyt 1 har fått semesterlinja og emnekortet på forsiden (steg 2) og «Øvd» i sidemenyen. Flyt 2 har fått «fire av åtte øvd» og tiden til eksamen på forsiden (steg 1), status «Øvd» og tellinger i forelesningstabellen og SISTE ØKT (steg 2–3). Oversikten [brukerreiser.md](../testing/brukerreiser.md) viser status for hvert steg. Commit `9503d54`, `345c9dc`, `cfa5560`.

## 2026-11-23: Story 5.5 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `5-5-vis-semesterlinja-på-forsiden-emnesiden-og-forelesningssiden`. Hensikten til `bmad-build-auto` var «Story 5.5 fra `_bmad-output/planning-artifacts/epics.md`: Vis semesterlinja på forsiden, emnesiden og forelesningssiden». Kjøringen stoppet på lite diskplass, og en ny subagent gjorde ferdig testene, skjermbildene, sporet og PR-en.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-5-vis-semesterlinja-paa-forsiden-emnesiden-og-forelesningssiden.md), PR-en for `story/5-5`, kanttilfellene #257–#263.

## 2026-11-22: Story 5.4 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `5-4-vis-emnekort-med-neste-å-øve-på-på-forsiden`. Hensikten til `bmad-build-auto` var «Story 5.4 fra `_bmad-output/planning-artifacts/epics.md`: Vis emnekort med «Neste å øve på» på forsiden».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-4-vis-emnekort-med-neste-aa-oeve-paa-paa-forsiden.md), PR-en for `story/5-4`, kanttilfellene #247–#254.

## 2026-11-22: Story 5.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `5-3-vis-eksamen-04-12-om-3-uker-4-av-8-forelesninger-øvd-på-fors`. Hensikten til `bmad-build-auto` var «Story 5.3 fra `_bmad-output/planning-artifacts/epics.md`: Vis «Eksamen 04.12, om 3 uker · 4 av 8 forelesninger øvd» på forsiden og emnesiden».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-3-vis-eksamen-og-antall-oevde-forelesninger.md), PR-en for `story/5-3`, kanttilfellene #242–#245.

## 2026-11-22: Story 5.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `5-2-vis-tellinger-og-øvd-03-11-i-forelesningstabellen-kan-kuttes`. Hensikten til `bmad-build-auto` var «Story 5.2 fra `_bmad-output/planning-artifacts/epics.md`: Vis tellinger og «Øvd 03.11» i forelesningstabellen».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-2-vis-tellinger-og-oevd-i-forelesningstabellen.md), PR-en for `story/5-2`, kanttilfellene #238–#240.

## 2026-11-22: Story 5.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `5-1-regn-ut-øvd-ett-sted-og-vis-det-i-sidemenyen-og-siste-økt`. Hensikten til `bmad-build-auto` var «Story 5.1 fra `_bmad-output/planning-artifacts/epics.md`: Regn ut «øvd» ett sted og vis det i sidemenyen og SISTE ØKT». Orkestratoren la til konteksten om øktdataene, AR-9, klokketesten (#186), `position`-kolonnen og sidemenyen.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-5-1-regn-ut-oevd-ett-sted-og-vis-det-i-sidemenyen-og-siste-oekt.md), PR-en for `story/5-1`, kanttilfellene #233–#236.

## 2026-11-22: Brukerreisetestene utvidet etter epic 4

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 4 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** flyt 1 har fått «Lag quiz», øvingen mens quizen lages, quizøkten og resultatsiden (steg 6, 7, 9 og 10). Flyt 2 har fått quiz på hele emnet og feilveien for å slette et dårlig spørsmål. Flyt 3 har fått quizspørsmål i tellingene, så bare modellkort gjenstår (#131). Oversikten [brukerreiser.md](../testing/brukerreiser.md) viser status for hvert steg.

## 2026-11-22: Story 4.5 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `4-5-slett-et-dårlig-spørsmål-under-quizen`. Hensikten til `bmad-build-auto` var «Story 4.5 fra `_bmad-output/planning-artifacts/epics.md`: Slett et dårlig spørsmål under quizen». Orkestratoren la til konteksten om sletting i økten fra 3.7, quiz fra 4.1–4.4 og regelen om at sorteringsfunn ikke utsettes (#224).

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-4-5-slett-et-darlig-sporsmal-under-quizen.md), PR-en for `story/4-5`, kanttilfellene #226–#229.

## 2026-11-22: Retting av ustabil test etter story 4.4 (#224)

Orkestratoren stoppet den autonome kjøringen da en test fra story 4.4 var ustabil på `main`, og Silje godkjente rettingen. En subagent fikk i oppgave å gjenskape feilen, rette ruten (ikke testen) med en fast siste sorteringsnøkkel, sjekke de tilsvarende rutene for flashcards og quiz, bevise rekkefølgen med en ny test og kjøre testfila minst 20 ganger.

**Resultat:** kolonnen `position` og felles tidspunkt per lagring (`7e03e8b`, `8fcf3c9`), PR-en for `fix/224-fast-sortering`, issue #224.

## 2026-11-22: Story 4.4 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `4-4-ta-quiz-på-hele-emnet`. Hensikten til `bmad-build-auto` var «Story 4.4 fra `_bmad-output/planning-artifacts/epics.md`: Ta quiz på hele emnet». Orkestratoren la til konteksten om quiz fra 4.1–4.3 og øving på hele emnet fra 3.6, og ba om årsaken til den ustabile `erstatt.spec.ts`.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-4-4-ta-quiz-paa-hele-emnet.md), PR-en for `story/4-4`, kanttilfellene #219–#222.

## 2026-11-22: Story 4.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `4-3-se-poengsum-og-feilsvar-etter-quizen`. Hensikten til `bmad-build-auto` var «Story 4.3 fra `_bmad-output/planning-artifacts/epics.md`: Se poengsum og feilsvar etter quizen». Orkestratoren la til konteksten om resultatet fra 4.2 (#206, #212) og flashcard-resultatet fra 3.5 (#171).

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-4-3-se-poengsum-og-feilsvar-etter-quizen.md), PR-en for `story/4-3`, kanttilfellene #214–#217.

## 2026-11-22: Story 4.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `4-2-ta-quiz-på-en-forelesning`. Hensikten til `bmad-build-auto` var «Story 4.2 fra `_bmad-output/planning-artifacts/epics.md`: Ta quiz på en forelesning». Orkestratoren la til konteksten om øktrammen fra epic 3, grensen mot story 4.3 og #201.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-4-2-ta-quiz-paa-en-forelesning.md), PR-en for `story/4-2`, kanttilfellene #206–#212.

## 2026-11-22: Story 4.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `4-1-lag-quizspørsmål-fra-en-forelesning`. Hensikten til `bmad-build-auto` var «Story 4.1 fra `_bmad-output/planning-artifacts/epics.md`: Lag quizspørsmål fra en forelesning». Orkestratoren la til konteksten om registeret fra epic 3, slettevakten og unntaket for teksten i flyt 3 og 4.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-4-1-lag-quizsporsmal-fra-en-forelesning.md), PR-en for `story/4-1`, kanttilfellene #197–#204.

## 2026-11-22: Brukerreisetestene utvidet etter epic 3

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 3 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** flyt 1 har fått «Lag flashcards», øvingen og resultatet, og feilveiene for færre kort og feilet generering. Flyt 2 har fått øving på hele emnet og i forelesningen, og feilveiene for å rette og slette kort og avslutte med Esc. Flyt 3 har fått flashcards i tellingene. Oversikten [brukerreiser.md](../testing/brukerreiser.md) viser status for hvert steg.

## 2026-11-22: Story 3.7 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-7-rett-og-slett-kort-og-se-hva-som-slettes`. Hensikten til `bmad-build-auto` var «Story 3.7 fra `_bmad-output/planning-artifacts/epics.md`: Rett og slett kort, og se hva som slettes». Orkestratoren la til konteksten om registeret (#134) og unntaket for brukerreisetesten i flyt 4.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-7-rett-og-slett-kort-og-se-hva-som-slettes.md), PR-en for `story/3-7`, kanttilfellene #188–#193.

## 2026-11-22: Story 3.6 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-6-øv-på-flashcards-fra-hele-emnet`. Hensikten til `bmad-build-auto` var «Story 3.6 fra `_bmad-output/planning-artifacts/epics.md`: Øv på flashcards fra hele emnet».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-6-oev-paa-flashcards-fra-hele-emnet.md), PR-en for `story/3-6`, kanttilfellene #180–#186.

## 2026-11-22: Story 3.5 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-5-lagre-økten-og-se-resultatet`. Hensikten til `bmad-build-auto` var «Story 3.5 fra `_bmad-output/planning-artifacts/epics.md`: Lagre økten og se resultatet». Kjøringen ble avbrutt av ukegrensen for API-et midt i gjennomgangen og fortsatte der den stoppet.

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-5-lagre-oekten-og-se-resultatet.md), PR-en for `story/3-5`, kanttilfellene #170–#178.

## 2026-11-21: Story 3.4 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-4-hurtigtaster-fokus-og-smal-skjerm-i-økten`. Hensikten til `bmad-build-auto` var «Story 3.4 fra `_bmad-output/planning-artifacts/epics.md`: Hurtigtaster, fokus og smal skjerm i økten».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-4-hurtigtaster-fokus-og-smal-skjerm-i-oekten.md), PR-en for `story/3-4`, kanttilfellene #162–#168.

## 2026-11-21: Story 3.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-3-øv-på-flashcards-fra-én-forelesning`. Hensikten til `bmad-build-auto` var «Story 3.3 fra `_bmad-output/planning-artifacts/epics.md`: Øv på flashcards fra én forelesning».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-3-oev-paa-flashcards-fra-en-forelesning.md), PR-en for `story/3-3`, kanttilfellene #153–#160.

## 2026-11-21: Story 3.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-2-velg-omfang-og-se-hvordan-genereringen-gikk`. Hensikten til `bmad-build-auto` var «Story 3.2 fra `_bmad-output/planning-artifacts/epics.md`: Velg omfang og se hvordan genereringen gikk».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-2-velg-omfang-og-se-hvordan-genereringen-gikk.md), PR-en for `story/3-2`, kanttilfellene #143–#151.

## 2026-11-21: Story 3.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `3-1-lag-flashcards-fra-en-forelesning-i-demomodus`. Hensikten til `bmad-build-auto` var «Story 3.1 fra `_bmad-output/planning-artifacts/epics.md`: Lag flashcards fra en forelesning i demomodus».

**Resultat:** [spesifikasjonen](../../_bmad-output/implementation-artifacts/spec-3-1-lag-flashcards-fra-en-forelesning-i-demomodus.md), PR-en for `story/3-1`, kanttilfellene #134–#141.

## 2026-11-21: Brukerreisetestene utvidet etter epic 2

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 2 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** flyt 4 er testet fra start til slutt, flyt 3 med alt epic 2 har bygd, og flyt 1 og 2 har fått stegene med emne, forelesning, opplasting, vilkårsdialogen, sidemenyen og tre avvisninger. Oversikten [brukerreiser.md](../testing/brukerreiser.md) viser status for hvert steg.

## 2026-11-21: Story 2.7 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-7-se-kontoen-og-slett-den`. Hensikten til `bmad-build-auto` var «Story 2.7 fra `_bmad-output/planning-artifacts/epics.md`: Se kontoen og slett den».

**Resultat:** kontosiden (15) med Innlogging, Vilkår og personvern og Slett kontoen, og `DELETE /api/identity/me`, som sletter alt i én transaksjon og fjerner brukermappa etterpå. Spesifikasjon og gjennomgang i [spec-2-7](../../_bmad-output/implementation-artifacts/spec-2-7-se-kontoen-og-slett-den.md).

## 2026-11-21: Story 2.6 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-6-erstatt-en-fil-med-en-ny-versjon`. Hensikten til `bmad-build-auto` var «Story 2.6 fra `_bmad-output/planning-artifacts/epics.md`: Erstatt en fil med en ny versjon».

**Resultat:** `POST /api/files/{id}/replace`, som sjekker den nye fila før noe slettes og fjerner den gamle PDF-en etter lagringen, og «Erstatt» på filraden med den felles bekreftelsen og avvisningsmeldingen ved raden. Spesifikasjon og gjennomgang i [spec-2-6](../../_bmad-output/implementation-artifacts/spec-2-6-erstatt-en-fil-med-en-ny-versjon.md).

## 2026-11-21: Story 2.5 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-5-slett-filer-forelesninger-og-emner-med-bekreftelse`. Hensikten til `bmad-build-auto` var «Story 2.5 fra `_bmad-output/planning-artifacts/epics.md`: Slett filer, forelesninger og emner med bekreftelse».

**Resultat:** Tellerregisteret i `content`, forhåndsvisning og sletting av fil, forelesning og emne med PDF-ene på disken, og den felles slettebekreftelsen på forelesnings- og emnesiden. Spesifikasjon og gjennomgang i [spec-2-5](../../_bmad-output/implementation-artifacts/spec-2-5-slett-filer-forelesninger-og-emner-med-bekreftelse.md).

## 2026-11-21: Story 2.4 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-4-godta-vilkårene-før-første-opplasting`. Hensikten til `bmad-build-auto` var «Story 2.4 fra `_bmad-output/planning-artifacts/epics.md`: Godta vilkårene før første opplasting».

**Resultat:** Feltet `terms_accepted_at` med migrering, `POST /api/identity/terms`, avvisningen `TERMS_NOT_ACCEPTED` i opplastingen, den felles vilkårsteksten og vilkårsdialogen «Før du laster opp» på forelesningssiden. Spesifikasjon og gjennomgang i [spec-2-4](../../_bmad-output/implementation-artifacts/spec-2-4-godta-vilkaarene-foer-foerste-opplasting.md).

## 2026-11-21: Story 2.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-3-last-opp-pdf-notater-til-en-forelesning`. Hensikten til `bmad-build-auto` var «Story 2.3 fra `_bmad-output/planning-artifacts/epics.md`: Last opp PDF-notater til en forelesning». Kjøringen ble avbrutt av bruksgrensen for API-et og fortsatte der den stoppet.

**Resultat:** Tabellene `files` og `file_pages` med migrering, `core/storage` og Docker-volumet `uploads`, opplastingsruten med de fem avvisningene, fillista og opplastingsfeltet på forelesningssiden, og kolonnene Filer og Status på emnesiden. Spesifikasjon og gjennomgang i [spec-2-3](../../_bmad-output/implementation-artifacts/spec-2-3-last-opp-pdf-notater-til-en-forelesning.md).

## 2026-11-21: Story 2.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-2-legg-til-forelesninger-og-finn-dem-i-sidemenyen`. Hensikten til `bmad-build-auto` var «Story 2.2 fra `_bmad-output/planning-artifacts/epics.md`: Legg til forelesninger og finn dem i sidemenyen».

**Resultat:** Tabellen `lectures` med migrering, rutene for forelesninger, forelesningstabellen på emnesiden, forelesningssiden, dialogene «Ny forelesning», «Nytt navn» og «Endre dato», og en sidemeny der emner åpnes og lukkes. Spesifikasjon og gjennomgang i [spec-2-2](../../_bmad-output/implementation-artifacts/spec-2-2-legg-til-forelesninger-og-finn-dem-i-sidemenyen.md).

## 2026-11-21: Story 2.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `2-1-opprett-emner-og-se-dem-på-forsiden`. Hensikten til `bmad-build-auto` var «Story 2.1 fra `_bmad-output/planning-artifacts/epics.md`: Opprett emner og se dem på forsiden».

**Resultat:** Tabellen `subjects` med migrering, rutene for emner, forsiden med emneliste og tom-tilstand, emnesiden med sidemeny og dialogene «Nytt emne», «Nytt navn» og «Endre eksamensdato». Spesifikasjon og gjennomgang i [spec-2-1](../../_bmad-output/implementation-artifacts/spec-2-1-opprett-emner-og-se-dem-paa-forsiden.md).

## 2026-11-21: Funn #69 rettet av den autonome kjøringen

Funnet fra Siljes gjennomgang av epic 1 (#67) ble rettet av en subagent i den autonome kjøringen, etter avsnittet «Siljes gjennomgang» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md). Det var bare en endring i dokumentasjonen, så `bmad-build-auto` ble ikke brukt.

**Resultat:** Teksten om «Fant ikke siden», databaseendringene og hvordan appen stoppes, er flyttet ordrett fra «Logg ut» til «Start appen» i README. Commit `329223e`.

## 2026-11-20: Funn #68 rettet av den autonome kjøringen

Funnet fra Siljes gjennomgang av epic 1 (#67) ble rettet av en subagent i den autonome kjøringen, etter avsnittet «Siljes gjennomgang» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md). Hensikten til `bmad-build-auto` var å ta i bruk shadcn/ui og bytte ut de håndlagde komponentene, slik issue #68 beskriver.

**Resultat:** Knappene, feltene og dialogen er shadcn-komponenter tilpasset DESIGN.md, og sidene ser ut som før. Spesifikasjon: [spec-gh-68-ta-i-bruk-shadcn-ui.md](../../_bmad-output/implementation-artifacts/spec-gh-68-ta-i-bruk-shadcn-ui.md).

## 2026-11-20: Brukerreisetestene utvidet etter epic 1

Brukerreisetestene ble utvidet av en subagent i den autonome kjøringen etter at epic 1 var ferdig, etter avsnittet «Brukerreiser» i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md).

**Resultat:** Én Playwright-fil per flyt i `frontend/e2e/brukerreiser/`, med de bygde stegene i flyt 1 (konto, innlogging, forsiden og utlogging), og oversikten [brukerreiser.md](../testing/brukerreiser.md).

## 2026-11-20: Story 1.6 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `1-6-bruk-appen-innlogget-logg-ut-og-få-fant-ikke-siden`. Hensikten til `bmad-build-auto` var «Story 1.6 fra `_bmad-output/planning-artifacts/epics.md`: Bruk appen innlogget, logg ut og få «Fant ikke siden»».

**Resultat:** Rammen med toppfelt og forsiden «Dine emner», vakt med `/me`, utlogging, «Du er logget ut» bare i fanen som var innlogget, «Fant ikke siden», `get_owned`, rutetest for `current_user` og felles dialog. Spesifikasjon og gjennomgang i [spec-1-6](../../_bmad-output/implementation-artifacts/spec-1-6-bruk-appen-innlogget-logg-ut-og-faa-fant-ikke-siden.md).

## 2026-11-20: Story 1.5 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `1-5-logg-inn`. Hensikten til `bmad-build-auto` var «Story 1.5 fra `_bmad-output/planning-artifacts/epics.md`: Logg inn».

**Resultat:** Innlogging med likt svar for feil e-post og feil passord, `current_user`, `/me` og siden «Logg inn» med lenker begge veier. Spesifikasjon og gjennomgang i [spec-1-5](../../_bmad-output/implementation-artifacts/spec-1-5-logg-inn.md).

## 2026-11-20: Story 1.4 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `1-4-opprett-konto`. Hensikten til `bmad-build-auto` var «Story 1.4 fra `_bmad-output/planning-artifacts/epics.md`: Opprett konto».

**Resultat:** Registrering med tabellen `users`, bcrypt og innloggingscookie, designtokens, Inter, felles komponenter og siden «Opprett konto». Spesifikasjon og gjennomgang i [spec-1-4](../../_bmad-output/implementation-artifacts/spec-1-4-opprett-konto.md).

## 2026-11-20: Story 1.3 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `1-3-vis-feil-på-norsk-og-les-innstillinger-fra-ett-sted`. Hensikten til `bmad-build-auto` var «Story 1.3 fra `_bmad-output/planning-artifacts/epics.md`: Vis feil på norsk og les innstillinger fra ett sted».

**Resultat:** Felles feilformat, meldingsfil, fetch-transport, TanStack Query og innstillingene `LLM_PROVIDER` og de tre bryterne med `GET /api/config`. Spesifikasjon og gjennomgang i [spec-1-3](../../_bmad-output/implementation-artifacts/spec-1-3-vis-feil-paa-norsk-og-les-innstillinger-fra-ett-sted.md).

## 2026-11-20: Story 1.2 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `1-2-kjør-testene-automatisk-ved-hver-pull-request-kan-kuttes`. Hensikten til `bmad-build-auto` var «Story 1.2 fra `_bmad-output/planning-artifacts/epics.md`: Kjør testene automatisk ved hver pull request».

**Resultat:** CI i GitHub Actions som kjører pytest og Vitest ved hver pull request. Spesifikasjon og gjennomgang i [spec-1-2](../../_bmad-output/implementation-artifacts/spec-1-2-kjor-testene-automatisk-ved-hver-pull-request.md). PR #38.

## 2026-11-20: Story 1.1 bygd av den autonome kjøringen

Storien ble bygd av en subagent i den autonome kjøringen, med story-prompten i [autonom-kjoring.md](../../_bmad-output/implementation-artifacts/autonom-kjoring.md) (avsnittet «Story-prompten») og nøkkelen `1-1-sett-opp-skjelettet-som-starter-med-én-kommando`. Hensikten til `bmad-build-auto` var «Story 1.1 fra `_bmad-output/planning-artifacts/epics.md`: Sett opp skjelettet som starter med én kommando».

**Resultat:** Skjelettet med Docker Compose, backend og frontend. Spesifikasjon og gjennomgang i [spec-1-1](../../_bmad-output/implementation-artifacts/spec-1-1-sett-opp-skjelettet-som-starter-med-en-kommando.md).

## 2026-11-20: Forberede den autonome kjøringen

> jeg ønsker å bruke goal kommandoen for å gjennomføre alle epics og stories autonomisk uten human in the loop. men før vi gjør det, må vi klargjøre hva jeg må gjøre i forkant, blant annet sørge for at nødvendige API nøkler er på plass, og at nødvendige cli programmer er på plass. Lag en liste over hva jeg må gjøre, slik at du kan gjennomføre alle stories automatisk (du skal da bruke subagenter for hver story).

KI lagde en liste over forberedelser og fem avgjørelser bare jeg kunne ta.

> hvorfor node 22 og ikke node 26?

KI innrømmet at det ikke var noen sterk teknisk grunn, bare at technology.md bruker Node 22.

> vi går for node 22

> 1-4. ja, 5. har ikke skrevet eksempelnotater

> vil ha som målkriterie også at alle user journeys har blitt gjennomført via playwright, slik at all ønsket funksjonalitet på nettsiden er testet

**Resultat:** Avgjørelsene, `sprint-status.yaml` og instruksen til kjøringen (`2267b08`, `ba89386`). Brukerreisene ble en del av målet (`3720846`). Se `beslutninger.md`.

## 2026-11-20: Gjennomgang av epics.md

> bmad-help

> bmad-review

KI valgte selv å gjennomgå `epics.md`, som var det den nettopp hadde foreslått. Fire subagenter brukte hvert sitt perspektiv: kritisk, kanttilfeller, struktur og språk.

> ja

> er dette i tråd med sensorveiledning og tilbakemelding?

Spurt to ganger, om suksesskriteriene og om «Øv nå». Begge gangene fant KI noe å rette i sitt eget forslag.

**Resultat:** De sju funnene flere fant uavhengig av hverandre og fire motsigelser ble rettet, ett punkt om gangen etter godkjenning (`168bfdd`–`795f0b4`). Resten er ført i issue #32.

## 2026-11-14: Epics og stories

> start epics and stories

> ikke bruk techology.md

> jeg ønsker at du legger inn epics som "vertical slices", dvs at koden er så isolert som mulig. men det er selvfølgelig vestentlig at du gjenbruker komponenter (DRY-prinsippet). lag heller fellesfoldere for felles komponenter eller biblioteker

> er dette så langt i tråd med sensorveiledning og tilbakemelding?

KI sjekket forslaget mot sensorveiledningen og tilbakemeldingene og fant at testing og universell utforming lå sist, i epic 6.

> c, bruk subagenter til stories

**Resultat:** Kravlista (`f6cb57f`) og ni epics (`70afae6`). Storiene skrives av subagenter, én per epic.

KI la fram hver epic med forslag til svar på de åpne spørsmålene. Epic 1 og 2 ble godkjent med:

> ja til alt

og epic 3–9 med:

> ja

> er det i tråd med sensorveiledning og tilbakemelding?

KI sjekket epicene mot sensorveiledningen og tilbakemeldingene og fant at omfanget fortsatt er den største risikoen. Det tas med i sprintplanleggingen.

**Resultat:** 9 epics og 43 stories, med dekning av alle 142 krav (`1c93690` til `415bf76`).

## 2026-11-14: Arkitektur

> bmad-architecture bruk technology.md som referanse, men tilpass denne til dette prosjektet for MVP

KI anbefalte én Next.js-app. Jeg valgte oppsettet i technology.md.

> vil i hovedsak bruke det som blir brukt i techology.md, men hvis du har store motsetninger og andre anbefalinger kan jeg få de, men vil ha grundig begrunnelse på hvorfor det er bedre

> hvorfor er vertex ai bedre når faglærer har laget techology.md?

> faglærer lager en dockerfil for å sensurere om dette ikke finnes fra før

**Resultat:** Arkitekturdokumentet (`69ec805`, `3934a34`). Det følger technology.md, med fire begrunnede avvik. Fem uavhengige gjennomganger fant feil som er rettet (#24).

## 2026-11-14: Gjennomgang av UX-dokumentene

> bmad-review

KI kjørte fire uavhengige gjennomlesninger (adversarial, edge-case-hunter, structure og prose) av DESIGN.md og EXPERIENCE.md, og sjekket dem mot PRD-en. Jeg tok de valgene som trengtes underveis, i spørsmålsdialoger.

**Resultat:** Funnene i `review-ux-2026-11-14.md` (`f5134a4`). Gruppe 1 og 2 er rettet (`9f44255`, `fcf09cf`). Gruppe 3 og 4 er ført i #18.

## 2026-11-13: Refleksjonsspørsmålene i PRD-tilbakemeldingen

> jeg synes dette er så vanskelig fordi jeg kan for lite om det

KI forklarte at spørsmålet handler om hvordan jeg tok valget, ikke om hvor mye jeg kan om teknologi.

> jeg sjekker selv mot læreboka, når jeg er usikker slår jeg opp. har bachelorgrad i markedsføringsledelse

**Resultat:** To svar i `refleksjoner.md` (`81e7b3f`, `0f8935e`), og metoden for stikkprøvene er presisert i PRD-en (`f5c6c82`).

## 2026-11-12: Følge opp tilbakemeldingen på PRD-en

> 3. vil være delaktig i alle beslutninger

KI hadde foreslått å gjøre alle endringene i én runde. I stedet ble hvert punkt i tilbakemeldingen lagt fram med forslag til tekst og godkjent før det ble skrevet inn.

> modellkort er flashcards, huskeregler er bare en måte å huske lettere ved å få en enklere måte å huske på

> vil ikke ha modellkort som egen rad

> trosser dette noe i tilbakemeldingen?

KI fant ingen konflikt, men pekte på at huskeregler blir et mindre synlig særtrekk.

**Resultat:** Milepæler, kuttrekkefølge og plan B, mock-regler, definisjon av økt og resultat, testbare krav, og fjerning av Huskeregler-raden i UX-designet. Commits `9e61265` til `8de0d81`, issue #20.

## 2026-11-11: Sjekke UX-arbeidet mot sensorveiledningen

> godkjenner, men er det vi har gjort i tråd med sensorveiledning og tilbakemelding?

KI fant at designet dekker det faglærer ba om, men at omfanget hadde vokst, og at PRD-en ikke hadde de nye kravene. Jeg svarte «ta begge nå».

**Resultat:** PRD-en fikk FR-56 til FR-58, og fire tillegg er merket «kan kuttes». Commit `2ff0218`.

## 2026-11-11: Fra «førsteutkast» til valgt retning

> ja, det ser ut som noe som var et førsteutkast og at man ikke orket å gjøre mer

KI lagde tre ferdigstilte varianter av F. Jeg likte F2 best, men:

> liker designet veldig godt og oppleves som ryddig og oversiktlig, men alt er i samme tone fargemessig, vet ikke hva som ville gjort det bedre

KI viste fire fargevarianter i stedet for å spørre mer. Jeg valgte: «velg f2 og gå videre», og presiserte «mente f2-v1:signaturfarge».

**Resultat:** Designretning F2-V1. Commits `b04c0de` og `790efa7`.

## 2026-11-10: Fra hybrid til valgt retning

Jeg forkastet hybrid D («for rotete og visuelt dårlig») og ga presise ønsker for E:

> ikke ha sidemeny på første side, gjør første side lik som første side på orginal semesterlinje, ha samme sidemeny som på tastaturet først, inkludert økt, men i farger som passer semesterlinje. ikke ha semesterlinje i sidemeny. […] rotet kom med sidemenyen

Om E spurte jeg «noe du ville endret?», og godtok KIs sju forslag til opprydding.

**Resultat:** Hybrid F, som jeg liker best så langt. Den er ikke valgt som endelig retning. Commit `2c00ce9`.

## 2026-11-10: Tre forslag ut fra mine favoritter

> likte at semesterlinjen var oversiktlig, likte linjen som visste hvor lenge det var igjen til eksamen, samt hvor mange forelesninger som har vært, likte at fargene var rolig, men med farger på linjene, den føltes premium og oversiktiglig. Med tastaturet først likte jeg sidemenyene på hver side.

Jeg avbrøt et spørreskjema fra KI og forklarte heller med egne ord. KI lagde så tre forslag som skiller seg på farger, sidemeny og hva menyen gjør under øving.

**Resultat:** Hybrid A, B og C på fem sider, samlet i et galleri. Commit `06730a5`.

## 2026-11-10: Ti designkonsepter før detaljene

> jeg ønsker at du skisserer alle sidene for applikasjonen. jeg ønsker at du lager 10 forskjellige designkonsept. Jeg vil se svg baserte design konsept. Kjør ganske bred variasjon i kreativitet. […] Ikke spør meg nå. Jeg vil vurdere de 10 konseptene, før vi driller inn i detaljenene. Bruk 10 subagenter og sett alt sammen.

KI skrev en felles brief med de 15 sidene og innholdet fra PRD-en, og ga hver subagent en egen retning. Briefen ligger i [brief-konsepter.md](../../_bmad-output/planning-artifacts/ux-designs/ux-G91-vikvald-2026-11-10/.working/brief-konsepter.md).

**Resultat:** Ti konsepter med 15 SVG-skisser hver, samlet i et galleri. Commit `44a7164`.

## 2026-11-09: Fullføre PRD-en etter gjennomgang

Fire KI-assistenter gikk uavhengig gjennom PRD-en mot briefen, sensorveiledningen, researchen og en sjekkliste for PRD-er. Jeg tok de fire beslutningene de reiste:

> a. ja, b. uten huskeregel, ja, c. ja, d. ja

**Resultat:** Formelkravene kan kuttes, modellkort lages uten huskeregel når alle punktene har samme forbokstav, og ventetiden er satt til under to minutter. Commit `8dac0a2`.

## 2026-11-09: Velge eksempelmateriale til sensor

> har egne notater, men mye kan være kopiert fra foiler, så vet ikke om brukbarheten av det

**Resultat:** Eksempelemnet blir korte notater skrevet med egne ord, basert på OpenStax (NFR-3). Commit `62a095c`.

## 2026-11-09: Sjekke PRD-en mot faglærers tilbakemelding underveis

> ja, men stopp opp og tenk på tilbakemeldingene på product brief, er det vi holder på nå tråd med det faglærer ga tilbakemelding på?

> ja, er det ikke noe annet vi bør ta hensyn til? basert på sensorveiledning og tilbakemelding

**Resultat:** Krav som kan kuttes ble merket, PRD-en fikk en del om endringer fra briefen, og ti manglende punkter ble lagt til planen, blant annet formler, konfidensnivå, universell utforming og sletting av konto. Commit `d7bd827`.

## 2026-11-09: Brukerreisen PRD-en bygger på

> Klara har hatt en forelesning i markedsføring, hvor hun har lagd egne notater. Etter forelesningen åpner hun studiekamerat, laster opp sine egne notater fra forelesningen. Hun velger da noen dager senere å teste hvor mye av det hun lærte som sitter … Noen uker før eksamen, så samler hun alle flashcardene fra alle forelesningene og går gjennom alle sammen.

**Resultat:** Brukerreisene UJ-1 og UJ-2. De viste at quizen var glemt, og at fritekst og sammendrag måtte avklares. Commit `69e4340`.

## 2026-11-09: Regel for arbeidet

> bare pass på å alltid ta hensyn til sensorveiledningen i alle valg og ting vi gjør og gjerne forklar hva som skjer underveis

**Resultat:** PRD-en ble skrevet veiledet, del for del, med kobling til sensorveiledningen for hvert valg.

## 2026-11-05: Sjekke arbeidet mot sensorveiledningen

> er ting gjort i tråd med sensorveiledning og tilbakemelding på brief?

> hjelp meg å komme på riktig spor i forhold til veiledningen

**Resultat:** Sammenligningen viste at prompts ikke ble lagret, at GitHub Issues ikke var i bruk, og at commit-meldingene var for like. Dette førte til denne mappen (`357ff26`).

## 2026-11-05: Sette ny tidsplan

> som tilbakemelding på brief, var det kanskje et urealistisk krav?

> vil være ferdig med litt margin så jeg har tid til rapport utenom som teller 30% av karakterern

> har ikke kravene til rapporten men er samme frist, vil ha en så god karakter som mulig, og siden prosjektet er klassifisert til enkelt så bør detaljene være på plass

**Resultat:** Mål om ferdig app 4. desember, og prinsippet om å kutte funksjoner før kvalitet. Commit `99f4ecd`.

## 2026-11-05: Velge testemne

> har mye kunnskap om markedsføring f.eks. men kan også teste på økonomifag, hva fungerer best?

> har ikke et fag dette semesteret hvor det er lønnsomt å bruke for har ingen puggefag

**Resultat:** Markedsføring som hovedemne, økonomi som formeltest og simulert repetisjon. Commit `22ecb39`.

## 2026-11-05: Avklare opphavsrett

> kan jeg ta forbehold om at man eier sine egne notater eller må jeg sende mail og spørre?

> tenker ikke å teste på foiler

**Resultat:** E-post til faglærer om brukeransvar, og foiler er tatt ut av testmaterialet. Commit `ec111dd`.

## 2026-11-05: Instrukser til språkmodellen i testene

Instruksene ligger i [generer_kort.py](../../_bmad-output/planning-artifacts/research/pdf-og-norsk-test/generer_kort.py). Denne ble brukt til flashcards:

> Lag 6 flashcards på norsk bokmål fra kildesidene. Bruk bare det som står på sidene, og finn ikke på noe. … Hvis en formel mangler eller er ufullstendig i kilden, skal du ikke gjette. Før den opp i `mangler`. Oppgi side for hvert kort.

**Resultat:** Modellen fant ikke på formler som manglet, og meldte fra om dem. Se [resultatene](../../_bmad-output/planning-artifacts/research/pdf-og-norsk-test/resultater.md). Commit `15e2886`.

## 2026-10-28: Starte research uten å bryte opphavsretten

> men vil ikke laste opp forelesningefoiler hvis det bryter med opphavsrett

**Resultat:** Opphavsrett ble et eget tema i researchen, del B i [`research-temaer.md`](../../_bmad-output/planning-artifacts/research/research-temaer.md) (`e97b973`). Foiler brukes ikke som testmateriale, bare egne notater og åpent lisensiert stoff (`ec111dd`).

**Resultat:** Regelen om at foiler og kurslitteratur ikke lastes opp i KI-verktøy, som står i `research-temaer.md`.
