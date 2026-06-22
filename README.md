# Real-Time Event Analytics App

A fullstack analytics application for ingesting and analyzing real-time events with retention metrics and dashboards.

## Tech Stack
- **Frontend**: React + Recharts
- **Backend**: Node.js + Express
- **Database**: PostgreSQL

## Features
- 📊 Real-time event ingestion API
- 📈 Live dashboards with charts
- 🔍 Event filtering and search
- 📉 Retention analysis
- ⚡ WebSocket support for live updates

## Project Structure
```
.
├── backend/          # Node.js + Express API
├── frontend/         # React app
├── db/              # Database setup scripts
└── docs/            # Documentation
```

## Setup

### Backend
```bash
npm install
cd backend
npm install
```

### Frontend
```bash
cd frontend
npm install
```

### Database
```bash
psql -U postgres -f db/schema.sql
```

## Running Locally
```bash
npm run dev
```

This starts:
- Backend on `http://localhost:5000`
- Frontend on `http://localhost:5173`

## API Endpoints
- `POST /api/events` - Ingest event
- `GET /api/events` - Get events with filters
- `GET /api/analytics/retention` - Retention analysis
- `GET /api/analytics/dashboard` - Dashboard data
