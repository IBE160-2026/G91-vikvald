# Sortering av kanttilfellene (#379)

Laget 04.12.2026 av KI, til gjennomgang av Silje.

**Status 04.12.2026:** Silje har gått gjennom gruppe 1 og 2. I gruppe 1 ble ett valg avvist og rettes (#357), og de andre ble godtatt. Gruppe 2 er lukket. Gruppe 3–6 er ikke gått gjennom.

**Status 05.12.2026:** Silje har gått gjennom gruppe 3–6, og alle 212 er lukket. I gruppe 3 ble to tekster endret (PR #413): «ØKT AVBRUTT» og «QUIZ AVBRUTT», og komma i «hele emnet». Resten er godtatt. Kjente begrensninger: #252 (fritekst er ikke med i «Neste å øve på»), #269, #273 og #280. Gruppe 6 er godtatt etter KI sin oppsummering, fordi valgene er tekniske.

De 212 issuene som var åpne med etiketten `kanttilfelle`, er ikke en liste over feil. Hvert issue er et valg KI tok under den autonome kjøringen, der planen ikke sa hva som skulle skje. KI skulle ta den enkleste trygge løsningen og legge valget fram for Silje.

KI har lest tittelen og begynnelsen av valget i hvert issue, og hele teksten i de fleste i gruppe 1. Gruppe 2 er sjekket mot koden eller mot det nyere issuet. Gruppe 3–6 er altså sortert, ikke vurdert på nytt.

| Gruppe | Antall | Forslag |
| --- | --- | --- |
| 1. Bør avgjøres av deg | 14 | Se forslaget på hver rad |
| 2. Løst eller erstattet senere | 12 | Lukk, med forklaringen som kommentar |
| 3. Tekster KI skrev | 37 | Les, rett det du ikke liker, og lukk resten |
| 4. Utseende og plassering | 37 | Godta og lukk etter at du har sett over lista |
| 5. Oppførsel, fokus og hurtigtaster | 49 | Godta og lukk etter at du har sett over lista |
| 6. Tekniske valg | 63 | Godta og lukk. KI forklarer dem du lurer på |

## 1. Bør avgjøres av deg

| Issue | Valget | Forslag |
| --- | --- | --- |
| [#357](https://github.com/IBE160-2026/G91-vikvald/issues/357) | «Det gamle sammendraget er beholdt» vises også når det ikke fantes noe sammendrag. | **Rett.** Teksten er feil første gang. Liten endring. |
| [#80](https://github.com/IBE160-2026/G91-vikvald/issues/80) | Tre emnefarger KI valgte (magenta, oker og blågrønn) står ikke i DESIGN.md. | Godta hvis du liker dem. KI fører dem inn i DESIGN.md. |
| [#102](https://github.com/IBE160-2026/G91-vikvald/issues/102) | PyMuPDF 1.28.2 brukes i stedet for 2.1, som arkitekturen sier. 2.1 ga rundt 280 MB ekstra. | Godta, og rett versjonen i arkitekturen. |
| [#291](https://github.com/IBE160-2026/G91-vikvald/issues/291) | Lisensen er AGPL-3.0, men varianten er ikke valgt («bare versjon 3» eller «versjon 3 eller senere»). Appen lenker ikke til kildekoden. | Godta. README sier versjon 3, og lenken betyr først noe hvis appen driftes for andre. |
| [#85](https://github.com/IBE160-2026/G91-vikvald/issues/85) | Sidemenyen er en vanlig lenkeliste, ikke shadcn `Sidebar`. Du avviste håndlagde komponenter i epic 1 (#46). | Godta. `Sidebar` har mobilskuff og hurtigtast som designet ikke har. |
| [#91](https://github.com/IBE160-2026/G91-vikvald/issues/91) | Emnene i sidemenyen åpnes med en pilknapp fra shadcn (`Collapsible`). | Godta sammen med #85. |
| [#137](https://github.com/IBE160-2026/G91-vikvald/issues/137) | Egen adresse i API-et for antall kort per forelesning. Den står ikke i arkitekturen. | Godta som avvik. |
| [#138](https://github.com/IBE160-2026/G91-vikvald/issues/138) | Sjekken ved oppstart ligger i FastAPI, ikke i `start.sh` som arkitekturen sier. | Godta som avvik. Rekkefølgen er den samme. |
| [#150](https://github.com/IBE160-2026/G91-vikvald/issues/150) | Varslene bruker ikke `next-themes`, som står i technology.md. | Godta. Appen har ikke mørk modus. |
| [#93](https://github.com/IBE160-2026/G91-vikvald/issues/93) | Forelesningssiden mangler brødsmulene «Markedsføring › Uke 37» fra skissen. | Godta. Emnet nås fra sidemenyen. |
| [#168](https://github.com/IBE160-2026/G91-vikvald/issues/168) | To raske trykk på Mellomrom snur kortet og markerer det «Kunne». | Prøvd i appen av Silje og godtatt. |
| [#174](https://github.com/IBE160-2026/G91-vikvald/issues/174) | Feiler lagringen av en økt, prøver ikke appen på nytt. | Godta som kjent begrensning. |
| [#229](https://github.com/IBE160-2026/G91-vikvald/issues/229) | Et slettet spørsmål eller kort kan bli laget igjen med «+ Lag flere». | Godta som kjent begrensning. |
| [#263](https://github.com/IBE160-2026/G91-vikvald/issues/263) | En forelesning datert etter eksamen får semesterlinja til å se rar ut. | Godta. Brukeren ser feilen og kan rette datoen. |

## 2. Løst eller erstattet senere

| Issue | Hva som har skjedd |
| --- | --- |
| [#84](https://github.com/IBE160-2026/G91-vikvald/issues/84) Story 2.1: «Eksamen fredag 04.12.2026» med stor forbokstav på emnesiden | Linja sier nå «· eksamen fredag …» med liten forbokstav. |
| [#86](https://github.com/IBE160-2026/G91-vikvald/issues/86) Story 2.1: emnesiden ligger på /emner/{id}, og «Ny forelesning» vises deaktivert | «Ny forelesning» virker nå. |
| [#88](https://github.com/IBE160-2026/G91-vikvald/issues/88) Story 2.1: avgjørelsene om dialogen fra #75 | Det siste punktet ble løst i story 2.5 (#111). |
| [#99](https://github.com/IBE160-2026/G91-vikvald/issues/99) Story 2.3: ingen personvernmerknad utenfor demomodus, «0 filer · 0 sider» vises, og forsiden er uendret | Det står nå en merknad også når Gemini er på. |
| [#125](https://github.com/IBE160-2026/G91-vikvald/issues/125) Story 2.7: «Les vilkårene» har tittelen «Vilkår og personvern» og bare knappen «Lukk» | Tittelen ble godkjent i #373. Fokus starter nå på tittelen. |
| [#126](https://github.com/IBE160-2026/G91-vikvald/issues/126) Story 2.7: språkmodellen uten demomodus heter «Google, i EU» | Teksten er nå «Gemini fra Google, behandlet i EU». |
| [#140](https://github.com/IBE160-2026/G91-vikvald/issues/140) Story 3.1: meldinger i Flashcards-raden før story 3.2 | Erstattet av #144. |
| [#271](https://github.com/IBE160-2026/G91-vikvald/issues/271) Story 6.1: ingen grense for hvor mye tekst som sendes til Gemini | Erstattet av grensen i #273. |
| [#306](https://github.com/IBE160-2026/G91-vikvald/issues/306) Story 6.6: nettleserkjøringen gjort i Chrome; Edge og Safari er ikke kjørt | Edge er droppet (#297), og Safari står i #298. |
| [#315](https://github.com/IBE160-2026/G91-vikvald/issues/315) Story 7.1: Flashcards-raden teller modellkort, men «Øv nå» er ikke aktiv når det bare finnes modellkort | Erstattet av #324. |
| [#352](https://github.com/IBE160-2026/G91-vikvald/issues/352) Story 9.1: AIDA-notatet er delt over fem sider, og bare AIDA-modellen får sammendrag i seed | Notatet om AIDA er nå skrevet av Silje (PR #401). |
| [#353](https://github.com/IBE160-2026/G91-vikvald/issues/353) Story 9.1: Sammendrag-raden har ingen knapp når sammendraget finnes | Erstattet av #360. |

## 3. Tekster KI skrev

Tittelen viser som regel hva det gjelder. Åpne issuet for å lese hele teksten.

- [#82](https://github.com/IBE160-2026/G91-vikvald/issues/82) Story 2.1: plassholder og skjermlesertekster i sidemenyen laget av KI
- [#83](https://github.com/IBE160-2026/G91-vikvald/issues/83) Story 2.1: undertittelen på forsiden (semester og dagens dato)
- [#92](https://github.com/IBE160-2026/G91-vikvald/issues/92) Story 2.2: tekster laget av KI i dialogen, tabellen og sidemenyen
- [#98](https://github.com/IBE160-2026/G91-vikvald/issues/98) Story 2.3: tekstene «Laster opp …» og «<filnavn>: <melding>» er valgt av KI
- [#104](https://github.com/IBE160-2026/G91-vikvald/issues/104) Story 2.4: TERMS_NOT_ACCEPTED viser reserveteksten «Noe gikk galt. Prøv igjen.»
- [#105](https://github.com/IBE160-2026/G91-vikvald/issues/105) Story 2.4: innledningen i vilkårsdialogen ved flere filer, og uten sidetall
- [#106](https://github.com/IBE160-2026/G91-vikvald/issues/106) Story 2.4: demosetningen står som eget avsnitt under vilkårspunktene
- [#112](https://github.com/IBE160-2026/G91-vikvald/issues/112) Story 2.5: tekstene i slettebekreftelsen som ikke står ordrett i EXPERIENCE.md
- [#118](https://github.com/IBE160-2026/G91-vikvald/issues/118) Story 2.6: tekstene i erstatningsbekreftelsen
- [#127](https://github.com/IBE160-2026/G91-vikvald/issues/127) Story 2.7: linja «Du har nå …» står ikke når kontoen er tom
- [#129](https://github.com/IBE160-2026/G91-vikvald/issues/129) Story 2.7: bekreftelsen viser e-posten og «… slettes for godt.» over tellingene
- [#136](https://github.com/IBE160-2026/G91-vikvald/issues/136) Story 3.1: ny feilkode LECTURE_HAS_NO_FILES og tekstene for jobbfeil
- [#143](https://github.com/IBE160-2026/G91-vikvald/issues/143) Story 3.2: én feiltekst med {content} for alle tre feilkodene
- [#171](https://github.com/IBE160-2026/G91-vikvald/issues/171) Story 3.5: tekstene på resultatsiden for avbrutt økt og for ett kort
- [#180](https://github.com/IBE160-2026/G91-vikvald/issues/180) Story 3.6: tilbakevalget etter en emneøkt heter «Tilbake til emnet»
- [#183](https://github.com/IBE160-2026/G91-vikvald/issues/183) Story 3.6: emneøkten heter «<emne> · hele emnet» og ligger på /emner/<id>/flashcards
- [#189](https://github.com/IBE160-2026/G91-vikvald/issues/189) Story 3.7: titlene «Rediger kortet» og «Slette kortet?»
- [#197](https://github.com/IBE160-2026/G91-vikvald/issues/197) Story 4.1: meldingen når ingen quizspørsmål ble laget
- [#198](https://github.com/IBE160-2026/G91-vikvald/issues/198) Story 4.1: ferdigmeldingen for quiz
- [#203](https://github.com/IBE160-2026/G91-vikvald/issues/203) Story 4.1: «Tar noen sekunder.» i demomodus i «Lag quiz»
- [#207](https://github.com/IBE160-2026/G91-vikvald/issues/207) Story 4.2: hint-linja sier «Enter se resultatet» på siste spørsmål
- [#208](https://github.com/IBE160-2026/G91-vikvald/issues/208) Story 4.2: «A–D velg svar» står i hint-linja også etter bekreftelse
- [#214](https://github.com/IBE160-2026/G91-vikvald/issues/214) Story 4.3: avbrutt quiz viser poengsummen for de besvarte i undertittelen
- [#215](https://github.com/IBE160-2026/G91-vikvald/issues/215) Story 4.3: undertittelen i entall er «her er den ene du svarte feil på»
- [#219](https://github.com/IBE160-2026/G91-vikvald/issues/219) Story 4.4: quiz på hele emnet skriver omfanget «Markedsføring, hele emnet» med komma
- [#227](https://github.com/IBE160-2026/G91-vikvald/issues/227) Story 4.5: tekstene «Slette spørsmålet?» og «Slett spørsmålet»
- [#233](https://github.com/IBE160-2026/G91-vikvald/issues/233) Kanttilfelle 5.1: resultatteksten i SISTE ØKT for flashcards og avbrutte økter
- [#243](https://github.com/IBE160-2026/G91-vikvald/issues/243) Story 5.3: «forelesning» i entall når emnet har én forelesning
- [#248](https://github.com/IBE160-2026/G91-vikvald/issues/248) Story 5.4: tellingslinja på emnekortet utelater en type med 0
- [#251](https://github.com/IBE160-2026/G91-vikvald/issues/251) Story 5.4: «1 fil lastet opp, klar til bruk» i entall
- [#321](https://github.com/IBE160-2026/G91-vikvald/issues/321) Story 7.2: «Rediger» på modellkort krever minst ett punkt og viser «Skriv inn minst ett punkt.»
- [#331](https://github.com/IBE160-2026/G91-vikvald/issues/331) Story 8.1: tekster som ikke står i storien (ingenting laget, ferdig, beskrivelsene i dialogen)
- [#336](https://github.com/IBE160-2026/G91-vikvald/issues/336) Story 8.2: tellelinja i fritekst-økten viser bare tallene som ikke er null
- [#338](https://github.com/IBE160-2026/G91-vikvald/issues/338) Story 8.2: tekstene på resultatsiden for fritekst
- [#345](https://github.com/IBE160-2026/G91-vikvald/issues/345) Kanttilfelle 8.3: Fritekstraden på emnesiden viser «N spørsmål fra M forelesninger»
- [#354](https://github.com/IBE160-2026/G91-vikvald/issues/354) Story 9.1: tekstene «Sammendraget er ferdig: N punkter i …» og «1 punkt»
- [#355](https://github.com/IBE160-2026/G91-vikvald/issues/355) Story 9.1: slik nevner slettebekreftelsen sammendraget

## 4. Utseende og plassering

Sjekk gjerne mot appen mens du leser.

- [#100](https://github.com/IBE160-2026/G91-vikvald/issues/100) Story 2.3: statusteksten i tabellen vises bare for skjermleser under 1024 px
- [#113](https://github.com/IBE160-2026/G91-vikvald/issues/113) Story 2.5: knappene «Slett forelesningen» og «Slett emnet», og boksen i dialogen
- [#121](https://github.com/IBE160-2026/G91-vikvald/issues/121) Story 2.6: filraden kan bli høyere enn 80 px ved smal skjerm
- [#124](https://github.com/IBE160-2026/G91-vikvald/issues/124) Story 2.7: «Logg ut» står alene nederst i Innlogging-kortet
- [#141](https://github.com/IBE160-2026/G91-vikvald/issues/141) Story 3.1: «Filer» og «Lag og øv» side om side, handlingene går under tittelen når det er trangt
- [#151](https://github.com/IBE160-2026/G91-vikvald/issues/151) Story 3.2: dialogen «Lag flashcards» avviker litt fra skisse 06
- [#160](https://github.com/IBE160-2026/G91-vikvald/issues/160) Story 3.3: tom økt vises uten øktpanel
- [#181](https://github.com/IBE160-2026/G91-vikvald/issues/181) Story 3.6: «Øv på hele emnet» skjules helt når emnet ikke har kort
- [#182](https://github.com/IBE160-2026/G91-vikvald/issues/182) Story 3.6: kortet «Øv på hele emnet» står under tabellen på 1280 px
- [#188](https://github.com/IBE160-2026/G91-vikvald/issues/188) Story 3.7: «Rediger» og «Slett» vises når kortet er snudd
- [#210](https://github.com/IBE160-2026/G91-vikvald/issues/210) Story 4.2: valgt alternativ får merkefargen før bekreftelse
- [#217](https://github.com/IBE160-2026/G91-vikvald/issues/217) Story 4.3: lista over feilsvar i quizen har ingen egen overskrift
- [#220](https://github.com/IBE160-2026/G91-vikvald/issues/220) Story 4.4: Quiz-raden har lenken «Start →» som leses «Start quiz på hele emnet»
- [#221](https://github.com/IBE160-2026/G91-vikvald/issues/221) Story 4.4: lista over feilsvar viser forelesningen under kilden
- [#226](https://github.com/IBE160-2026/G91-vikvald/issues/226) Story 4.5: «Slett» står fast i bunnfeltet under quizspørsmålet
- [#234](https://github.com/IBE160-2026/G91-vikvald/issues/234) Kanttilfelle 5.1: SISTE ØKT vises bare når kortet «Øv på hele emnet» har en rad
- [#235](https://github.com/IBE160-2026/G91-vikvald/issues/235) Kanttilfelle 5.1: statusprikken i sidemenyen er et bilde med navnet «Øvd» eller «Ikke øvd ennå»
- [#238](https://github.com/IBE160-2026/G91-vikvald/issues/238) Story 5.2: en øvd forelesning uten filer viser «Øvd dd.mm», ikke «Ingen filer ennå»
- [#239](https://github.com/IBE160-2026/G91-vikvald/issues/239) Story 5.2: statusprikken i forelesningstabellen vises også under 1024 px, teksten bare for skjermleser
- [#240](https://github.com/IBE160-2026/G91-vikvald/issues/240) Story 5.2: status i tabellen venter på oversikten, og feiler den, vises forelesningene som ikke øvd
- [#242](https://github.com/IBE160-2026/G91-vikvald/issues/242) Story 5.3: eksamenslinja før oversikten er lastet, eller når den feiler
- [#244](https://github.com/IBE160-2026/G91-vikvald/issues/244) Story 5.3: hvor eksamenslinjene står på forsiden og emnesiden
- [#249](https://github.com/IBE160-2026/G91-vikvald/issues/249) Story 5.4: emnekortet mens tallene lastes, og når de feiler
- [#250](https://github.com/IBE160-2026/G91-vikvald/issues/250) Story 5.4: emnekort uten forelesninger viser ingen fremdrift
- [#253](https://github.com/IBE160-2026/G91-vikvald/issues/253) Story 5.4: kolonnene på forsiden følger bredden på innholdet, og knappene er lenker
- [#254](https://github.com/IBE160-2026/G91-vikvald/issues/254) Story 5.4: knappen på emnekortet står under grunnen, ikke til høyre for fremdriften
- [#257](https://github.com/IBE160-2026/G91-vikvald/issues/257) Story 5.5: etikettene under stasjonene på emnesiden tynnes ut når de ville overlappe
- [#258](https://github.com/IBE160-2026/G91-vikvald/issues/258) Story 5.5: hvor semesterlinja står på forsiden, emnesiden og forelesningssiden
- [#259](https://github.com/IBE160-2026/G91-vikvald/issues/259) Story 5.5: under 720 px innholdsbredde står emneteksten over linja
- [#260](https://github.com/IBE160-2026/G91-vikvald/issues/260) Story 5.5: eksamensteksten står under emnenavnet, ikke ved eksamensfirkanten
- [#261](https://github.com/IBE160-2026/G91-vikvald/issues/261) Story 5.5: semesterlinja mens oversikten lastes, når den feiler, og når emnet mangler
- [#262](https://github.com/IBE160-2026/G91-vikvald/issues/262) Story 5.5: spennet på semesterlinja går over hele måneder
- [#323](https://github.com/IBE160-2026/G91-vikvald/issues/323) Story 7.2: hvordan punktene på modellkortet vises, og at lang="en" ikke settes
- [#344](https://github.com/IBE160-2026/G91-vikvald/issues/344) Kanttilfelle 8.3: «Slett» står både før modellsvaret og ved kilden etter det
- [#346](https://github.com/IBE160-2026/G91-vikvald/issues/346) Kanttilfelle 8.3: Resultatlista i emneøkten viser forelesningen under kilden
- [#360](https://github.com/IBE160-2026/G91-vikvald/issues/360) Story 9.2: «Les sammendrag» er en omrissknapp på Øv nå-plassen og virker mens en annen jobb går
- [#361](https://github.com/IBE160-2026/G91-vikvald/issues/361) Story 9.2: KILDER og «fra N filer» viser filene punktene kommer fra

## 5. Oppførsel, fokus og hurtigtaster

Flere av disse prøver du også i tastaturtesten (#295).

- [#73](https://github.com/IBE160-2026/G91-vikvald/issues/73) Funn #68: klikk på sløret lukker ikke dialogen
- [#81](https://github.com/IBE160-2026/G91-vikvald/issues/81) Story 2.1: tom forside, ødelagt adresse og for langt navn
- [#87](https://github.com/IBE160-2026/G91-vikvald/issues/87) Story 2.1: eksamensdatoen skrives i et tekstfelt som dd.mm.åååå
- [#90](https://github.com/IBE160-2026/G91-vikvald/issues/90) Story 2.2: forelesningssiden ligger på /forelesninger/{id}
- [#107](https://github.com/IBE160-2026/G91-vikvald/issues/107) Story 2.4: vilkårsdialogen kan ikke lukkes mens godkjenningen lagres
- [#111](https://github.com/IBE160-2026/G91-vikvald/issues/111) Story 2.5: hvor fokus går når knappen som åpnet dialogen, er slettet (#75)
- [#114](https://github.com/IBE160-2026/G91-vikvald/issues/114) Story 2.5: fareknappen er av til tellingene er hentet, og 404 regnes som slettet
- [#117](https://github.com/IBE160-2026/G91-vikvald/issues/117) Story 2.6: den nye fila får ny ID og havner sist i lista
- [#119](https://github.com/IBE160-2026/G91-vikvald/issues/119) Story 2.6: avvist erstatning vises ved raden, og fokus etterpå
- [#120](https://github.com/IBE160-2026/G91-vikvald/issues/120) Story 2.6: fila slettet i en annen fane mens bekreftelsen er åpen
- [#144](https://github.com/IBE160-2026/G91-vikvald/issues/144) Story 3.2: «færre» og «ingenting» står på merknadsflaten til neste jobb, med infoikon
- [#146](https://github.com/IBE160-2026/G91-vikvald/issues/146) Story 3.2: ferdigmeldingen vises ikke på forelesningssiden, og ved feil står ikke forelesningen i den
- [#147](https://github.com/IBE160-2026/G91-vikvald/issues/147) Story 3.2: «Prøv igjen» starter jobben direkte, uten dialog
- [#148](https://github.com/IBE160-2026/G91-vikvald/issues/148) Story 3.2: fokus går til Flashcards-raden når en jobb starter
- [#155](https://github.com/IBE160-2026/G91-vikvald/issues/155) Story 3.3: økten ligger på /forelesninger/<id>/flashcards
- [#156](https://github.com/IBE160-2026/G91-vikvald/issues/156) Story 3.3: fokus under økten (snuknapp, «Kunne», neste kort, ferdig)
- [#157](https://github.com/IBE160-2026/G91-vikvald/issues/157) Story 3.3: når «Repeterer» vises, og hvordan gjeldende rute ser ut under repetisjon
- [#159](https://github.com/IBE160-2026/G91-vikvald/issues/159) Story 3.3: økten låses først når kortene er hentet på nytt, og tåler feil i bakgrunnen
- [#162](https://github.com/IBE160-2026/G91-vikvald/issues/162) Story 3.4: menyknappen heter «Meny», og klikk på sløret lukker panelet
- [#163](https://github.com/IBE160-2026/G91-vikvald/issues/163) Story 3.4: Esc virker med bryteren av, men ? følger bryteren
- [#164](https://github.com/IBE160-2026/G91-vikvald/issues/164) Story 3.4: 1 og 2 virker bare etter snuing, og i en ferdig økt virker bare ?
- [#165](https://github.com/IBE160-2026/G91-vikvald/issues/165) Story 3.4: hurtigtastdialogen viser tastene for flashcards og dialoger, og fokus starter på bryteren
- [#166](https://github.com/IBE160-2026/G91-vikvald/issues/166) Story 3.4: smal skjerm er 48em, og økten har en skjult h1 når panelet er bak «Meny»
- [#167](https://github.com/IBE160-2026/G91-vikvald/issues/167) Story 3.4: «? Hurtigtaster» fra panelet på smal skjerm lukker panelet først
- [#170](https://github.com/IBE160-2026/G91-vikvald/issues/170) Story 3.5: «Avslutt økt» etter en markering viser resultatsiden, men navigering og utlogging gjør det ikke
- [#172](https://github.com/IBE160-2026/G91-vikvald/issues/172) Story 3.5: Enter på resultatsiden virker også med bryteren av
- [#173](https://github.com/IBE160-2026/G91-vikvald/issues/173) Story 3.5: «Øv igjen» bruker kortene forelesningen har nå
- [#175](https://github.com/IBE160-2026/G91-vikvald/issues/175) Story 3.5: «Logg ut» venter høyst 3 sekunder på lagringen
- [#178](https://github.com/IBE160-2026/G91-vikvald/issues/178) Story 3.5: på smal skjerm lukkes øktpanelet når økten avsluttes fra det
- [#191](https://github.com/IBE160-2026/G91-vikvald/issues/191) Story 3.7: å rette og slette kort stoppes ikke av en jobb som pågår
- [#200](https://github.com/IBE160-2026/G91-vikvald/issues/200) Story 4.1: «gjenbruker omfangsvalget fra «Lag flashcards»»
- [#202](https://github.com/IBE160-2026/G91-vikvald/issues/202) Story 4.1: «Øv nå» virker mens en annen rad lager innhold
- [#209](https://github.com/IBE160-2026/G91-vikvald/issues/209) Story 4.2: Avslutt eller Esc etter at siste spørsmål er bekreftet, fullfører quizen
- [#211](https://github.com/IBE160-2026/G91-vikvald/issues/211) Story 4.2: fokus går til spørsmålet når neste spørsmål vises
- [#216](https://github.com/IBE160-2026/G91-vikvald/issues/216) Story 4.3: «Ta quizen igjen» når hentingen feiler eller spørsmålene er borte
- [#228](https://github.com/IBE160-2026/G91-vikvald/issues/228) Story 4.5: et quizspørsmål kan slettes mens en jobb pågår
- [#245](https://github.com/IBE160-2026/G91-vikvald/issues/245) Story 5.3: dagens dato i eksamenslinja hentes når siden tegnes
- [#252](https://github.com/IBE160-2026/G91-vikvald/issues/252) Story 5.4: hvilken forelesning som er «neste» i grensetilfellene
- [#270](https://github.com/IBE160-2026/G91-vikvald/issues/270) Story 6.1: personvernmerknaden vises først når innstillingene er hentet
- [#282](https://github.com/IBE160-2026/G91-vikvald/issues/282) Story 6.3: formelmerket står igjen etter at kortet er redigert
- [#316](https://github.com/IBE160-2026/G91-vikvald/issues/316) Story 7.1: Flashcards-raden følger både flashcards- og modelljobber og viser den nyeste
- [#324](https://github.com/IBE160-2026/G91-vikvald/issues/324) Story 7.2: modellkort teller som kort for «Øv nå», «Neste å øve på» og øvd
- [#337](https://github.com/IBE160-2026/G91-vikvald/issues/337) Story 8.2: Esc avslutter ikke fritekst-økten mens fokus står i «Ditt svar»
- [#339](https://github.com/IBE160-2026/G91-vikvald/issues/339) Story 8.2: fritekst-økten viser «Fant ikke siden» når FEATURE_FREETEXT er av
- [#340](https://github.com/IBE160-2026/G91-vikvald/issues/340) Story 8.2: svarfeltet låses med readOnly etter «Vis modellsvar»
- [#347](https://github.com/IBE160-2026/G91-vikvald/issues/347) Kanttilfelle 8.3: Slettes det eneste spørsmålet før noe er vurdert, går hun tilbake uten lagring
- [#362](https://github.com/IBE160-2026/G91-vikvald/issues/362) Story 9.2: en feilet sammendragsjobb vises på siden til neste jobb, og «Prøv igjen» står i stedet for «Lag nytt sammendrag»
- [#363](https://github.com/IBE160-2026/G91-vikvald/issues/363) Story 9.2: «Lag nytt sammendrag» er ikke aktiv mens en annen type lages i forelesningen
- [#364](https://github.com/IBE160-2026/G91-vikvald/issues/364) Story 9.2: på sammendragssiden vises ikke den korte meldingen for en sammendragsjobb

## 6. Tekniske valg

Dette gjelder API, database, tester og hvordan Gemini kalles. Det merkes sjelden i appen.

- [#71](https://github.com/IBE160-2026/G91-vikvald/issues/71) Funn #68: egen inert-funksjon ved siden av Radix i dialogen
- [#72](https://github.com/IBE160-2026/G91-vikvald/issues/72) Funn #68: dialogtestene venter på at fokus kommer tilbake (Radix gjør det i setTimeout)
- [#74](https://github.com/IBE160-2026/G91-vikvald/issues/74) Funn #68: shadcn-komponentene i components/ui/, innpakningene beholdt, og pakkevalg
- [#94](https://github.com/IBE160-2026/G91-vikvald/issues/94) Story 2.2: datoen er påkrevd i API-et, og eierskap til forelesninger sjekkes via emnet
- [#96](https://github.com/IBE160-2026/G91-vikvald/issues/96) Story 2.3: filtellingene på emnesiden kommer fra en egen rute i files
- [#97](https://github.com/IBE160-2026/G91-vikvald/issues/97) Story 2.3: størrelsesgrensen regnes i MiB, og størrelsen i meldingen rundes opp
- [#103](https://github.com/IBE160-2026/G91-vikvald/issues/103) Story 2.4: opplasting uten godtatte vilkår gir 403 TERMS_NOT_ACCEPTED
- [#109](https://github.com/IBE160-2026/G91-vikvald/issues/109) Story 2.5: sletting av forelesning og emne ligger i files-modulen
- [#110](https://github.com/IBE160-2026/G91-vikvald/issues/110) Story 2.5: forhåndsvisningen svarer med en liste av tellinger
- [#115](https://github.com/IBE160-2026/G91-vikvald/issues/115) Story 2.5: låsing mot opplasting under sletting, og PDF som ikke kan slettes
- [#123](https://github.com/IBE160-2026/G91-vikvald/issues/123) Story 2.7: rutene for kontosletting ligger i modulen files
- [#128](https://github.com/IBE160-2026/G91-vikvald/issues/128) Story 2.7: innholdstypene i slettekortet kommer fra content_kinds i forhåndsvisningen
- [#139](https://github.com/IBE160-2026/G91-vikvald/issues/139) Story 3.1: regelen for definisjonssetninger i mock-modellen
- [#145](https://github.com/IBE160-2026/G91-vikvald/issues/145) Story 3.2: jobbvakten spør bare mens den følger en jobb
- [#149](https://github.com/IBE160-2026/G91-vikvald/issues/149) Story 3.2: tidsgrensen gjelder bare modellkallet
- [#158](https://github.com/IBE160-2026/G91-vikvald/issues/158) Story 3.3: kortruten gir bare spørsmåls- og begrepskort, i opplastingsrekkefølge
- [#176](https://github.com/IBE160-2026/G91-vikvald/issues/176) Story 3.5: grensene serveren setter for et øktresultat
- [#177](https://github.com/IBE160-2026/G91-vikvald/issues/177) Story 3.5: tabellen har egen id, og kroppen leses som JSON uansett innholdstype
- [#184](https://github.com/IBE160-2026/G91-vikvald/issues/184) Story 3.6: emnets kort hentes i fast rekkefølge, og emnesiden teller fra kortlisten
- [#185](https://github.com/IBE160-2026/G91-vikvald/issues/185) Story 3.6: kortlistene for alle emner oppdateres når en jobb er ferdig
- [#190](https://github.com/IBE160-2026/G91-vikvald/issues/190) Story 3.7: tekstområder, trimmet tekst og feilkodene for tomme felt
- [#192](https://github.com/IBE160-2026/G91-vikvald/issues/192) Story 3.7: sperren mot sletting er et vaktregister i content
- [#193](https://github.com/IBE160-2026/G91-vikvald/issues/193) Story 3.7: 404 når et kort rettes eller slettes
- [#199](https://github.com/IBE160-2026/G91-vikvald/issues/199) Story 4.1: vanskelighetsgrad uten valg, og vanskelighetsgrad for flashcards
- [#204](https://github.com/IBE160-2026/G91-vikvald/issues/204) Story 4.1: regelen for mock-quizen ved like begreper og like svar
- [#222](https://github.com/IBE160-2026/G91-vikvald/issues/222) Story 4.4: Uvicorn holder ledige tilkoblinger i 65 sekunder (rettet ustabile Playwright-tester)
- [#247](https://github.com/IBE160-2026/G91-vikvald/issues/247) Story 5.4: tallene på emnekortet hentes per emne fra tellingene til forelesningstabellen
- [#267](https://github.com/IBE160-2026/G91-vikvald/issues/267) Story 6.1: ett ugyldig element i Gemini-svaret velter ikke hele jobben
- [#268](https://github.com/IBE160-2026/G91-vikvald/issues/268) Story 6.1: tom eller blank GOOGLE_CLOUD_PROJECT/VERTEX_MODEL regnes som manglende
- [#269](https://github.com/IBE160-2026/G91-vikvald/issues/269) Story 6.1: manglende gcloud-innlogging stopper ikke oppstarten
- [#273](https://github.com/IBE160-2026/G91-vikvald/issues/273) Story 6.2: sideteksten til Gemini har en grense på 400 000 tegn
- [#274](https://github.com/IBE160-2026/G91-vikvald/issues/274) Story 6.2: instruksene til Gemini er skrevet på norsk bokmål
- [#275](https://github.com/IBE160-2026/G91-vikvald/issues/275) Story 6.2: filnavnet står i anførselstegn i sidemerket til Gemini
- [#279](https://github.com/IBE160-2026/G91-vikvald/issues/279) Story 6.3: regelen for hvilke sider som sendes som bilde
- [#280](https://github.com/IBE160-2026/G91-vikvald/issues/280) Story 6.3: tak på sidebilder per jobb (20 bilder, 15 MB)
- [#281](https://github.com/IBE160-2026/G91-vikvald/issues/281) Story 6.3: ved feil velger appen heller merket enn å stoppe
- [#283](https://github.com/IBE160-2026/G91-vikvald/issues/283) Story 6.3: sidebilder lages også i demomodus
- [#285](https://github.com/IBE160-2026/G91-vikvald/issues/285) Story 6.4: Playwright-testen for testbrukeren hopper over seg selv på en database som ikke var tom
- [#286](https://github.com/IBE160-2026/G91-vikvald/issues/286) Story 6.4: appen starter selv om seed feiler
- [#287](https://github.com/IBE160-2026/G91-vikvald/issues/287) Story 6.4: «tom database» betyr ingen kontoer
- [#288](https://github.com/IBE160-2026/G91-vikvald/issues/288) Story 6.4: to økter på første forelesning, og datoene 21, 14 og 7 dager tilbake
- [#292](https://github.com/IBE160-2026/G91-vikvald/issues/292) Story 6.5: regler for SK-1-testen og testplanen
- [#293](https://github.com/IBE160-2026/G91-vikvald/issues/293) Story 6.5: hvilke innstillinger i .env.example som regnes som hemmelige
- [#302](https://github.com/IBE160-2026/G91-vikvald/issues/302) Story 6.6: eksportskriptet henter stikkprøven gjennom appens API, ikke fra databasen
- [#303](https://github.com/IBE160-2026/G91-vikvald/issues/303) Story 6.6: stikkprøven trekkes tilfeldig med fast frø, og alt tas med når det er færre
- [#304](https://github.com/IBE160-2026/G91-vikvald/issues/304) Story 6.6: CSV-en er én fil med komma, UTF-8 med BOM, og «Riktig svar er lengst» regnes ut mekanisk
- [#305](https://github.com/IBE160-2026/G91-vikvald/issues/305) Story 6.6: vurderingen «faglig feil og feil kilde», og SK-14 regnes bare for flashcards
- [#307](https://github.com/IBE160-2026/G91-vikvald/issues/307) Story 6.6: axe-testene på eksempelemnet lagrer ingen økt
- [#308](https://github.com/IBE160-2026/G91-vikvald/issues/308) Story 6.6: hver side og tilstand sjekkes i både 1280 og 768 px i samme test
- [#312](https://github.com/IBE160-2026/G91-vikvald/issues/312) Story 7.1: «Lag modellkort» ber om inntil 30 modellkort og viser aldri «færre enn valgt»
- [#313](https://github.com/IBE160-2026/G91-vikvald/issues/313) Story 7.1: forsiden i demomodus mister avsluttende tegn, og en punktliste under en linje med bare tegn gir ikke modellkort
- [#314](https://github.com/IBE160-2026/G91-vikvald/issues/314) Story 7.1: forbokstaven er første bokstav i punktet, og huskeregelen lagres slik modellen skrev den
- [#317](https://github.com/IBE160-2026/G91-vikvald/issues/317) Story 7.1: axe-testen på eksempelemnet godtar 5 eller 6 kort på «Markedsmiksen»
- [#320](https://github.com/IBE160-2026/G91-vikvald/issues/320) Story 7.2: tom huskeregel og tomme punkter avvises med FLASHCARD_BACK_REQUIRED
- [#322](https://github.com/IBE160-2026/G91-vikvald/issues/322) Story 7.2: PATCH av modellkort avviser null og felt som ikke hører til typen
- [#329](https://github.com/IBE160-2026/G91-vikvald/issues/329) Story 8.1: typen heter question_kind, og uten type eller omfang blir det kortsvar og 10
- [#330](https://github.com/IBE160-2026/G91-vikvald/issues/330) Story 8.1: typen som lagres, er den studenten valgte, og «+ Lag flere» hopper over kjente spørsmål av begge typer
- [#332](https://github.com/IBE160-2026/G91-vikvald/issues/332) Story 8.1: fritekstspørsmål telles i slette- og kontotekstene også når FEATURE_FREETEXT er av
- [#333](https://github.com/IBE160-2026/G91-vikvald/issues/333) Story 8.1: tabellen freetext_questions har også kolonnen position
- [#334](https://github.com/IBE160-2026/G91-vikvald/issues/334) Story 8.1: med bryteren av og ugyldige valg svarer API-et 422, ikke 404
- [#341](https://github.com/IBE160-2026/G91-vikvald/issues/341) Story 8.2: «Levert · N ord» teller ord skilt med alle slags mellomrom
- [#356](https://github.com/IBE160-2026/G91-vikvald/issues/356) Story 9.1: punktene lagres samlet etter tema, og de 15 første velges etter fil og side
- [#358](https://github.com/IBE160-2026/G91-vikvald/issues/358) Story 9.1: tekniske valg for sammendragstabellene og kontrollen
