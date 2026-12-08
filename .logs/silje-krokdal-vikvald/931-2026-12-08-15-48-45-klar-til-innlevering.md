# Klar til innlevering

## 2026-12-08 kl. 15:48 — Silje Krokdal Vikvald

### Oppgave
Silje spurte om alt annet enn refleksjonsrapporten er klart til innlevering. KI sjekket repoet mot vurderingskriteriene og fylte ut det som manglet, etter godkjenning.

### Plan
- Sjekke åpne issues og pull requests, CI, personopplysninger, uferdige merker, kodeendringer siden ren kopi, testplanen og KI-sporet.
- Kjøre backend- og frontendtestene. Playwright ble ikke kjørt mot Siljes app, fordi den bruker Gemini og hennes data.
- Branch `docs/testplan-resultater` fra `main`.

### Resultat
- **Funn:** 16 tomme resultatruter i testplanen, og `prompts.md` var ikke oppdatert siden 26.11. Ellers var alt i orden: ingen e-poster eller prosjekt-ID i repoet, ingen uferdige merker, og ingen kode endret siden ren kopi 07.12.
- **Testene på `14be779`:**
  - frontend 1119 av 1119
  - backend 1064 av 1069 lokalt
  - GitHub Actions grønne på samme commit
- **De fem lokale feilene** kom av `.env`: testene sjekker at oppstarten stopper uten innstillingene for Gemini. KI flyttet `.env` bort i noen sekunder uten å lese den, og `test_vertex.py` ble 35 av 35. Fila er lagt tilbake.
- **Testplanen** har resultatene for SK-2–SK-22 og avsnittet «Kjøringen 08.12» (`a69313c`). `test_testplan.py` 8 av 8.
- **`prompts.md`** har to ordrette prompts fra i dag (`21769ba`).

### Åpne punkter
Ingen.
