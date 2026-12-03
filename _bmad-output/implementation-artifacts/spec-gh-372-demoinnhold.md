---
title: 'Funn #372, del 2: bedre formuleringer i demoinnholdet'
type: 'bugfix'
created: '2026-12-03'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Demomodellen lager «Hva er Et produkt?», modellkort med en hel setning på forsiden, og sammendrag med filnavn som tema og overskrifter midt i setningene (#372, funnet av Silje 27.11.2026).

**Approach (avtalt med Silje 03.12.2026):**
1. Liten forbokstav inne i setninger: «Hva er å skape tilbud?», «Forklar målgruppe.»
2. Modellkortene får en forside som gir mening, for eksempel «Forklar de fire P-ene.»
3. Sammendraget hopper over overskriftene og bruker dem som tema i stedet for filnavnet.
4. Feltet i «Rediger» heter «Begrep» på begrepskort.

**Valgt bort av Silje:** at demomodellen lager både begrepskort og spørsmålskort.

</frozen-after-approval>

## Implementation Notes

- Et navn på ett ord («Porter») kan ikke skilles fra et begrep og får liten forbokstav.
- Tomt felt på et begrepskort gir «Skriv inn begrepet.»
- Plassholderlinja øverst i `aida.md` blir tema på side 1 i sammendraget til Siljes eget notat erstatter den (#13).
- Boksen «Sammendraget er laget av en språkmodell» i demomodus er ikke endret.

## Review

Uavhengig gjennomgang av en egen KI-agent 03.12.2026: én reell feil og seks mindre funn.

Rettet:
1. Med to punktlister på samme side kunne det ene modellkortet forsvinne.
2. En linje som slutter med «til», «og» eller lignende, regnes ikke lenger som overskrift.
3. Mange korte linjer etter hverandre regnes som innhold, ikke overskrifter.
4. Testene av reglene er strengere.

Kjente begrensninger som ikke rettes, fordi demomodellen skal være enkel:
- «Det er …» under flere overskrifter gir bare ett kort, «Det».
- En bunntekst på flere linjer kan bli tema på neste side i sammendraget.
- En kort linje før et navn («Den norske dagligvarekjeden / Rema 1000 er …») kan bli tatt for en overskrift.
- Har en forelesning modellkort fra før denne endringen, kan «Lag flere» lage ett av dem på nytt med den nye forsiden.
- Sammendraget har ett punkt per side. Står to steg på samme side, kommer bare det første med, for eksempel «Handling» i plassholderen for AIDA. Løses i Siljes eget notat med ett steg per side (#13).

## Godkjenning

Silje prøvde endringen 03.12.2026, fant at «Handling» mangler i sammendraget for AIDA-modellen, og godkjente fletting.
