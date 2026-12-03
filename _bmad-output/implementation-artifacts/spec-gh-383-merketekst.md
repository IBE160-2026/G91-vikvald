---
title: 'Funn #383: teksten på formelmerket skal stemme også uten formel'
type: 'bugfix'
created: '2026-12-03'
status: 'in-review'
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
