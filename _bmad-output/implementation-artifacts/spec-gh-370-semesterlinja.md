---
title: 'Funn #370: gjør semesterlinja tydeligere'
type: 'bugfix'
created: '2026-12-03'
status: 'in-progress'
route: 'oneshot'
review_loop_iteration: 0
context:
  - '{project-root}/_bmad-output/planning-artifacts/ux-designs/ux-G91-vikvald-2026-11-10/DESIGN.md'
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** På semesterlinja ser «Du er her» og «I dag» like ut, eksamen mangler tekst på to av tre varianter, linja fortsetter tomt etter eksamen, og forklaringen ligner ikke linja (#370, funnet av Silje 27.11.2026).

**Approach (avtalt med Silje 27.11.2026, se issuet):**
1. «Du er her» fjernes. Forelesningen som er åpen, har ringen og navn og dato («Markedsmiksen · 06.11»). «I dag» er den eneste merkelappen.
2. «Eksamen» og datoen står under firkanten på forsiden, emnesiden og forelesningssiden. «N uker igjen» står på den stiplede linja.
3. Tidslinja slutter ved eksamen pluss litt luft, ikke ved slutten av måneden.
4. Forklaringen har emnets farge når bare ett emne vises, og er nøytral med flere. Firkanten i forklaringen er lik den på linja (svart med hvitt hull).
5. Fremdriftslinja på emnekortet («1 av 3 forelesninger øvd») har emnets farge.

At linja skal vise hele semesteret (#371), er ikke med.

</frozen-after-approval>

## Implementation Notes
- Lufta etter eksamen er en uke, men aldri inn i en ny måned (`timeline.ts`).
- «N uker igjen» vises bare når det er plass under den stiplede linja. Tiden igjen står uansett i teksten til venstre.
- Navnet på forelesningen står midt over ringen og flyttes inn ved kantene. Et langt navn kortes av, aldri datoen.
- `DESIGN.md` er oppdatert. Skissene er ikke endret.
