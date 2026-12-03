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
# A line that ends with one of these goes on in the next line. Not «på», «om» or
# «av», which often end a Norwegian heading, nor «to», which is also a number.
_CONNECTIVES = frozenset({"og", "eller", "som", "til", "and", "or", "of", "the", "a", "an"})
# First words that are never names, so they always lose the capital letter.
_ARTICLES = frozenset({"en", "ei", "et", "den", "det", "de", "å", "a", "an", "the"})


def text_lines(text: str) -> list[str]:
    """The lines with text, without spaces at the ends."""
    return [line.strip() for line in text.splitlines() if line.strip()]


def heading_flags(lines: list[str]) -> list[bool]:
    """Whether each line is a heading: at most 8 words, starts with a capital
    letter, no end punctuation and no «er»/«is», after a finished line, a
    list line or a heading (or first), and before a line that starts with a
    capital letter or a list marker. A line in the middle of a wrapped sentence
    is not one. Of three or more in a row only the first is a heading, for the
    rest is content (a slide without bullets)."""
    flags: list[bool] = []
    for index, line in enumerate(lines):
        following = lines[index + 1] if index + 1 < len(lines) else ""
        words = line.split()
        flags.append(
            len(words) <= MAX_HEADING_WORDS
            and line[0].isupper()
            and line[-1] not in _NO_HEADING_END
            and not _VERBS & set(words)
            and words[-1].casefold() not in _CONNECTIVES
            and (
                index == 0
                or flags[index - 1]
                or lines[index - 1][-1] in _BLOCK_END
                or LIST_MARKER.match(lines[index - 1]) is not None
            )
            and (following[:1].isupper() or LIST_MARKER.match(following) is not None)
        )
    start = 0
    while start < len(flags):
        end = start
        while end < len(flags) and flags[end]:
            end += 1
        if end - start >= 3:
            flags[start + 1 : end] = [False] * (end - start - 1)
        start = end + 1
    return flags


def inline_term(term: str) -> str:
    """The term as it is written inside a sentence: «Et produkt» -> «et
    produkt», «Deler av AIDA» -> «deler av AIDA». The first word is left as it is
    when it has another capital letter («AIDA-modellen») or a name follows
    («Philip Kotler»). A name of one word («Porter») cannot be told from a term
    and gets a small letter."""
    first, _, rest = term.partition(" ")
    abbreviation = any(char.isupper() for char in first[1:])
    name = rest[:1].isupper() and rest[1:2].islower()
    if first.casefold() in _ARTICLES or not (abbreviation or name):
        return term[:1].lower() + term[1:]
    return term
