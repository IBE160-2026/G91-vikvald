---
title: 'Funn #383: teksten på formelmerket skal stemme også uten formel'
type: 'bugfix'
created: '2026-12-03'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Innhold fra sider med bare figur eller tabell er merket «Inneholder formel – sjekk mot kilden» (#383, brukertesten 02.12.2026).

**Approach (godkjent av Silje 03.12.2026):** Teksten blir «Siden kan ha formel, figur eller tabell – sjekk mot kilden». Regelen for når merket vises, er ikke endret.

</frozen-after-approval>

## Implementation Notes

- Teksten er endret i appen, testene, PRD, `epics.md`, UX-dokumentene, testplanen, brukerreisene og `docs/kvalitet/README.md`.
- Eldre spec-filer, utkast, logger og `docs/ki-prosess/` beholder den gamle teksten, fordi de beskriver hva som gjaldt da.
- Komponenten heter fortsatt `formula-flag`, og databasefeltet `formula_flag`.
- Merket følger også når modellen melder at et tall eller en del av teksten mangler. Da er teksten ikke helt presis, men «kan ha» og «sjekk mot kilden» stemmer fortsatt.

## Review

Uavhengig gjennomgang av en egen KI-agent 03.12.2026: én reell bieffekt og tre småting.

Rettet:
1. Den lengre teksten presset spørsmålet sammen i listene over kort og quizspørsmål studenten ikke kunne, særlig på smale skjermer. Merket og kilden står nå på en egen rad under spørsmålet. En ny nettlesertest sjekker det i 768, 1024 og 1280 px. Den feilet før rettelsen.
2. Gammel ordlyd i `EXPERIENCE.md` og `epic-6-context.md`, og en lang kommentarlinje.

## Godkjenning

Silje prøvde endringen 03.12.2026 og godkjente fletting.
