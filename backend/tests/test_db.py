from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession


async def test_ar13_sqlite_foreign_keys_er_paa(session: AsyncSession) -> None:
    result = await session.execute(text("PRAGMA foreign_keys"))
    assert result.scalar_one() == 1


async def test_404_feilen_fra_databasen_viser_ikke_verdiene(session: AsyncSession) -> None:
    """A failed query must not carry the values (e-mail, password hash, note
    text) into the error that is logged (#404)."""
    import pytest
    from sqlalchemy.exc import DBAPIError

    secret = "hemmelig@eksempel.no"
    with pytest.raises(DBAPIError) as caught:
        await session.execute(text("INSERT INTO finnes_ikke (epost) VALUES (:epost)"), {"epost": secret})
    assert secret not in str(caught.value)
    assert "hidden due to hide_parameters" in str(caught.value)


def test_404_postgres_motoren_skjuler_verdiene() -> None:
    from app.core.db import make_engine

    engine = make_engine("postgresql+asyncpg://bruker:passord@localhost/db")
    assert engine.sync_engine.hide_parameters is True
