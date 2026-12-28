from fastapi import HTTPException, status
from typing import Dict, List, Optional

from src.business.core.base import Business
from database import Suscription


class SuscriptionBusiness(Business):

    @classmethod
    def create_suscription(
        cls,
        a_dict: Dict,
        family_id: int,
    ) -> Suscription:
        session = cls.create_session()
        try:
            name = a_dict["name"]
            amount = a_dict["amount"]
            frequency_days = a_dict["frequency_days"]

            existing = cls.db.get_suscription_by_family_and_name(
                session, name, family_id
            )
            if existing is not None:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="A suscription whit the same name already exists"
                )

            a_dict["family_id"] = family_id
            suscription = cls.db.create_suscription(session, a_dict)

            session.flush()
            session.commit()
            session.refresh(suscription)
            return suscription
        except Exception:
            session.rollback()
            raise
        finally:
            session.close()


    @classmethod
    def delete_suscription(
        
        cls,
        suscription_id: int,
        family_id: int,
    ) -> bool:
        session = cls.create_session()
        try:
            deleted = cls.db.delete_suscription(session, suscription_id, family_id)
            if not deleted:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Suscription not found",
                )
            session.commit()
            return True
        except Exception:
            session.rollback()
            raise
        finally:
            session.close()

    @classmethod
    def get_all_suscriptions_by_family_id(
        cls,
        family_id: int,
    ) -> List[Suscription]:
        session = cls.create_session()
        try:
            return cls.db.get_all_suscriptions_by_family_id(
                session,
                family_id,
            )
        finally:
            session.close()

    @classmethod
    def get_suscription_by_family_and_name(
        cls,
        name: str,
        family_id: int,
    )  -> Optional[Suscription]:
        session = cls.create_session()
        try:
            return cls.db.get_suscription_by_family_and_name(
                session, name, family_id
            )
        finally:
            session.close()

    @classmethod
    def get_suscription_by_family_and_id(
        cls,
        suscription_id: int,
        family_id: int,
    ) -> Optional[Suscription]:
        session = cls.create_session()
        try:
            return cls.db.get_suscription_by_family_and_id(
                session, suscription_id, family_id
            )
        finally:
            session.close()
    @classmethod
    def update_suscription(
        cls,
        suscription_id: int,
        a_dict: Dict,
        family_id: int,
    ) -> Suscription:
        session = cls.create_session()
        try:
            suscription = cls.db.get_suscription_by_family_and_id(
                session, suscription_id, family_id
            )
            if suscription is None:
                raise HTTPException(
                    status_code=status.HTTP_404_NOT_FOUND,
                    detail="Suscription not found",
                )

            existing = cls.db.get_suscription_by_family_and_name(
                session, a_dict["name"], family_id
            )
            if existing is not None and existing.id != suscription_id:
                raise HTTPException(
                    status_code=status.HTTP_409_CONFLICT,
                    detail="A suscription with the same name already exists",
                )

            cls.db.update_suscription(session, suscription, a_dict)
            session.commit()
            session.refresh(suscription)
            return suscription
        except Exception:
            session.rollback()
            raise
        finally:
            session.close()
