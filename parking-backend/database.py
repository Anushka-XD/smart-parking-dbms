import os
import sqlite3

DB_PATH = os.path.join(os.path.dirname(__file__), "parking.db")
TOTAL_SLOTS = 20


def get_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    return conn


def init_db(total_slots: int = TOTAL_SLOTS) -> None:
    schema_sql = """
    CREATE TABLE IF NOT EXISTS Customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        phone TEXT
    );

    CREATE TABLE IF NOT EXISTS Vehicles (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        plate TEXT NOT NULL UNIQUE,
        customer_id INTEGER,
        FOREIGN KEY (customer_id) REFERENCES Customers(id)
    );

    CREATE TABLE IF NOT EXISTS ParkingSlots (
        id INTEGER PRIMARY KEY,
        is_occupied INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS Tickets (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        vehicle_id INTEGER NOT NULL,
        slot_id INTEGER NOT NULL,
        entry_time TEXT NOT NULL,
        exit_time TEXT,
        fee REAL,
        FOREIGN KEY (vehicle_id) REFERENCES Vehicles(id),
        FOREIGN KEY (slot_id) REFERENCES ParkingSlots(id)
    );

    CREATE TABLE IF NOT EXISTS Payments (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ticket_id INTEGER NOT NULL,
        amount REAL NOT NULL,
        method TEXT,
        paid_at TEXT NOT NULL,
        FOREIGN KEY (ticket_id) REFERENCES Tickets(id)
    );
    """

    with get_connection() as conn:
        conn.executescript(schema_sql)
        row = conn.execute("SELECT COUNT(*) AS count FROM ParkingSlots").fetchone()
        if row and row["count"] == 0:
            conn.executemany(
                "INSERT INTO ParkingSlots (id, is_occupied) VALUES (?, 0)",
                [(i,) for i in range(1, total_slots + 1)],
            )
        conn.commit()
