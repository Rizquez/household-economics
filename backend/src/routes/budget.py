from __future__ import annotations

from typing import List, Annotated, TYPE_CHECKING
from fastapi import APIRouter, Depends
from pydantic import Field

from src.auth import get_valid_user
from src.business import BudgetBusiness
from src.schemas import BudgetGroupResponse, BudgetResponse, BudgetUpdateRequest
from src.routes.helpers import validate_non_negative_num

if TYPE_CHECKING:
    from src.schemas import CurrentUser


router = APIRouter()


@router.post("/{category_id}/{year}")
def route_create_budget_group(
    category_id: str,
    year: str,
    current_user: "CurrentUser" = Depends(get_valid_user),
) -> BudgetGroupResponse:
    return BudgetBusiness.create_budget_group(
        validate_non_negative_num(category_id),
        validate_non_negative_num(year),
        current_user.family_id,
    )


@router.get("/years")
def route_budget_years(
    current_user: "CurrentUser" = Depends(get_valid_user),
) -> List[int]:
    return BudgetBusiness.get_budget_years(current_user.family_id)


@router.get("/{year}")
def route_get_budget_group(
    year: str,
    current_user: "CurrentUser" = Depends(get_valid_user),
) -> List[BudgetGroupResponse]:
    return BudgetBusiness.get_budget_group(
        validate_non_negative_num(year),
        current_user.family_id,
    )


@router.put("")
def route_update_budgets(
    request: Annotated[List[BudgetUpdateRequest], Field(max_length=200)],
    current_user: "CurrentUser" = Depends(get_valid_user),
) -> List[BudgetResponse]:
    return BudgetBusiness.update_budgets(
        [budget.model_dump() for budget in request],
        current_user.family_id,
    )
