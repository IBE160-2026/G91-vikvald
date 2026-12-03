import { describe, expect, it } from "vitest";

import { monthLabels, thinLabels, timeLeftPosition, timelineLayout, type TimelineSubjectInput } from "./timeline";

// Tuesday 10.11.2026 at noon, local time, as in mockup 02.
const TODAY = new Date(2026, 10, 10, 12);

// Days in the span 01.09-11.12.2026: the exam 04.12 is day 94, plus 7 days after it.
const SEP_DEC = 102;

function at(daysFromSpanStart: number, total = SEP_DEC): number {
  return daysFromSpanStart / total;
}

const MARKETING: TimelineSubjectInput = {
  id: "a",
  exam_date: "2026-12-04",
  lectures: [
    { id: "l1", date: "2026-09-11", practiced: true },
    { id: "l2", date: "2026-09-18", practiced: false },
  ],
};

describe("semesterlinja: spennet og månedene", () => {
  it("E4, #370: spennet går fra første dag i måneden med første forelesning til en uke etter eksamen", () => {
    const layout = timelineLayout([MARKETING], TODAY);
    expect(layout.months.map((month) => month.long)).toEqual(["SEP", "OKT", "NOV", "DES"]);
    expect(layout.months.map((month) => month.short)).toEqual(["S", "O", "N", "D"]);
    expect(layout.months[0].start).toBe(0);
    expect(layout.months[1].start).toBeCloseTo(at(30));
    expect(layout.months[3].end).toBe(1);
    // 10.11 is day 30 + 31 + 9 = 70 after 01.09.
    expect(layout.todayX).toBeCloseTo(at(70));
  });

  it("E4: på forsiden går spennet over alle emner og årsskiftet (AUG–JAN)", () => {
    const layout = timelineLayout(
      [
        { id: "a", exam_date: "2026-12-04", lectures: [{ id: "l1", date: "2026-08-21", practiced: false }] },
        { id: "b", exam_date: "2027-01-14", lectures: [] },
      ],
      TODAY,
    );
    expect(layout.months.map((month) => month.long)).toEqual(["AUG", "SEP", "OKT", "NOV", "DES", "JAN"]);
    expect(layout.rows.map((row) => row.subjectId)).toEqual(["a", "b"]);
    // 01.08.2026-21.01.2027 is 174 days; 14.01.2027 is day 166.
    expect(layout.rows[1].examX).toBeCloseTo(166 / 174);
  });

  it("#370: lufta etter eksamen går aldri inn i en ny måned", () => {
    const layout = timelineLayout([{ ...MARKETING, exam_date: "2026-12-28" }], TODAY);
    expect(layout.months.map((month) => month.long)).toEqual(["SEP", "OKT", "NOV", "DES"]);
    // 01.09-31.12 is 122 days; 28.12 is day 118.
    expect(layout.rows[0].examX).toBeCloseTo(118 / 122);
    expect(layout.months[3].end).toBe(1);
  });

  it("E4: i dag er alltid med i spennet, også før første forelesning", () => {
    const layout = timelineLayout(
      [{ id: "a", exam_date: "2027-02-10", lectures: [{ id: "l1", date: "2027-01-12", practiced: false }] }],
      TODAY,
    );
    expect(layout.months.map((month) => month.long)).toEqual(["NOV", "DES", "JAN", "FEB"]);
    expect(layout.todayX).toBeGreaterThan(0);
    // The line is dashed from the first lecture, not from today.
    const row = layout.rows[0];
    expect(row.solid).toBeNull();
    expect(row.dashed?.[0]).toBeCloseTo(row.stations[0].x);
    expect(row.dashed?.[1]).toBeCloseTo(row.examX);
  });
});

describe("semesterlinja: linja og stasjonene", () => {
  it("FR-57: heltrukket fra første forelesning til i dag, stiplet fra i dag til eksamen", () => {
    const [row] = timelineLayout([MARKETING], TODAY).rows;
    expect(row.solid?.[0]).toBeCloseTo(at(10));
    expect(row.solid?.[1]).toBeCloseTo(at(70));
    expect(row.dashed?.[0]).toBeCloseTo(at(70));
    // 04.12 is day 30 + 31 + 30 + 3 = 94.
    expect(row.dashed?.[1]).toBeCloseTo(at(94));
    expect(row.examX).toBeCloseTo(at(94));
  });

  it("FR-57: stasjoner fylt etter øvd fra oversikten, med ukenummer og dato, i datorekkefølge", () => {
    const [row] = timelineLayout(
      [{ ...MARKETING, lectures: [MARKETING.lectures[1], MARKETING.lectures[0]] }],
      TODAY,
    ).rows;
    expect(row.stations.map((station) => [station.lectureId, station.practiced, station.week, station.dayMonth])).toEqual([
      ["l1", true, 37, "11.09"],
      ["l2", false, 38, "18.09"],
    ]);
    expect(row.stations[0].x).toBeCloseTo(at(10));
    expect(row.stations[1].x).toBeCloseTo(at(17));
  });

  it("E6: uten forelesninger er det ingen stasjoner, bare stiplet fra i dag til eksamen", () => {
    const layout = timelineLayout([{ id: "a", exam_date: "2026-12-04", lectures: [] }], TODAY);
    const [row] = layout.rows;
    expect(row.stations).toEqual([]);
    expect(row.solid).toBeNull();
    expect(row.dashed?.[0]).toBeCloseTo(layout.todayX);
    expect(row.dashed?.[1]).toBeCloseTo(row.examX);
    // The span is today's month to the exam's month.
    expect(layout.months.map((month) => month.long)).toEqual(["NOV", "DES"]);
  });

  it("#370: når første forelesning er etter eksamen, er linja stiplet fra i dag til eksamen", () => {
    const layout = timelineLayout(
      [{ id: "a", exam_date: "2026-12-04", lectures: [{ id: "l1", date: "2026-12-16", practiced: false }] }],
      TODAY,
    );
    const [row] = layout.rows;
    expect(row.solid).toBeNull();
    expect(row.dashed).toEqual([layout.todayX, row.examX]);
  });

  it("FR-57: eksamen i dag gir ingen stiplet del", () => {
    const layout = timelineLayout([{ ...MARKETING, exam_date: "2026-11-10" }], TODAY);
    const [row] = layout.rows;
    expect(row.dashed).toBeNull();
    expect(row.solid?.[1]).toBeCloseTo(layout.todayX);
    expect(row.examX).toBeCloseTo(layout.todayX);
  });

  it("FR-57: passert eksamen gir heltrukket linje hele veien til eksamen", () => {
    const [row] = timelineLayout([MARKETING], new Date(2026, 11, 10, 12)).rows;
    expect(row.dashed).toBeNull();
    // Today (10.12, day 100) is the latest day, so the span is 108 days.
    expect(row.solid?.[0]).toBeCloseTo(at(10, 108));
    expect(row.solid?.[1]).toBeCloseTo(row.examX);
  });

  it("E4: datoene er kalenderdager, uavhengig av klokkeslettet i dag", () => {
    const early = timelineLayout([MARKETING], new Date(2026, 10, 10, 0, 1));
    const late = timelineLayout([MARKETING], new Date(2026, 10, 10, 23, 59));
    expect(early.todayX).toBe(late.todayX);
  });
});

describe("semesterlinja: etiketter som ville overlappe", () => {
  it("UX-DR11: uten målt bredde vises alle etikettene", () => {
    expect(thinLabels([0.1, 0.11, 0.12], undefined, 40, [0.13])).toEqual([true, true, true]);
    expect(monthLabels(timelineLayout([MARKETING], TODAY).months, undefined)).toEqual(["SEP", "OKT", "NOV", "DES"]);
  });

  it("UX-DR11: stasjoner sju dager fra hverandre på et spor på 500 px tynnes ut, og eksamensetiketten står", () => {
    // Weekly lectures from 04.09 to 27.11, exam 04.12: 7 days are about 29 px on 500 px.
    const xs = Array.from({ length: 13 }, (_, index) => at(3 + index * 7));
    const examX = at(94);
    const shown = thinLabels(xs, 500, 40, [examX]);
    const shownPx = xs.filter((_, index) => shown[index]).map((x) => x * 500);
    expect(shown[0]).toBe(true);
    expect(shown.filter(Boolean).length).toBeLessThan(xs.length);
    for (let i = 1; i < shownPx.length; i += 1) expect(shownPx[i] - shownPx[i - 1]).toBeGreaterThanOrEqual(40);
    for (const px of shownPx) expect(Math.abs(px - examX * 500)).toBeGreaterThanOrEqual(40);
  });

  it("UX-DR11: en måned smalere enn 36 px forkortes til første bokstav", () => {
    const months = timelineLayout([MARKETING], TODAY).months;
    // About 30 days of 102 on 110 px is about 33 px per month.
    expect(monthLabels(months, 110)).toEqual(["S", "O", "N", "D"]);
    expect(monthLabels(months, 800)).toEqual(["SEP", "OKT", "NOV", "DES"]);
  });

  it("#370: den siste måneden kortes ikke av alene, for den har plass etter linja", () => {
    const months = timelineLayout([{ ...MARKETING, exam_date: "2026-12-01" }], TODAY).months;
    // December is 8 of 99 days, about 24 px on 300 px; the others are over 80 px.
    expect(monthLabels(months, 300)).toEqual(["SEP", "OKT", "NOV", "DES"]);
  });

  it("#370: «N uker igjen» står midt mellom i dag og eksamensteksten, og skjules når det ikke er plass", () => {
    // 500 px: today at 200, the exam at 400 with its text from 372.
    expect(timeLeftPosition([0.4, 0.8], [], 500)! * 500).toBeCloseTo((200 + 372) / 2);
    // The stretch is 115 and 117 px.
    expect(timeLeftPosition([0.57, 0.8], [], 500)).toBeNull();
    expect(timeLeftPosition([0.566, 0.8], [], 500)).not.toBeNull();
  });

  it("#370: «N uker igjen» står etter den siste stasjonsteksten før eksamen, aldri oppå den", () => {
    // 1000 px: today at 200, a labelled station at 500 (its text to 518), the exam at 800.
    expect(timeLeftPosition([0.2, 0.8], [0.1, 0.5], 1000)! * 1000).toBeCloseTo((518 + 772) / 2);
    // A station close to the exam leaves no room; one after the exam does not matter.
    expect(timeLeftPosition([0.2, 0.8], [0.7], 1000)).toBeNull();
    expect(timeLeftPosition([0.2, 0.8], [0.9], 1000)! * 1000).toBeCloseTo((200 + 772) / 2);
  });
});
