# Event Booking System

Small Express + MongoDB example for managing events and bookings.

## Requirements

- Node.js (16+)
- MongoDB (local or Atlas)

## Install

```bash
npm install
```

## Environment

Create a `.env` file with:

```
PORT=3000
MONGO_URI=mongodb://localhost:27017/eventdb
JWT_SECRET=your_jwt_secret
```

## Run

Start the server:

```bash
PORT=3000 node server.js
```

(Optional) start background worker:

```bash
node jobs/worker.js
```

## API Endpoints

Auth (mounted at both root and `/auth`):

- POST /register  — register a new user (body: `name`, `email`, `password`, optional `role`)
- POST /login     — login (body: `email`, `password`) — returns `{ token }`

Events:

- GET /events         — list events
- POST /events        — create event (requires auth/role checks)
- GET /events/:id     — get event details

Bookings:

- POST /book         — create a booking (requires auth)
- GET /book          — list bookings for current user/admin

## Notes

- Routes are implemented in `routes/` and controllers in `controllers/`.
- `server.js` mounts auth routes at both `/auth` and `/` so `/register` and `/auth/register` both work.
- Ensure `JWT_SECRET` and `MONGO_URI` are set before starting.

## Quick test (curl)

```bash
curl -i -X POST http://localhost:3000/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"a@ex.com","password":"pw"}'
```
