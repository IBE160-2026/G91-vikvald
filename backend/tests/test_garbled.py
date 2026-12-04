"""Garbled text from the model is never stored, and the model is asked once
more (#382, FR-18, FR-21, FR-38, AR-4)."""

import asyncio
import logging
from typing import Any

import pytest
from httpx import AsyncClient
from sqlalchemy.ext.asyncio import AsyncEngine

from app.main import app
from app.modules.generation import service
from app.modules.generation.garbled import is_garbled, without_control_characters
from app.modules.generation.port import GenerationOptions, Page
from app.modules.generation.providers import get_generator
from tests.test_files import _log_in_new_user, _new_lecture, _upload
from tests.test_jobs import FIXTURE, _cards, _finish_jobs, _latest, _start, no_jobs_left  # noqa: F401

# What Gemini gave 2026-12-02: «består», «kjøperens» and «følge» without æ, ø and å.
GARBLED = "Hvilke to deler best\x05r kj\x08perens svarte boks av i f\x08lge modellen?"


@pytest.mark.parametrize(
    "value",
    [GARBLED, "l\x06re", "\x00", "\x7f", "\x85", "\x0crac{1}{2}", "\ud83d", ["fint", GARBLED], {"a": {"b": [GARBLED]}}],
)
def test_fr38_382_kontrolltegn_gjenkjennes_ogsaa_inni_lister_og_objekter(value: object) -> None:
    assert is_garbled(value)


@pytest.mark.parametrize(
    "value",
    ["Består kjøperens svarte boks av læring?", "to\nlinjer\r\nog\ttab", "– « » € é 😀 ∑ �", "", None, 3, ["fint"], {"a": 1}],
)
def test_fr38_382_vanlig_tekst_er_ikke_odelagt(value: object) -> None:
    assert not is_garbled(value)


def test_fr38_382_sidetekst_faar_mellomrom_for_kontrolltegn() -> None:
    assert without_control_characters("\x07 Pris\x02er\nto\tæøå �") == "  Pris er\nto\tæøå �"


@pytest.fixture
async def lecture(client: AsyncClient) -> str:
    await _log_in_new_user(client)
    lecture_id = await _new_lecture(client)
    assert (await _upload(client, lecture_id, FIXTURE.read_bytes(), "definisjoner.pdf")).status_code == 201
    return lecture_id


def _use_answers(*answers: list[str] | Exception | float, delay: float = 0) -> list[int]:
    """A model that gives one card per front in the next answer, raises it, or
    sleeps that many seconds. `delay` comes before every answer. Returns the list its calls are counted in."""
    calls: list[int] = []

    class AnswersGenerator:
        async def generate(self, kind: str, pages: list[Page], options: GenerationOptions) -> list[dict[str, Any]]:
            answer = answers[len(calls)]
            calls.append(1)
            await asyncio.sleep(delay)
            if isinstance(answer, Exception):
                raise answer
            if isinstance(answer, float):
                await asyncio.sleep(answer)
                return []
            return [
                {"kind": "qa", "front": front, "back": "Svar.", "file_id": pages[0].file_id, "page_no": 1}
                for front in answer
            ]

    app.dependency_overrides[get_generator] = AnswersGenerator
    return calls


async def _run(client: AsyncClient, lecture_id: str) -> tuple[Any, ...]:
    assert (await _start(client, lecture_id)).status_code == 202
    await _finish_jobs()
    [job] = await _latest(client, lecture_id)
    return job["status"], job["created"], job["discarded"], job["error_code"]


async def test_fr38_382_odelagt_svar_gir_ett_nytt_forsok_som_lagres(
    client: AsyncClient, lecture: str, engine: AsyncEngine, caplog: pytest.LogCaptureFixture
) -> None:
    calls = _use_answers([GARBLED, "Hva er pris?"], ["Hva består pris av?", "Hva er pris?"])
    with caplog.at_level(logging.WARNING):
        assert await _run(client, lecture) == ("done", 2, 0, None)
    assert len(calls) == 2
    assert [card.front for card in await _cards(engine)] == ["Hva består pris av?", "Hva er pris?"]
    # The log has the count, never the text.
    assert "1 garbled item(s)" in caplog.text
    assert "Hvilke to deler" not in caplog.text


async def test_fr38_382_godt_svar_sporres_det_bare_om_en_gang(client: AsyncClient, lecture: str) -> None:
    calls = _use_answers(["Hva er pris?", ""])
    assert await _run(client, lecture) == ("done", 1, 1, None)
    assert len(calls) == 1


async def test_fr38_382_delvis_odelagt_to_ganger_lagrer_bare_de_hele(
    client: AsyncClient, lecture: str, engine: AsyncEngine
) -> None:
    calls = _use_answers(["Hva er A?", "Hva er B?", GARBLED], ["Hva er C?", GARBLED, GARBLED])
    assert await _run(client, lecture) == ("done", 2, 1, None)
    assert len(calls) == 2
    assert [card.front for card in await _cards(engine)] == ["Hva er A?", "Hva er B?"]


async def test_fr38_382_alt_odelagt_to_ganger_feiler_og_skylder_ikke_paa_notatene(
    client: AsyncClient, lecture: str, engine: AsyncEngine
) -> None:
    calls = _use_answers([GARBLED], [GARBLED])
    assert await _run(client, lecture) == ("failed", None, None, "GENERATION_FAILED")
    assert len(calls) == 2
    assert await _cards(engine) == []


async def test_fr38_382_feiler_det_andre_forsoket_brukes_det_forste(
    client: AsyncClient, lecture: str, engine: AsyncEngine
) -> None:
    _use_answers(["Hva er A?", GARBLED], RuntimeError("nede"))
    assert await _run(client, lecture) == ("done", 1, 1, None)
    assert [card.front for card in await _cards(engine)] == ["Hva er A?"]


async def test_fr38_382_begge_forsokene_deler_tidsgrensen(
    client: AsyncClient, lecture: str, engine: AsyncEngine, monkeypatch: pytest.MonkeyPatch
) -> None:
    # Each call takes 0.6 s: both fit a limit of 1 s alone, but not together.
    monkeypatch.setattr(service, "GENERATION_TIMEOUT_SECONDS", 1)
    calls = _use_answers(["Hva er A?", GARBLED], ["Hva er B?", "Hva er C?"], delay=0.6)
    assert await _run(client, lecture) == ("done", 1, 1, None)
    assert len(calls) == 2
    assert [card.front for card in await _cards(engine)] == ["Hva er A?"]


async def test_fr38_382_nok_hele_elementer_gir_ikke_nytt_forsok(client: AsyncClient, lecture: str) -> None:
    calls = _use_answers([*(f"Hva er {n}?" for n in range(20)), GARBLED])
    assert await _run(client, lecture) == ("done", 20, 1, None)
    assert len(calls) == 1


async def test_fr38_382_et_helt_svar_uten_elementer_er_ikke_en_feil(client: AsyncClient, lecture: str) -> None:
    # The second answer is clean and says there is nothing to make.
    _use_answers([GARBLED], [])
    assert await _run(client, lecture) == ("done", 0, 0, None)


async def test_fr38_382_sammendrag_med_odelagte_punkter_sier_ikke_at_notatene_er_for_tynne(
    client: AsyncClient, lecture: str
) -> None:
    class SummaryGenerator:
        async def generate(self, kind: str, pages: list[Page], options: GenerationOptions) -> list[dict[str, Any]]:
            point = {"theme": "Pris", "file_id": pages[0].file_id, "page_no": 1}
            return [{**point, "text": text} for text in ["A.", "B.", "C.", "D.", GARBLED]]

    app.dependency_overrides[get_generator] = SummaryGenerator
    assert (await _start(client, lecture, {"kind": "summary"})).status_code == 202
    await _finish_jobs()
    [job] = await _latest(client, lecture)
    assert (job["status"], job["error_code"]) == ("failed", "GENERATION_FAILED")


async def test_fr38_382_kontrolltegn_i_notatene_naar_ikke_modellen(client: AsyncClient, lecture: str, monkeypatch: pytest.MonkeyPatch) -> None:
    real_pages = service.pages_for_lecture

    async def pages_with_bullets(*args: Any) -> Any:
        return [(file_id, page_no, "\x07 " + text, name, image) for file_id, page_no, text, name, image in await real_pages(*args)]

    monkeypatch.setattr(service, "pages_for_lecture", pages_with_bullets)
    seen: list[str] = []

    class SeeingGenerator:
        async def generate(self, kind: str, pages: list[Page], options: GenerationOptions) -> list[dict[str, Any]]:
            seen.extend(page.text for page in pages)
            return []

    app.dependency_overrides[get_generator] = SeeingGenerator
    assert await _run(client, lecture) == ("done", 0, 0, None)
    assert seen and not any("\x07" in text for text in seen)
