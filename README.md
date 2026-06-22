# Real-Time Event Analytics App

A fullstack analytics application for ingesting and analyzing real-time events with retention metrics and dashboards.

## 🚀 Quick Deploy
- **[Railway](DEPLOYMENT.md)** (easiest, free tier) - Recommended
- Docker Compose locally
- Traditional VPS deployment

## Tech Stack
- **Frontend**: React + Recharts + Vite
- **Backend**: Node.js + Express
- **Database**: PostgreSQL
- **DevOps**: Docker, Railway

## Features
- 📊 Real-time event ingestion API
- 📈 Live dashboards with time-series charts
- 🔍 Event filtering and search
- 📉 7-day retention cohort analysis
- ⚡ Responsive UI with gradient design
- 🌐 Full-stack deployment ready

## Project Structure
```
.
├── backend/              # Node.js API
│   ├── server.js        # Express app
│   ├── routes/          # Event & Analytics endpoints
│   ├── db/              # Database initialization
│   └── package.json
├── frontend/             # React dashboard
│   ├── src/
│   │   ├── pages/       # Dashboard, Events, Retention
│   │   ├── components/  # Event submission form
│   │   └── index.css    # Styles
│   ├── vite.config.js
│   └── package.json
├── Dockerfile           # Multi-stage build
├── docker-compose.yml   # Local dev with PostgreSQL
├── railway.json         # Railway.app config
└── DEPLOYMENT.md        # Deployment guide
```

## Local Development

### Prerequisites
- Node.js 18+
- Docker & Docker Compose

### Setup
```bash
# Install dependencies
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..

# Start PostgreSQL
docker-compose up -d

# Run dev server
npm run dev
```

- Backend: http://localhost:5000
- Frontend: http://localhost:5173

### API Endpoints
```bash
# Ingest event
POST /api/events
{ "event_type": "click", "user_id": "user123", "properties": {} }

# Get events (with filters)
GET /api/events?event_type=click&user_id=user123&limit=50

# Dashboard metrics
GET /api/analytics/dashboard

# Retention analysis
GET /api/analytics/retention
```

## Production Deployment

### Railway (Recommended - 1 Click)
See [DEPLOYMENT.md](DEPLOYMENT.md) for step-by-step guide.

### Docker
```bash
docker build -t analytics-app .
docker run -p 5000:5000 -e DATABASE_URL=postgresql://... analytics-app
```

## Features in Detail

### Event Ingestion
- Accepts JSON events with custom properties
- Stored in PostgreSQL with timestamps
- Indexed for fast queries

### Dashboard
- Total events & unique users metrics
- Time-series chart (daily event counts)
- Event type distribution
- Auto-refreshes every 5 seconds

### Event Browser
- Live event stream with real-time updates
- Filter by event type or user ID
- Pagination support
- Shows event properties as JSON

### Retention Analysis
- 7-day cohort retention table
- Groups users by first event date
- Shows day-by-day return rate
- Helps identify user engagement patterns

## Monitoring & Logs

### Local
```bash
# View backend logs
npm run server

# View frontend logs (browser console)
```

### Production (Railway)
- Dashboard shows real-time logs
- Error tracking built-in
- Performance metrics available

## Contributing
Fork, create a feature branch, and submit a PR!

## License
MIT

