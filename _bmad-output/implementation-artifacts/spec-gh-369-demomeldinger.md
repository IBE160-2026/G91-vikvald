---
title: 'Funn #369: si hva demomodellen gjorde når den ikke lager noe nytt'
type: 'bugfix'
created: '2026-12-03'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** I demomodus står det «Notatene ga ikke grunnlag for …» også når demomodellen har laget alt den kan. Det høres ut som om notatene er dårlige (#369, funnet av Silje 27.11.2026).

**Approach (tekstene er godkjent av Silje 03.12.2026), bare i demomodus:**
- Ingenting nytt: «Demomodellen fant ikke noe nytt å lage fra disse notatene. Den følger enkle regler og lager ikke det samme to ganger.»
- Færre enn valgt: «Det ble laget 3 av inntil 20 flashcards. Demomodellen fant ikke flere i disse notatene.»
- For få punkter til sammendrag: «Demomodellen lager høyst ett punkt per side, og et sammendrag trenger minst 5 punkter. Har du et sammendrag fra før, er det beholdt.»
- Merknaden på sammendragssiden: «Sammendraget er laget av en testmodell. Sjekk viktige punkter mot kilden.»

Med Gemini er alle tekstene som før.

</frozen-after-approval>

## Implementation Notes

- Jobben lagrer ikke hvorfor ingenting ble laget (alt fantes fra før, eller ingen regel passet). Tekstene er derfor skrevet slik at de stemmer i begge tilfeller, og backend er ikke endret.
- Raden venter med resultatet til `/api/config` har svart, så teksten ikke bytter etter at skjermleseren har lest den.
- «Testmodell» og de tre meldingene følger modusen appen kjører i nå, ikke modusen innholdet ble laget i. Byttes modus etter en jobb, kan resultatet av den jobben få teksten til den andre modusen. Jobben lagrer ikke modusen, og det endres ikke her.

## Review

Uavhengig gjennomgang av en egen KI-agent 03.12.2026: ingen alvorlige funn, fire mindre og to småting.

Rettet:
1. Skjermleseren kunne få Gemini-teksten i demomodus når `/api/config` svarte etter at jobben var ferdig.
2. Feilet `/api/config`, kunne resultatet og «Prøv igjen» forsvinne mens den ble hentet på nytt.
3. Ventingen på `/api/config` hadde ingen test.
4. `EXPERIENCE.md` nevner nå meldingene blant forskjellene i demomodus.

Ikke rettet: modusbytte etter en jobb (se over), og at meldingen på andre sider bruker Gemini-teksten hvis `/api/config` ikke har svart.

## Godkjenning

Silje prøvde endringen 03.12.2026, og alt fungerte.
