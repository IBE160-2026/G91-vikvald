import type { Flashcard } from "./types";

// Whether the front is a term to explain (#372): a concept card, unless its front
// ends as a question (after «Rediger»).
export function asksForTerm(card: Flashcard): boolean {
  return card.kind === "concept" && !card.front.trimEnd().endsWith("?");
}
