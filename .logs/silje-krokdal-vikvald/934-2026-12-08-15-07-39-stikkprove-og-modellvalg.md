# Stikkprøve og modellvalg

## 2026-12-08 kl. 15:07 — Silje Krokdal Vikvald

### Oppgave
Ny dag med sju dager til fristen. Silje valgte å starte med stikkprøven med Gemini (#299): vurdere kortene mot læreboka, føre tallene for SK-13–SK-15, SK-17 og ventetiden (NFR-17) i `docs/kvalitet/README.md`, og velge modell (#4).

### Plan
- Egen branch `kvalitet/stikkprove-299`, med den uvurderte eksporten committet først.
- KI regnet ut det som kan måles mekanisk (riktig svar lengst, svarlengder, engelske parenteser i svaralternativene).
- Silje vurderte hver rad selv mot læreboka, etter beslutningen 2026-11-13 om at KI ikke vurderer KI-innhold.
- KI hentet kildene og lagde avkrysningslister, regnet ut tallene og viste all tekst til godkjenning før den ble lagret.

### Resultat
- **Branch `kvalitet/stikkprove-299`, PR #434** (lukker #299). Commits: `1a089b1` uvurdert eksport, `8885e8c` SK-15 lengst, `09a3216` beslutning SK-15, `a27732b` Siljes vurdering, `a598822` SK-13–SK-15, `5d05334` modell og ventetid, `980712d` beslutning modell, `0ae8eba` avkrysning SK-17, `788731e` SK-17.
- **Tall:**
  - SK-13: 0 av 25 flashcards med faglige feil (nådd)
  - SK-14: 25 av 25 med riktig kilde (nådd)
  - SK-15: 10 av 10 med nøyaktig ett riktig alternativ (nådd)
  - SK-15: riktig svar lengst i 5 av 10 (ikke nådd). Med de to prøvene etter #406 er det 12 av 30. Forskjellene er 3–15 tegn. Silje valgte å føre det ærlig uten ny quiz. En kontroll i koden er videre arbeid.
  - SK-17: 30 av 33 overskrifter (91 %, nådd)
  - NFR-17: 11–14 s for 12–18 kort (nådd)
- Ingen engelske parenteser i svaralternativene. Regelen fra #386 virket.
- To quizspørsmål (rad 27 og 28) er faglig riktige, men svaret står ikke på siden de viser til. Det er nevnt under tabellen, siden SK-14 bare gjelder flashcards.
- **Modell:** `gemini-3.5-flash` med `low` beholdes, slik `.env.example` allerede har. #4 er lukket med kommentar.
- **Rad 5 (formelen):** Silje var først usikker fordi formelen ikke vistes ferdig formatert. Etter å ha sett den skrevet ut vurderte hun den som riktig.
- **SK-17:** første opptelling ble gjort mot de 25 kortene i stikkprøven (28 av 33). Den ble rettet til alle 45 kortene i emnet, og det er skrevet i README.
- **Underveis:**
  - Numbers lagret vurderingene i Dokumenter og iCloud i stedet for repoet. KI fant fila og førte vurderingene inn med de faste ordene etter Siljes godkjenning.
  - Silje skrev «28 og 29» i chatten, men fila hadde 27 og 28. Hun bekreftet at fila var riktig.
  - To kontoer har et emne som heter «Markedsføring». KI filtrerte først bare på navn og fikk feil antall kort, men rettet det før lista ble laget.
  - Kildene (læreboka) ble hentet fra appens lagring til en midlertidig mappe utenfor repoet. Ingen lærebok er lagt i repoet.
- Lukket i `issues.md`: modellvalget (#4, to linjer), stikkprøven, svarlengdene og ventetiden (#299).

### Åpne punkter
- Refleksjonsrapporten (#377) skal nevne at SK-15 (riktig svar lengst) ikke er nådd, med en kodekontroll som videre arbeid, og at kilden på et quizspørsmål ikke alltid kan brukes til å sjekke svaret.
