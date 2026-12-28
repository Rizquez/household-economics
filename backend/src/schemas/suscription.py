from src.schemas.core.base import RequestBase, ResponseBase
from decimal import Decimal
from typing import Annotated

from pydantic import Field

class SuscriptionResponse(ResponseBase):
    id: int
    name: str
    amount: Decimal
    frequency_days: int
    family_id: int

class SuscriptionRequest(RequestBase):
    name: str
    amount: Annotated[Decimal, Field(ge=0)]
    frequency_days: Annotated[int, Field(strict=True, ge=1)]
