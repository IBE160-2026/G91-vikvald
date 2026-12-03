---
title: 'Funn #372, del 1: si hva begrepskortet ber om'
type: 'bugfix'
created: '2026-12-03'
status: 'done'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-G91-vikvald-2026-11-10/EXPERIENCE.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** Begrepskort har «SPØRSMÅL» over et enkelt ord, så det ser ut som spørsmålet mangler (#372, funnet av Silje 27.11.2026, meldt på nytt 02.12 og 03.12).

**Approach (avtalt med Silje):** Begrepskort (`concept`) får «FORKLAR BEGREPET». Kort med et spørsmål (`qa`) beholder «SPØRSMÅL». Gjelder både demomodus og Gemini.

Bedre demoinnhold (punkt 2 i issuet og kommentaren om sammendraget) tas i en egen pull request.

</frozen-after-approval>

## Implementation Notes

- Modellkort beholder «SPØRSMÅL».
- Et begrepskort som studenten har rettet slik at forsiden slutter med «?», får «SPØRSMÅL».

## Review

Uavhengig gjennomgang av en egen KI-agent 03.12.2026. Ingen alvorlige funn. Rettet: to manglende tester (modellkort, og spørsmålskort uten «?»), unntaket for «?» i `EXPERIENCE.md` og en utdatert kommentar. Åpent for Silje: feltet i «Rediger» heter «Spørsmål» også på begrepskort.
- Playwright i demomodus, sammen med notatet fra #392: flashcard-økten, hurtigtastene og brukerreisene er grønne.

Silje prøvde endringen 03.12.2026 og godkjente fletting. Feltet i «Rediger» skal hete «Begrep» på begrepskort, og det tas i neste pull request for #372.
