from __future__ import annotations

from typing import TYPE_CHECKING, List
from sqlalchemy.orm import relationship, Mapped
from sqlalchemy import Column, String, DateTime, Integer, BigInteger, ForeignKey
from sqlalchemy.sql import func

from models.core import ModelBase

if TYPE_CHECKING:
    from .family_members import FamilyMembers
    from .family_invitation import FamilyInvitation
    from .income import Income
    from .expense import Expense
    from .savings_investments import SavingsInvestments
    from .currency_type import CurrencyType
    from .suscription import Suscription


class Family(ModelBase):
    __tablename__ = "family"

    name = Column(String, nullable=False)

    max_members = Column(Integer, nullable=False, default=1, server_default="1")

    created_at = Column(
        DateTime(timezone=False), nullable=False, server_default=func.now()
    )

    currency_type_id = Column(
        BigInteger,
        ForeignKey("currency_type.id", name="fk_family_currency_type_id"),
        nullable=False,
    )

    members: Mapped[List["FamilyMembers"]] = relationship(back_populates="family")

    invitations: Mapped[List["FamilyInvitation"]] = relationship(
        back_populates="family",
        cascade="all, delete-orphan",
    )

    incomes: Mapped[List["Income"]] = relationship(back_populates="family")

    expenses: Mapped[List["Expense"]] = relationship(back_populates="family")

    savings_investments: Mapped[List["SavingsInvestments"]] = relationship(
        back_populates="family"
    )

    currency_type: Mapped["CurrencyType"] = relationship(back_populates="families")

    Suscription: Mapped[List["Suscription"]] = relationship(back_populates="family")
