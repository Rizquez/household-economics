from typing import TYPE_CHECKING, List, Optional
from src.auth import get_valid_user
from src.business.suscription import SuscriptionBusiness
from src.routes.helpers.validate import validate_non_negative_num
from src.schemas.suscription import SuscriptionRequest, SuscriptionResponse
from fastapi import APIRouter, Depends, status

if TYPE_CHECKING:
    from src.schemas import CurrentUser

router = APIRouter()

@router.post("", status_code = status.HTTP_201_CREATED)
def route_create_suscription(
    request: SuscriptionRequest,
    #current_user: "CurrentUser" = Depends (get_valid_user),
) -> SuscriptionResponse:
    return SuscriptionBusiness.create_suscription(
        request.model_dump(),
        #current_user.family_id,
        1
    )

@router.get("/all/")
def route_get_all_suscriptions_by_family_id(
    #current_user: "CurrentUser" = Depends(get_valid_user),
)->List[SuscriptionResponse]:
    return SuscriptionBusiness.get_all_suscriptions_by_family_id(
        #current_user.family_id,
        1
    )

@router.get("/name/{name}/")
def route_get_suscription_by_family_and_name(
        name: str,
        #current_user: "CurrentUser" = Depends(get_valid_user),
) -> Optional[SuscriptionResponse]:
    return SuscriptionBusiness.get_suscription_by_family_and_name(
        name,
        #current_user.family_id,
        1
    )

@router.get("/{suscription_id}/")
def route_get_suscription_by_family_and_id(
    suscription_id: str,
    #current_user: "CurrentUser" = Depends(get_valid_user),
) -> Optional[SuscriptionResponse]:
    return SuscriptionBusiness.get_suscription_by_family_and_id(
        validate_non_negative_num(suscription_id),
        #current_user.family_id,
        1
    )

@router.delete("/{suscription_id}/")
def route_delete_suscription(
        suscription_id: str,
        #current_user: "CurrentUser" = Depends(get_valid_user),
)->bool:
    return SuscriptionBusiness.delete_suscription(
        validate_non_negative_num(suscription_id),
        #current_user.family_id,
        1
    )
@router.put("/{suscription_id}/", status_code=status.HTTP_200_OK)
def route_update_suscription(
    suscription_id: str,
    request: SuscriptionRequest,
) -> SuscriptionResponse:
    return SuscriptionBusiness.update_suscription(
        validate_non_negative_num(suscription_id),
        request.model_dump(),
        1,
    )
