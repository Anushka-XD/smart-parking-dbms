from datetime import datetime, timezone
import logging
import math
import sqlite3
from typing import List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from database import get_connection, init_db
from models import (
    ActiveTicketResponse,
    DashboardResponse,
    EntryRequest,
    EntryResponse,
    ExitRequest,
    ExitResponse,
    PaymentRequest,
    PaymentResponse,
    SlotStatusResponse,
    TicketHistoryResponse,
)

app = FastAPI(title="Smart Parking Backend")

# Add CORS middleware to allow frontend access (restrict to local dev origins)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

HOURLY_RATE = 10.0

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
logger = logging.getLogger("parking")


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


def normalize_plate_input(raw_plate: str) -> str:
    plate = raw_plate.strip()

    if not plate:
        raise HTTPException(
            status_code=400,
            detail="Plate required"
        )

    return plate


@app.on_event("startup")
def on_startup() -> None:
    init_db()
    logger.info("Database initialized")


@app.post("/entry", response_model=EntryResponse)
def create_entry(payload: EntryRequest) -> EntryResponse:
    plate = payload.plate
    name = (payload.customer_name or "Guest").strip() or "Guest"
    phone = payload.phone

    with get_connection() as conn:
        try:
            conn.execute("BEGIN IMMEDIATE")

            customer = conn.execute(
                "SELECT id FROM Customers WHERE name = ? AND IFNULL(phone, '') = IFNULL(?, '')",
                (name, phone),
            ).fetchone()
            if customer:
                customer_id = customer["id"]
            else:
                cur = conn.execute(
                    "INSERT INTO Customers (name, phone) VALUES (?, ?)", (name, phone)
                )
                customer_id = cur.lastrowid

            vehicle = conn.execute(
                "SELECT id FROM Vehicles WHERE plate = ?", (plate,)
            ).fetchone()
            if vehicle:
                vehicle_id = vehicle["id"]
                conn.execute(
                    "UPDATE Vehicles SET customer_id = ? WHERE id = ?",
                    (customer_id, vehicle_id),
                )

                active_ticket = conn.execute(
                    "SELECT id FROM Tickets WHERE vehicle_id = ? AND exit_time IS NULL",
                    (vehicle_id,),
                ).fetchone()
                if active_ticket:
                    raise HTTPException(
                        status_code=409,
                        detail="Vehicle already has an active ticket",
                    )
            else:
                cur = conn.execute(
                    "INSERT INTO Vehicles (plate, customer_id) VALUES (?, ?)",
                    (plate, customer_id),
                )
                vehicle_id = cur.lastrowid

            slot = conn.execute(
                "SELECT id FROM ParkingSlots WHERE is_occupied = 0 ORDER BY id LIMIT 1"
            ).fetchone()
            if not slot:
                raise HTTPException(status_code=409, detail="No available slots")

            entry_time = now_iso()
            cur = conn.execute(
                "INSERT INTO Tickets (vehicle_id, slot_id, entry_time) VALUES (?, ?, ?)",
                (vehicle_id, slot["id"], entry_time),
            )
            ticket_id = cur.lastrowid

            conn.execute(
                "UPDATE ParkingSlots SET is_occupied = 1 WHERE id = ?", (slot["id"],)
            )
            conn.commit()
        except sqlite3.IntegrityError as exc:
            conn.rollback()
            logger.warning("Entry creation failed: %s", exc)
            raise HTTPException(status_code=409, detail="Entry conflict") from exc

    logger.info("Created ticket %s for plate %s", ticket_id, plate)
    return EntryResponse(ticket_id=ticket_id, slot_id=slot["id"], entry_time=entry_time)


@app.post("/exit", response_model=ExitResponse)
def close_ticket(payload: ExitRequest) -> ExitResponse:
    with get_connection() as conn:
        ticket = conn.execute(
            "SELECT id, slot_id, entry_time, exit_time FROM Tickets WHERE id = ?",
            (payload.ticket_id,),
        ).fetchone()

        if not ticket:
            raise HTTPException(status_code=404, detail="Ticket not found")

        if ticket["exit_time"]:
            raise HTTPException(status_code=400, detail="Ticket already closed")

        exit_time = now_iso()
        entry_dt = datetime.fromisoformat(ticket["entry_time"])
        exit_dt = datetime.fromisoformat(exit_time)
        duration_minutes = max(0, int((exit_dt - entry_dt).total_seconds() // 60))
        hours = max(1, math.ceil(duration_minutes / 60))
        fee = hours * HOURLY_RATE

        conn.execute(
            "UPDATE Tickets SET exit_time = ?, fee = ? WHERE id = ?",
            (exit_time, fee, ticket["id"]),
        )
        conn.execute(
            "UPDATE ParkingSlots SET is_occupied = 0 WHERE id = ?",
            (ticket["slot_id"],),
        )
        conn.commit()

    logger.info("Closed ticket %s", ticket["id"])
    return ExitResponse(
        ticket_id=ticket["id"],
        slot_id=ticket["slot_id"],
        exit_time=exit_time,
        duration_minutes=duration_minutes,
        fee=fee,
    )


@app.post("/payment", response_model=PaymentResponse)
def record_payment(payload: PaymentRequest) -> PaymentResponse:
    with get_connection() as conn:
        ticket = conn.execute(
            "SELECT id, fee FROM Tickets WHERE id = ?", (payload.ticket_id,)
        ).fetchone()
        if not ticket:
            raise HTTPException(status_code=404, detail="Ticket not found")

        if ticket["fee"] is None and payload.amount is None:
            raise HTTPException(status_code=400, detail="Ticket has no fee yet")

        amount = float(payload.amount) if payload.amount is not None else float(ticket["fee"])
        method = payload.method or "unspecified"
        paid_at = now_iso()

        try:
            cur = conn.execute(
                "INSERT INTO Payments (ticket_id, amount, method, paid_at) VALUES (?, ?, ?, ?)",
                (ticket["id"], amount, method, paid_at),
            )
            payment_id = cur.lastrowid
            conn.commit()
        except sqlite3.IntegrityError as exc:
            conn.rollback()
            logger.warning("Payment insert failed: %s", exc)
            raise HTTPException(status_code=400, detail="Payment not accepted") from exc

    logger.info("Payment recorded for ticket %s", ticket["id"])
    return PaymentResponse(
        payment_id=payment_id,
        ticket_id=ticket["id"],
        amount=amount,
        paid_at=paid_at,
        method=method,
    )


@app.get("/tickets", response_model=List[ActiveTicketResponse])
def list_active_tickets() -> List[ActiveTicketResponse]:
    with get_connection() as conn:
        rows = conn.execute(
            """
            SELECT t.id AS ticket_id, v.plate AS plate, t.slot_id AS slot_id, t.entry_time AS entry_time
            FROM Tickets t
            JOIN Vehicles v ON v.id = t.vehicle_id
            WHERE t.exit_time IS NULL
            ORDER BY t.entry_time DESC
            """
        ).fetchall()

    return [
        ActiveTicketResponse(
            ticket_id=row["ticket_id"],
            plate=row["plate"],
            slot_id=row["slot_id"],
            entry_time=row["entry_time"],
        )
        for row in rows
    ]


@app.get("/history/{plate}", response_model=List[TicketHistoryResponse])
def get_history(plate: str) -> List[TicketHistoryResponse]:
    normalized_plate = normalize_plate_input(plate)
    with get_connection() as conn:
        vehicle = conn.execute(
            "SELECT id FROM Vehicles WHERE plate = ?", (normalized_plate,)
        ).fetchone()
        if not vehicle:
            raise HTTPException(status_code=404, detail="Vehicle not found")

        rows = conn.execute(
            """
            SELECT id AS ticket_id, slot_id, entry_time, exit_time, fee
            FROM Tickets
            WHERE vehicle_id = ?
            ORDER BY entry_time DESC
            """,
            (vehicle["id"],),
        ).fetchall()

    return [
        TicketHistoryResponse(
            ticket_id=row["ticket_id"],
            slot_id=row["slot_id"],
            entry_time=row["entry_time"],
            exit_time=row["exit_time"],
            fee=row["fee"],
        )
        for row in rows
    ]


@app.get("/slots", response_model=List[SlotStatusResponse])
def list_slots() -> List[SlotStatusResponse]:
    with get_connection() as conn:
        rows = conn.execute(
            "SELECT id AS slot_id, is_occupied FROM ParkingSlots ORDER BY id"
        ).fetchall()

    return [
        SlotStatusResponse(slot_id=row["slot_id"], is_occupied=bool(row["is_occupied"]))
        for row in rows
    ]


@app.get("/dashboard", response_model=DashboardResponse)
def get_dashboard() -> DashboardResponse:
    with get_connection() as conn:
        total = conn.execute("SELECT COUNT(*) AS count FROM ParkingSlots").fetchone()[
            "count"
        ]
        occupied = conn.execute(
            "SELECT COUNT(*) AS count FROM ParkingSlots WHERE is_occupied = 1"
        ).fetchone()["count"]

    return DashboardResponse(
        total_slots=total,
        occupied_slots=occupied,
        available_slots=total - occupied,
    )


@app.get("/")
def root() -> dict:
    return {"status": "ok"}
