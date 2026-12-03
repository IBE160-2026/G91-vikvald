"""The text helpers for the mock rules (NFR-2a, #372)."""

import pytest

from app.modules.generation.flashcards import definition_term, sentences
from app.modules.generation.mock_text import heading_flags, inline_term


@pytest.mark.parametrize(
    ("term", "expected"),
    [
        ("Et produkt", "et produkt"),
        ("Å skape tilbud", "å skape tilbud"),
        ("Segmentering", "segmentering"),
        ("De fire P-ene", "de fire P-ene"),
        ("The marketing mix", "the marketing mix"),
        # Another capital letter: a name or an abbreviation.
        ("AIDA-modellen", "AIDA-modellen"),
        ("Philip Kotler", "Philip Kotler"),
    ],
)
def test_372_begrepet_har_liten_forbokstav_inne_i_en_setning(term: str, expected: str) -> None:
    assert inline_term(term) == expected


def test_372_overskriften_blir_ikke_en_del_av_definisjonen() -> None:
    found = sentences("Definisjon av markedsføring\nMarkedsføring er å skape verdi.\nMarkedsmiksen\nPris er en del.")
    assert found == ["Markedsføring er å skape verdi.", "Pris er en del."]
    assert [definition_term(sentence) for sentence in found] == ["Markedsføring", "Pris"]


def test_372_en_setning_over_flere_linjer_er_ikke_en_overskrift() -> None:
    text = "Merkevare er et navn som\nCoca-Cola eller\nFreia bruker.\nPris er det kunden betaler."
    assert sentences(text) == ["Merkevare er et navn som Coca-Cola eller Freia bruker.", "Pris er det kunden betaler."]


@pytest.mark.parametrize(
    "line",
    [
        "Pris er viktig",
        "en liten bokstav først",
        "Dette er en altfor lang linje til å kunne være en overskrift",
        "Linja slutter med punktum.",
        "• Et kulepunkt",
    ],
)
def test_372_linjer_som_ikke_er_overskrifter(line: str) -> None:
    assert heading_flags([line, "Neste linje."]) == [False, False]


def test_372_den_siste_linja_er_aldri_en_overskrift() -> None:
    assert sentences("Pris\nPlass") == ["Plass"]
    assert sentences("Pris") == ["Pris"]
