"""Text helpers for the mock rules (NFR-2a, #372): which lines are headings,
and a term written inside a sentence."""

import re

# A heading is short and has no end punctuation.
MAX_HEADING_WORDS = 8
_NO_HEADING_END = ".!?:;,"
# The line before a heading ends a sentence or introduces something.
_BLOCK_END = ".!?:"
LIST_MARKER = re.compile(r"^\s*(?:[•◦▪\-–*]|\d{1,3}[.)])\s+")
# A line with one of these may be a definition, so it is never a heading.
_VERBS = frozenset({"er", "is"})
# First words that are never names, so they always lose the capital letter.
_ARTICLES = frozenset({"en", "ei", "et", "den", "det", "de", "å", "a", "an", "the"})


def text_lines(text: str) -> list[str]:
    """The lines with text, without spaces at the ends."""
    return [line.strip() for line in text.splitlines() if line.strip()]


def heading_flags(lines: list[str]) -> list[bool]:
    """Whether each line is a heading: at most 8 words, starts with a capital
    letter, no end punctuation and no «er»/«is», after a finished line (or a
    heading, or first), and before a line that starts with a capital letter or
    a list marker. A line in the middle of a wrapped sentence is not one."""
    flags: list[bool] = []
    for index, line in enumerate(lines):
        following = lines[index + 1] if index + 1 < len(lines) else ""
        words = line.split()
        flags.append(
            len(words) <= MAX_HEADING_WORDS
            and line[0].isupper()
            and line[-1] not in _NO_HEADING_END
            and not _VERBS & set(words)
            and (index == 0 or flags[index - 1] or lines[index - 1][-1] in _BLOCK_END)
            and (following[:1].isupper() or LIST_MARKER.match(following) is not None)
        )
    return flags


def inline_term(term: str) -> str:
    """The term as it is written inside a sentence: «Et produkt» -> «et
    produkt», «De fire P-ene» -> «de fire P-ene». A term with another capital
    letter («AIDA-modellen», «Philip Kotler») is left as it is. A name of one
    word («Porter») cannot be told from a term and gets a small letter."""
    first = term.split(" ")[0]
    if first.casefold() in _ARTICLES or not any(char.isupper() for char in term[1:]):
        return term[:1].lower() + term[1:]
    return term
