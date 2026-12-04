"""Garbled text in a model's answer (#382).

Gemini once answered with control characters where æ, ø and å should be:
U+0006 for æ (U+00E6), U+0008 for ø (U+00F8) and U+0005 for å (U+00E5), so
«består» became «best\\x05r». Such text cannot be repaired safely (U+0005 may
also be Å), so the pipeline throws the item away and asks the model once more.
"""

import re
import unicodedata
from typing import Any

# Line breaks and tabs are ordinary text.
_ALLOWED = frozenset("\n\r\t")
# The control characters (Unicode category Cc) except the allowed ones.
_CONTROL = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f-\x9f]")


def _is_garbled_char(char: str) -> bool:
    # Cc: control characters. Cs: half of a surrogate pair, which is no character.
    # «�» (U+FFFD) is not here: PDF text has it for signs that could not be read.
    return char not in _ALLOWED and unicodedata.category(char) in ("Cc", "Cs")


def is_garbled(value: Any) -> bool:
    """Whether any text in the item (also inside lists and dicts) has a control
    character or half a surrogate pair."""
    if isinstance(value, str):
        return any(_is_garbled_char(char) for char in value)
    if isinstance(value, dict):
        return any(is_garbled(part) for part in value.values())
    if isinstance(value, (list, tuple)):
        return any(is_garbled(part) for part in value)
    return False


def without_control_characters(text: str) -> str:
    """Page text with each control character as a space. Some PDFs have them
    (e.g. as bullets); they would otherwise follow the text into the content,
    and is_garbled would throw it away."""
    return _CONTROL.sub(" ", text)
