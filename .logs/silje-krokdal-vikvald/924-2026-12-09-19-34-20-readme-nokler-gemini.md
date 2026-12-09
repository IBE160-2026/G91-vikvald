# README: nøkler til Gemini

## 2026-12-09 kl. 19:34 — Silje Krokdal Vikvald

### Oppgave
Silje fikk beskjed i forelesning om at refleksjonsrapporten skal leveres som egen .md-fil og ikke ligge i repoet. Deretter spurte hun om README dokumenterer hvilke API-nøkler appen trenger, om det er forståelig, og ba om at det gjøres enkelt for sensor å forstå.

### Plan
- Notere beskjeden om rapporten og foreslå hva som må endres i repoet (venter på svar).
- Sjekke README og `.env.example` for nøkler, vurdere hvor forståelig teksten er, og rette det på egen branch med PR.

### Resultat
- Beskjeden om rapporten er lagret i KI-minnet. Ingenting er endret i repoet for den ennå.
- README sier nå i Gemini-avsnittet at det ikke trengs API-nøkkel, at Gemini koster penger, og hvorfor steg 2 (mellomlagring av) skal gjøres selv om appen virker uten. `.env.example` har fått rettet to utdaterte kommentarer (`bc8d297`).
- KI foreslo først å kalle steg 2 valgfritt, men det ville sagt imot NFR-5. Ført i `korrigeringer.md`, `beslutninger.md` og `prompts.md` (`2c87240`).
- Branch `docs/readme-nokler-gemini`.

### Åpne punkter
- Bestem hva som skjer med malen `docs/refleksjonsrapport.md` nå som rapporten skal leveres utenfor repoet: fjerne den, rette lenken i `rapport-grunnlag.md` og oppdatere #377.
