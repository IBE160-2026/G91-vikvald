# Kvaliteten med Gemini (SK-13–SK-17)

Denne mappa viser hvor godt innholdet fra den ekte språkmodellen er: faglige feil (SK-13), riktige kilder (SK-14), quizspørsmålene (SK-15), formlene (SK-16) og om notatene er dekket (SK-17). Den viser også hvilken modell og hvilket tenkenivå som ble brukt, og ventetiden (NFR-17).

**Kontrollen gjøres av Silje, ikke av KI.** Hvert kort og hvert spørsmål vurderes mot læreboka. Tabellene under er tomme til kontrollen er gjort. Arbeidet følges i [#299](https://github.com/IBE160-2026/G91-vikvald/issues/299) (stikkprøven), [#300](https://github.com/IBE160-2026/G91-vikvald/issues/300) (formlene) og [#4](https://github.com/IBE160-2026/G91-vikvald/issues/4) (modellvalget).

**Kreditering.** Innholdet i stikkprøven er laget av Gemini fra eksempelnotatene i appen (se README) og fra *Principles of Marketing* (LibreTexts, CC BY-NC-SA 3.0). Boka legges ikke i repoet.

Demomodellen er ikke med her. Den lager enkelt, mekanisk innhold som bare viser at appen virker (se README).

## Framgangsmåte

**Størrelsen på stikkprøven.** SK-13 og SK-15 sier 50 flashcards og 20 quizspørsmål. Stikkprøven er redusert til 25 flashcards og 10 quizspørsmål på grunn av tiden fram til fristen (beslutningen 2026-12-02 i [`beslutninger.md`](../ki-prosess/beslutninger.md)). Den kan utvides til 50 og 20 hvis det blir tid, men det avgjøres før tallene regnes ut. Utvides den, telles alle vurderte kort og spørsmål med.

1. **Slå på Gemini.** Følg «Bruk Gemini (Vertex AI)» i [README](../../README.md#bruk-gemini-vertex-ai). Noter modellen (`VERTEX_MODEL`) og tenkenivået (`VERTEX_THINKING`) i tabellen under.
2. **Last opp notatene lokalt.** Lag emnet «Markedsføring» i appen med eksempelnotatene og sider fra *Principles of Marketing* (LibreTexts). PDF-en av boka legges ikke i repoet.
3. **Lag innholdet.** Lag flashcards med «Vanlig» (inntil 20) og quiz for hver forelesning. Ta tiden fra du trykker «Lag flashcards» til kortene er ferdige for minst én forelesning (NFR-17).
4. **Eksporter stikkprøven** med kommandoen under. Skriptet trekker 25 flashcards og 10 quizspørsmål fra emnet, med kilde, og skriver en CSV der vurderingen er tom.
5. **Vurder hver rad mot læreboka** (se «Slik fylles vurderingen ut»). Bruk ikke KI til dette.
6. **Regn ut tallene** med `summary` og før dem i tabellene under.
7. **SK-17:** tell overskriftene i notatene, og hvor mange av dem som har minst ett kort. Før tallene i tabellen.
8. **Legg den utfylte CSV-en her** (for eksempel `docs/kvalitet/stikkprove-markedsforing.csv`). Den skal ikke ha personopplysninger: ingen navn, e-poster eller annet om personer i kommentarene.
9. **Er en grense ikke nådd,** skriv i tabellen hva som ble gjort (for eksempel endrede instrukser eller en annen modell) eller hvorfor ingenting ble gjort, med lenke til [`docs/ki-prosess/korrigeringer.md`](../ki-prosess/korrigeringer.md) eller et GitHub-issue.

## Kommandoene

Appen må kjøre (`docker compose up`). Kommandoene kjøres i `backend/`. Skriptet bruker bare appens eget API, på samme måte som nettleseren: det logger inn, finner emnet på navn og henter kortene og spørsmålene. Det kaller ikke språkmodellen.

```bash
cd backend
SK_PASSWORD='<passordet ditt>' uv run python -m scripts.export_quality_sample export \
  --email <e-posten din> --subject "Markedsføring" --flashcards 25 --quiz 10 \
  --out ../docs/kvalitet/stikkprove-markedsforing.csv
```

Uten `SK_PASSWORD` spør skriptet etter passordet. Er det flere kort enn du ber om, trekkes et tilfeldig utvalg med fast frø (`--seed`, standard 1), så samme kommando gir samme utvalg. Er det færre, tas alt med, og skriptet skriver for eksempel «Fant 15 flashcards, ba om 50». Feil passord, et emne som ikke finnes, eller to emner med samme navn stopper skriptet uten å skrive noen fil.

**Skriptet skriver aldri over en fil.** Finnes fila i `--out` fra før, stopper det før det logger inn. Eksporter derfor én gang, og fyll ut vurderingene i den fila. Vil du lage stikkprøven på nytt, velg et annet navn eller slett den gamle fila først.

Når vurderingen er fylt ut:

```bash
cd backend
uv run python -m scripts.export_quality_sample summary ../docs/kvalitet/stikkprove-markedsforing.csv
```

`summary` skriver tallene for SK-13, SK-14 og SK-15, om grensen er nådd, og hvor mange rader som mangler vurdering. En vurdering skriptet ikke kjenner, eller en rad som verken begynner med «Flashcard:» eller «Quiz:», stopper utregningen med raden det gjelder. Så lenge noen rader mangler vurdering, står det «ufullstendig» i stedet for «nådd» eller «ikke nådd».

SK-13, SK-14 og andelen quizspørsmål med nøyaktig ett riktig alternativ regnes bare ut fra radene som er vurdert. Andelen der riktig svar er det lengste, regnes ut fra alle quizradene, fordi den er en mekanisk sammenligning som ikke trenger vurdering.

## Slik fylles vurderingen ut

CSV-en har kolonnene `innhold`, `kilde`, `vurdering` og `kommentar`, skilt med komma. Åpne den i Excel med **Data → Fra tekst/CSV**, velg filopprinnelse **UTF-8** og skilletegn **komma**. Dobbeltklikker du på fila i Excel med norske innstillinger, kan alt havne i én kolonne. Numbers åpner den direkte. Excel med norske innstillinger lagrer CSV med semikolon (`;`). Det går fint: `summary` leser både komma og semikolon.

- **innhold** begynner med «Flashcard:» eller «Quiz:». En quizrad har alternativene A–D, hvilket som er riktig, og «Riktig svar er lengst: ja» eller «nei». Lengden er sammenlignet mekanisk i antall tegn, og likt regnes som ja. «[Formelmerke]» betyr at innholdet har merket «Siden kan ha formel, figur eller tabell – sjekk mot kilden».
- **kilde** er fila og siden innholdet viser til, for eksempel «markedsmiksen.pdf, side 2».
- **vurdering** fylles ut med én av disse:

| Vurdering | Betyr |
| --- | --- |
| `riktig` | Faglig riktig, og kilden viser til en side der innholdet står |
| `faglig feil` | Faglig feil. Feil fagbegrep (for eksempel «Promotering» der notatene sier «Påvirkning») er faglig feil. For quiz også: ikke nøyaktig ett faglig riktig alternativ, eller feil alternativ merket som riktig |
| `feil kilde` | Faglig riktig, men innholdet står ikke på siden kilden viser til |
| `faglig feil og feil kilde` | Begge deler |

- Et kort du er usikker på etter å ha slått opp i læreboka, teller som `faglig feil`.
- **kommentar** er valgfri: hva som var feil, eller hvor innholdet egentlig står.

## Kjente begrensninger

- Er notatene på engelsk, kan Gemini velge norske fagord som er lite brukt i faget. Det engelske ordet står som regel i parentes, og kortene kan redigeres.
- Gemini kan skrive formler som LaTeX-kode (for eksempel `$$\text{verdi} = …$$`), som appen ikke viser som en ferdig formel. Kortet kan redigeres. Funnet under repetisjonsøkta (SK-18), se [#435](https://github.com/IBE160-2026/G91-vikvald/issues/435).

## Resultater

### Modell, tenkenivå og ventetid

Modellen velges ut fra stikkprøven ([#4](https://github.com/IBE160-2026/G91-vikvald/issues/4)) og settes bare i `.env.example`.

| Dato | Modell (`VERTEX_MODEL`) | Tenkenivå (`VERTEX_THINKING`) | Ventetid for 20 flashcards (NFR-17, mål under 2 min) | Forelesning og antall sider |
| --- | --- | --- | --- | --- |
| 2026-12-07 | `gemini-3.5-flash` | `low` | 12 s for 12 kort (appen målte 11 s) | AIDA-modell: aida.pdf og kap. 11.5, 12 sider |
| 2026-12-07 | `gemini-3.5-flash` | `low` | 13 s for 15 kort (appen målte 12 s) | Markedsmiks: markedsmiksen.pdf og kap. 1.1, 6 sider |
| 2026-12-07 | `gemini-3.5-flash` | `low` | under 14 s for 18 kort (appen målte 12 s) | Segmentering: segmentering.pdf og kap. 5.1 og 5.2, 19 sider |

Ingen av forelesningene ga 20 kort, fordi appen lager så mange som notatene har stoff til (inntil 20). Ventetiden er målt med stoppeklokke fra «Lag flashcards» til kortene var ferdige. Målet i NFR-17 er nådd med god margin. Én quiz (Segmentering) feilet etter 155 s med `OutputTokenLimitExceeded` og virket ved nytt forsøk (23 s). Ingenting halvferdig ble lagret.

**Modellvalget ([#4](https://github.com/IBE160-2026/G91-vikvald/issues/4)):** `gemini-3.5-flash` med tenkenivå `low` beholdes. Stikkprøven ga ingen faglige feil og riktig kilde på alle flashcards, og ventetiden er kort. Den eneste svakheten, at riktig svar ofte er lengst, skyldes instruksene og ikke modellen. Derfor ble ingen annen modell prøvd.

### Stikkprøven (SK-13, SK-14, SK-15)

CSV-fil: [`stikkprove-markedsforing.csv`](stikkprove-markedsforing.csv)

Fant skriptet færre enn 25 flashcards eller 10 quizspørsmål, skriv hvor mange stikkprøven faktisk har (for eksempel «20 av 25 flashcards»), og regn andelene ut fra det.

| Krav | Mål | Resultat | Nådd? | Hva ble gjort hvis ikke |
| --- | --- | --- | --- | --- |
| SK-13 faglige feil i 25 flashcards | under 5 % | 0 av 25 (0 %) | ja | |
| SK-14 flashcards med riktig kilde | minst 95 % | 25 av 25 (100 %) | ja | |
| SK-15 quizspørsmål med nøyaktig ett riktig alternativ | alle 10 | 10 av 10 | ja | |
| SK-15 riktig svar er det lengste | høyst 35 % (høyst 3 av 10) | 5 av 10 (50 %) | nei | Instruksene ble strammet inn 4. desember ([#385](https://github.com/IBE160-2026/G91-vikvald/issues/385), PR #406), og to prøver etterpå ga 3 og 4 av 10. Stikkprøven er laget etter endringen og ga 5 av 10, så til sammen 12 av 30 (40 %). Forskjellene er små (3–15 tegn). En instruks alene holder ikke dette under grensen. Det er ikke rettet før kodestoppen. En kontroll i koden som måler lengdene er videre arbeid. |

Vurdert av Silje 8. desember 2026 mot læreboka og notatene. To quizspørsmål (rad 27 og 28) er faglig riktige, men svaret står ikke på siden de viser til. Siden handler om temaet, så svaret er en slutning Gemini har trukket selv. SK-14 gjelder bare flashcards, så dette teller ikke i tabellen, men det viser at kilden på et quizspørsmål ikke alltid kan brukes til å sjekke svaret.

### SK-16: formler

Kort laget fra en side med formler som Silje har skrevet selv. Henger sammen med [#300](https://github.com/IBE160-2026/G91-vikvald/issues/300) og story 6.3.

| Dato | Side | Antall kort | Formlene riktige? | Formelmerket vises? | Kommentar |
| --- | --- | --- | --- | --- | --- |
| – | – | – | – | – | Kuttet 06.12.2026, se [`beslutninger.md`](../ki-prosess/beslutninger.md) |

### SK-17: overskriftene i notatene

| Dato | Overskrifter i notatene | Med minst ett kort | Andel (mål minst 80 %) | Nådd? | Hva ble gjort hvis ikke |
| --- | --- | --- | --- | --- | --- |
| 2026-12-08 | 33 (7 i egne notater, 26 i kapitlene fra boka) | 30 | 91 % | ja | |

Vurdert av Silje mot alle 45 flashcardene i emnet. Avkrysningen står i [`sk17-overskrifter.csv`](sk17-overskrifter.csv). Overskriftene er hentet fra PDF-ene etter skriftstørrelse. Overskrifter som ikke er fagstoff (Learning Objectives, Key Takeaway, Review Questions, References, YouTube Video, Kilde) er ikke telt med. Tre overskrifter har ingen kort: «Creating Offerings That Have Value» og «Communicating Offerings» (kap. 1.1) og «Fordeler med segmentering» (egne notater). Den første opptellingen ble gjort mot de 25 kortene i stikkprøven og ga 28 av 33. Den ble rettet til alle kortene, fordi SK-17 gjelder alt appen lager.
