# Smart Parking Backend

A minimal, production-ready FastAPI backend for a smart parking system. It manages vehicle entries/exits, slot allocation, payments, and dashboard stats using SQLite.

## Features

- Vehicle entry with automatic slot assignment
- Vehicle exit with duration and fee calculation
- Payment recording
- Dashboard stats
- Active tickets list
- Vehicle parking history
- Slot status overview

## Tech Stack

- Python
- FastAPI
- SQLite

## How to Run

1. Create and activate a virtual environment:

   ```bash
   python -m venv .venv
   source .venv/bin/activate
   ```

2. Install dependencies:

   ```bash
   pip install -r requirements.txt
   ```

3. Start the server:

   ```bash
   uvicorn main:app --host 127.0.0.1 --port 8000
   ```

4. Open docs:

   - Swagger UI: http://127.0.0.1:8000/docs
   - OpenAPI JSON: http://127.0.0.1:8000/openapi.json

## API Endpoints

- `POST /entry`
- `POST /exit`
- `POST /payment`
- `GET /dashboard`
- `GET /tickets`
- `GET /history/{plate}`
- `GET /slots`

## Example Requests

Create entry:

```bash
curl -X POST http://127.0.0.1:8000/entry \
  -H "Content-Type: application/json" \
  -d '{"plate":"ABC-123","customer_name":"Alex","phone":"+1 555 0100"}'
```

Exit:

```bash
curl -X POST http://127.0.0.1:8000/exit \
  -H "Content-Type: application/json" \
  -d '{"ticket_id":1}'
```

Payment:

```bash
curl -X POST http://127.0.0.1:8000/payment \
  -H "Content-Type: application/json" \
  -d '{"ticket_id":1,"method":"card"}'
```

Active tickets:

```bash
curl http://127.0.0.1:8000/tickets
```

History:

```bash
curl http://127.0.0.1:8000/history/ABC-123
```

Slots:

```bash
curl http://127.0.0.1:8000/slots
```
