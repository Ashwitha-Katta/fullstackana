# Setup Guide

## Quick Start

### 1. Start PostgreSQL
```bash
docker-compose up -d
```

### 2. Install Dependencies
```bash
# Root directory
npm install

# Backend
cd backend && npm install && cd ..

# Frontend
cd frontend && npm install && cd ..
```

### 3. Create .env file
Copy the backend/.env.example to backend/.env:
```bash
cp backend/.env.example backend/.env
```

### 4. Run the application
```bash
npm run dev
```

This starts:
- Backend on http://localhost:5000
- Frontend on http://localhost:5173

## Generate Test Data
```bash
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{
    "event_type": "click",
    "user_id": "user123",
    "properties": {"page": "home"}
  }'
```

## API Documentation

### Events
- `POST /api/events` - Create new event
- `GET /api/events` - Get events (supports filters: event_type, user_id, limit, offset)

### Analytics
- `GET /api/analytics/dashboard` - Dashboard metrics (7-day default)
- `GET /api/analytics/retention` - 7-day retention cohort analysis

## Project Structure
```
├── backend/
│   ├── server.js              # Express app
│   ├── routes/
│   │   ├── events.js          # Event endpoints
│   │   └── analytics.js       # Analytics endpoints
│   ├── db/
│   │   └── init.js            # Database setup
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx            # Main component
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx  # Dashboard view
│   │   │   ├── Events.jsx     # Events browser
│   │   │   └── Retention.jsx  # Retention analysis
│   │   ├── components/
│   │   │   └── EventIngestor.jsx # Event submission form
│   │   └── index.css          # Global styles
│   └── package.json
└── docker-compose.yml          # PostgreSQL container
```

## Features
✅ Real-time event ingestion
✅ Live dashboard with charts
✅ Event filtering & search
✅ 7-day retention cohort analysis
✅ Responsive design
