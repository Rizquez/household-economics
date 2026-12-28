from __future__ import annotations

from typing import TYPE_CHECKING
from sqlalchemy import (
    Column,
    BigInteger,
    ForeignKey,
    Integer,
    Numeric,
    String,
    UniqueConstraint,
)
from sqlalchemy.orm import relationship, Mapped

from models.core import ModelBase

if TYPE_CHECKING:
    from .family import Family

class Suscription(ModelBase):
    __tablename__ = "suscription"

    __table_args__ = (
        UniqueConstraint(
            "family_id",
            "name",
            name="uq_suscription_family_name",
        ),
    )

    name = Column(String(100), nullable=False)

    amount = Column(Numeric(12, 2), nullable=False)

    frequency_days = Column(Integer, nullable=False)

    family_id = Column(
        BigInteger,
        ForeignKey(
            "family.id",
            name="fk_suscription_family_id",
        ),
        nullable=False,
    )

    family: Mapped["Family"] = relationship(back_populates="Suscription")
