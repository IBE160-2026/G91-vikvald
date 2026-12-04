---
title: 'Funn #382: lagre aldri tekst uten æ, ø og å fra Gemini'
type: 'bugfix'
created: '2026-12-04'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** I én jobb med `gemini-3.5-flash` ble fire fritekstspørsmål lagret med kontrolltegn i stedet for æ, ø og å (#382, funnet av Silje i brukertesten 02.12.2026). Kontrollen før lagring godtok tegnene.

**Approach (fra issuet):** Forkast tekst med kontrolltegn for alle innholdstyper, og be modellen om et nytt svar én gang.

</frozen-after-approval>

## Implementation Notes

- Tegnene følger et mønster: æ er U+00E6 og ble U+0006, å er U+00E5 og ble U+0005, ø er U+00F8 og ble U+0008. Ett siffer i koden er borte. Det tyder på en feil i tegnkodingen i svaret, men råsvaret er ikke lagret, så det er ikke bekreftet.
- Teksten repareres ikke automatisk. U+0005 kan for eksempel også være Å.
- Begge forsøkene deler tidsgrensen på 3 minutter (FR-21). Svaret med flest gyldige elementer brukes, og er de like, det med færrest ødelagte. Har det første svaret nok, spørres det ikke igjen. Feiler det andre forsøket, brukes det første.
- Er alt ødelagt begge gangene, vises «Vi klarte ikke å lage … Prøv igjen.», ikke «Notatene ga ikke grunnlag …».
- Kontrolltegn i selve PDF-teksten blir mellomrom før teksten sendes til modellen. Ellers kunne brukbart innhold bli forkastet.
- Tegnet «�» forkastes ikke. Det kommer fra PDF-er med symboler som ikke kan leses.
- Et nytt forsøk er et ekstra kall til Gemini, men bare når svaret er ødelagt.
- De fire ødelagte spørsmålene er ikke lenger i databasen til Silje (sjekket 04.12.2026). Ikke noe annet innhold der har kontrolltegn.

## Review

Uavhengig gjennomgang av en egen KI-agent 04.12.2026: ingen alvorlige funn, seks små.

Rettet:
1. Var to svar like gode, ble det første valgt selv om det andre var uten feil.
2. Appen spurte på nytt også når det første svaret hadde nok innhold.
3. Testen av den felles tidsgrensen ville vært grønn også uten felles grense.

Kjente begrensninger:
- Er begge svarene delvis ødelagt, kan det fortsatt stå «Notatene ga ikke grunnlag for flere.» Slik er det også når annet innhold forkastes (FR-18).
- I uvanlige PDF-er kan et kontrolltegn som betyr linjeskift, bli et mellomrom.

## Godkjenning

Silje godkjente fletting 04.12.2026 uten å prøve rettelsen, fordi feilen bare kommer av og til. Vanlig generering med Gemini prøves sammen med #385 og #386.
