// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";

import { MissedList } from "./missed-list";

afterEach(cleanup);

function expectFlagRightAboveSource(root: ParentNode) {
  const flag = root.querySelector("[data-slot='formula-flag']");
  expect(flag).not.toBeNull();
  expect(flag!.textContent).toBe("Siden kan ha formel, figur eller tabell – sjekk mot kilden");
  expect(flag!.nextElementSibling?.getAttribute("data-slot")).toBe("source-link");
}

describe("MissedList", () => {
  it("FR-26, UX-DR34: h3, antall og én rad per kort med nummer, spørsmål og kilde", () => {
    render(
      <MissedList
        items={[
          { id: "a", number: 3, front: "Hva skiller en merkevare fra et produkt?", source: { file_name: "merkevare-notater.pdf", page_no: 2 } },
          { id: "b", number: 9, front: "Hva er merkevareassosiasjoner?", source: { file_name: "merkevare-notater.pdf", page_no: 5 } },
        ]}
      />,
    );
    const section = screen.getByRole("region", { name: "Kortene du ikke kunne" });
    expect(within(section).getByRole("heading", { level: 3, name: "Kortene du ikke kunne" })).toBeTruthy();
    expect(within(section).getByText("2 kort").className).toContain("text-ink-muted");
    const rows = within(section).getAllByRole("listitem");
    expect(rows.map((row) => row.textContent)).toEqual([
      "Kort 3:Hva skiller en merkevare fra et produkt?merkevare-notater.pdf, side 2",
      "Kort 9:Hva er merkevareassosiasjoner?merkevare-notater.pdf, side 5",
    ]);
    expect(rows[0].className).toContain("min-h-[56px]");
    expect(section.querySelectorAll("[data-slot='source-link']")).toHaveLength(2);
    expect(section.querySelectorAll("a, button")).toHaveLength(0);
  });

  it("FR-36, UX-DR35: quizvarianten har ingen overskrift og én rad med nummer, spørsmål, kilde, ditt svar, riktig svar og forklaring", () => {
    const { container } = render(
      <MissedList
        kind="quiz"
        items={[
          {
            id: "a",
            number: 4,
            front: "Hvilken av disse beskriver best posisjonering?",
            source: { file_name: "merkevare-notater.pdf", page_no: 7 },
            chosen: "Å velge segmenter",
            correct: "Å skape et tydelig bilde av merket",
            explanation: "Å velge segmenter er målgruppevalg.",
          },
        ]}
      />,
    );
    const list = container.querySelector("[data-slot='missed-list']") as HTMLElement;
    expect(within(list).queryByRole("heading")).toBeNull();
    expect(screen.queryByRole("region")).toBeNull();
    const card = list.querySelector("ul")!;
    for (const name of ["bg-surface", "border-border-card", "rounded-lg", "shadow-lift"]) {
      expect(card.className).toContain(name);
    }
    const rows = within(list).getAllByRole("listitem");
    expect(rows.map((row) => row.textContent)).toEqual([
      "Spørsmål 4:Hvilken av disse beskriver best posisjonering?merkevare-notater.pdf, side 7✗ Ditt svarÅ velge segmenter✓ Riktig svarÅ skape et tydelig bilde av merketÅ velge segmenter er målgruppevalg.",
    ]);
    const number = rows[0].firstElementChild!;
    expect(number.className).toContain("size-[31px]");
    expect(number.className).toContain("border");
    expect(screen.getByText("Hvilken av disse beskriver best posisjonering?").className).toContain("text-item-title");
    expect(screen.getByText("Ditt svar").className).toContain("text-danger");
    expect(screen.getByText("Riktig svar").className).toContain("text-success");
    expect(screen.getByText("Å skape et tydelig bilde av merket").className).toContain("font-semibold");
    const explanation = screen.getByText("Å velge segmenter er målgruppevalg.");
    expect(explanation.className).toContain("text-meta");
    expect(explanation.className).toContain("text-ink-muted");
    for (const symbol of ["✗", "✓"]) {
      expect(within(list).getByText(symbol, { exact: false, selector: "span" }).getAttribute("aria-hidden")).toBe("true");
    }
    expect(list.querySelectorAll("[data-slot='source-link']")).toHaveLength(1);
    expect(list.querySelector("[data-slot='missed-lecture']")).toBeNull();
  });

  it("FR-34: i en quiz på hele emnet står forelesningen under kilden på hver rad", () => {
    const item = {
      source: { file_name: "merkevare-notater.pdf", page_no: 7 },
      chosen: "B",
      correct: "A",
      explanation: "A er riktig.",
    };
    const { container } = render(
      <MissedList
        kind="quiz"
        items={[
          { ...item, id: "a", number: 1, front: "Hva er A?", lecture: "Uke 37: Merkevare" },
          { ...item, id: "b", number: 3, front: "Hva er C?", lecture: "Uke 38: Pris" },
        ]}
      />,
    );
    const rows = within(container.querySelector("[data-slot='missed-list']") as HTMLElement).getAllByRole("listitem");
    expect(rows.map((row) => row.querySelector("[data-slot='missed-lecture']")!.textContent)).toEqual([
      "Forelesning: Uke 37: Merkevare",
      "Forelesning: Uke 38: Pris",
    ]);
    const lecture = rows[0].querySelector("[data-slot='missed-lecture']")!;
    expect(lecture.className).toContain("text-caption");
    expect(lecture.className).toContain("text-ink-muted");
    // Right under the source.
    expect(lecture.previousElementSibling!.getAttribute("data-slot")).toBe("source-link");
    // Read as «Forelesning: …» (the label is visually hidden), not run together with the source.
    expect(lecture.querySelector(".sr-only")!.textContent).toBe("Forelesning: ");
    expect(rows[0].textContent).toContain("merkevare-notater.pdf, side 7Forelesning: Uke 37: Merkevare");
  });

  it("FR-41: et merket kort i feillista har formelmerket rett over kilden", () => {
    const { container } = render(
      <MissedList
        items={[
          { id: "a", number: 1, front: "Hva er elastisitet?", source: { file_name: "formler.pdf", page_no: 1 }, formula_flag: true },
          { id: "b", number: 2, front: "Hva er tilbud?", source: { file_name: "formler.pdf", page_no: 2 }, formula_flag: false },
        ]}
      />,
    );
    const rows = container.querySelectorAll("li");
    expectFlagRightAboveSource(rows[0]);
    expect(rows[1].querySelector("[data-slot='formula-flag']")).toBeNull();
  });

  it("FR-41: et merket quizspørsmål i feillista har formelmerket rett over kilden, også med forelesning", () => {
    const item = {
      number: 1,
      front: "Hva er elastisitet?",
      source: { file_name: "formler.pdf", page_no: 1 },
      chosen: "A",
      correct: "B",
      explanation: "Fordi.",
      formula_flag: true,
    };
    const { container } = render(
      <MissedList kind="quiz" items={[{ ...item, id: "a" }, { ...item, id: "b", lecture: "Uke 1" }]} />,
    );
    const rows = container.querySelectorAll("li");
    expectFlagRightAboveSource(rows[0]);
    expectFlagRightAboveSource(rows[1]);
    expect(rows[1].querySelector("[data-slot='missed-lecture']")).not.toBeNull();
  });

  it("FR-51: friteksten har h3, antall og én rad per spørsmål med nummer, merke i tekst, spørsmål, modellsvar og kilde", () => {
    render(
      <MissedList
        kind="freetext"
        items={[
          {
            id: "a",
            number: 2,
            mark: "missed",
            front: "Forklar Merkevare.",
            modelAnswer: "Merkevare er et navn.",
            source: { file_name: "merkevare.pdf", page_no: 1 },
          },
          {
            id: "b",
            number: 5,
            mark: "partial",
            front: "Forklar Pris.",
            modelAnswer: "Pris er det kunden betaler.",
            source: { file_name: "merkevare.pdf", page_no: 2 },
            formula_flag: true,
          },
        ]}
      />,
    );
    const section = screen.getByRole("region", { name: "Feil og delvis riktig" });
    expect(within(section).getByRole("heading", { level: 3, name: "Feil og delvis riktig" })).toBeTruthy();
    expect(within(section).getByText("2 spørsmål").className).toContain("text-ink-muted");
    const rows = within(section).getAllByRole("listitem");
    expect(rows.map((row) => row.textContent)).toEqual([
      "Spørsmål 2:FeilForklar Merkevare.Merkevare er et navn.merkevare.pdf, side 1",
      "Spørsmål 5:Delvis riktigForklar Pris.Pris er det kunden betaler.Siden kan ha formel, figur eller tabell – sjekk mot kildenmerkevare.pdf, side 2",
    ]);
    expect(rows[1].querySelector("svg[data-icon='partial']")?.getAttribute("aria-hidden")).toBe("true");
    expectFlagRightAboveSource(rows[1]);
    // Her own answer is never part of the list.
    expect(section.textContent).not.toContain("Ditt svar");
  });

  it("FR-50: i en fritekstøkt på hele emnet står forelesningen under kilden på hver rad", () => {
    render(
      <MissedList
        kind="freetext"
        items={[
          {
            id: "a",
            number: 1,
            mark: "partial",
            front: "Forklar Merkevare.",
            modelAnswer: "Merkevare er et navn.",
            source: { file_name: "merkevare.pdf", page_no: 1 },
            lecture: "Uke 37: Merkevare",
          },
        ]}
      />,
    );
    const [row] = within(screen.getByRole("region", { name: "Feil og delvis riktig" })).getAllByRole("listitem");
    const lecture = row.querySelector("[data-slot='missed-lecture']")!;
    expect(lecture.textContent).toBe("Forelesning: Uke 37: Merkevare");
    expect(lecture.className).toContain("text-ink-muted");
    expect(lecture.previousElementSibling?.getAttribute("data-slot")).toBe("source-link");
  });

  it("FR-51: uten forelesning (forelesningsøkt) står ingen forelesning i lista", () => {
    render(
      <MissedList
        kind="freetext"
        items={[
          {
            id: "a",
            number: 1,
            mark: "missed",
            front: "Forklar Merkevare.",
            modelAnswer: "Merkevare er et navn.",
            source: { file_name: "merkevare.pdf", page_no: 1 },
          },
        ]}
      />,
    );
    expect(document.querySelector("[data-slot='missed-lecture']")).toBeNull();
  });
});
