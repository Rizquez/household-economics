from __future__ import annotations

from operator import and_
from typing import TYPE_CHECKING, Dict, List, Optional

from models import Suscription
from services.core.base import ServiceBase

if TYPE_CHECKING:
    from sqlalchemy.orm import scoped_session

class SuscriptionService(ServiceBase):

    @classmethod
    def create_suscription(
        cls,
        session: "scoped_session",
        a_dict: Dict,
    ) -> Suscription:
        return cls.create(
            session,
            a_dict,
            Suscription,
        )

    @classmethod
    def get_suscription_by_family_and_name(
        cls,
        session: "scoped_session",
        name: str,
        family_id: int,
    ) -> Optional[Suscription]:
        suscription = cls.find(
            session,
            and_(
                Suscription.name == name,
                Suscription.family_id ==  family_id,
            ),
            model=Suscription,
        )

        if suscription is None:
            return None

        return suscription

    @classmethod
    def get_suscription_by_family_and_id(
        cls,
        session: "scoped_session",
        suscription_id: int,
        family_id: int,
    )->Optional[Suscription]:
        suscription = cls.find(
            session,
            and_(
                Suscription.id == suscription_id,
                Suscription.family_id == family_id,
            ),
            model = Suscription,
        )

        if suscription is None:
            return None

        return suscription

    @classmethod
    def get_all_suscriptions_by_family_id(
        cls,
        session: "scoped_session",
        family_id: int,
    )->List[Suscription]:
        return cls.find_all(
            session,
            Suscription.family_id == family_id,
            model = Suscription,
        )

    @classmethod
    def delete_suscription(
        cls,
        session: "scoped_session",
        suscription_id: int,
        family_id: int,
    ) -> bool:
        suscription = cls.get_suscription_by_family_and_id(
            session,
            suscription_id,
            family_id,
        )

        if suscription is None:
            return False

        session.delete(suscription)
        return True

    @classmethod
    def update_suscription(
        cls,
        session: "scoped_session",
        suscription: Suscription,
        a_dict: Dict,
    ) -> Suscription:
        suscription.name = a_dict["name"]
        suscription.amount = a_dict["amount"]
        suscription.frequency_days = a_dict["frequency_days"]
        session.flush()
        return suscription
