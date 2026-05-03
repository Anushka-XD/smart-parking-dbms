from typing import Optional
from pydantic import BaseModel


class EntryRequest(BaseModel):
    plate: str
    customer_name: Optional[str] = None
    phone: Optional[str] = None


class EntryResponse(BaseModel):
    ticket_id: int
    slot_id: int
    entry_time: str


class ExitRequest(BaseModel):
    ticket_id: int


class ExitResponse(BaseModel):
    ticket_id: int
    slot_id: int
    exit_time: str
    duration_minutes: int
    fee: float


class PaymentRequest(BaseModel):
    ticket_id: int
    amount: Optional[float] = None
    method: Optional[str] = None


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
