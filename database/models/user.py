from __future__ import annotations

from typing import TYPE_CHECKING, List
from sqlalchemy.orm import relationship, Mapped
from sqlalchemy import Column, String, DateTime, Boolean, UniqueConstraint, Index, func
from sqlalchemy.sql import func

from models.core import ModelBase

if TYPE_CHECKING:
    from .family_members import FamilyMembers
    from .family_invitation import FamilyInvitation


# Internally, the database stores records under the name `user`,
# so for this model, the name will be assigned in the plural form.
class User(ModelBase):
    __tablename__ = "users"

    clerk_id = Column(String, nullable=False)

    email = Column(String, nullable=False)

    name = Column(String, nullable=False, unique=False)

    created_at = Column(
        DateTime(timezone=False), nullable=False, server_default=func.now()
    )

    access_allowed = Column(Boolean, nullable=False, default=False)

    __table_args__ = (
        UniqueConstraint(
            "clerk_id",
            name="uq_users_clerk_id",
        ),
        Index(
            "uq_users_email_lower",
            func.lower(email),
            unique=True,
        ),
    )

    family_members: Mapped[List["FamilyMembers"]] = relationship(back_populates="user")

    sent_family_invitations: Mapped[List["FamilyInvitation"]] = relationship(
        back_populates="invited_by",
    )
