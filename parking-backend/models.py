import re
from typing import Optional

from pydantic import BaseModel, Field, validator

PLATE_PATTERN = re.compile(r"^[A-Z0-9-]{3,12}$")
PHONE_ALLOWED_PATTERN = re.compile(r"^[0-9+()\- ]+$")


class EntryRequest(BaseModel):
    plate: str
    customer_name: Optional[str] = None
    phone: Optional[str] = None

    @validator("plate")
    def normalize_plate(cls, value: str) -> str:
        plate = value.strip().upper()
        if not plate:
            raise ValueError("Plate is required")
        if not PLATE_PATTERN.fullmatch(plate):
            raise ValueError("Plate must be 3-12 chars (A-Z, 0-9, -)")
        return plate

    @validator("phone")
    def validate_phone(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        phone = value.strip()
        if not phone:
            return None
        if not PHONE_ALLOWED_PATTERN.fullmatch(phone):
            raise ValueError("Phone contains invalid characters")
        digits = re.sub(r"\D", "", phone)
        if len(digits) < 7 or len(digits) > 15:
            raise ValueError("Phone must have 7-15 digits")
        return phone


class EntryResponse(BaseModel):
    ticket_id: int
    slot_id: int
    entry_time: str


class ExitRequest(BaseModel):
    ticket_id: int = Field(gt=0)


class ExitResponse(BaseModel):
    ticket_id: int
    slot_id: int
    exit_time: str
    duration_minutes: int
    fee: float


class PaymentRequest(BaseModel):
    ticket_id: int = Field(gt=0)
    amount: Optional[float] = Field(default=None, gt=0)
    method: Optional[str] = None

    @validator("method")
    def normalize_method(cls, value: Optional[str]) -> Optional[str]:
        if value is None:
            return None
        method = value.strip()
        return method or None


class PaymentResponse(BaseModel):
    payment_id: int
    ticket_id: int
    amount: float
    paid_at: str
    method: str


class DashboardResponse(BaseModel):
    total_slots: int
    occupied_slots: int
    available_slots: int


class ActiveTicketResponse(BaseModel):
    ticket_id: int
    plate: str
    slot_id: int
    entry_time: str


class TicketHistoryResponse(BaseModel):
    ticket_id: int
    slot_id: int
    entry_time: str
    exit_time: Optional[str]
    fee: Optional[float]


class SlotStatusResponse(BaseModel):
    slot_id: int
    is_occupied: bool
