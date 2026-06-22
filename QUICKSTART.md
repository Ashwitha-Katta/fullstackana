# 🚀 QUICK START - How to Run the Analytics App

## ✅ Server is LIVE!

**Backend**: http://localhost:5000  
**Frontend**: http://localhost:5000 (served by backend)

---

## 📋 Step-by-Step Setup (Done!)

### ✓ Already Completed:
1. ✅ Installed backend dependencies (without Docker)
2. ✅ Installed frontend dependencies
3. ✅ Built React frontend to `backend/public/`
4. ✅ Started backend server on port 5000
5. ✅ Created SQLite database (`backend/db/analytics.db`)

### What just happened:
```bash
cd backend && npm install          # Install Node packages
cd frontend && npm install         # Install React packages
cd frontend && npm run build       # Build React to static files
cd backend && node server.js       # Start the server
```

---

## 🌐 Access Your App

### Option 1: Open in Browser
- **URL**: http://localhost:5000
- **You should see**: Real-time analytics dashboard

### Option 2: Test API
```bash
# Send test event
curl -X POST http://localhost:5000/api/events \
  -H "Content-Type: application/json" \
  -d '{"event_type":"click","user_id":"user123"}'

# Get events
curl http://localhost:5000/api/events

# Dashboard data
curl http://localhost:5000/api/analytics/dashboard

# Health check
curl http://localhost:5000/health
```

---

## 🎯 Using the UI

### 1. Send Test Event
- Go to http://localhost:5000
- Fill out "Send Test Event" form
- Select event type (click, view, signup, etc.)
- Enter user ID
- Click "Send Event"

### 2. View Dashboard
- See real-time metrics
- View event trends
- Auto-refreshes every 5 seconds

### 3. Browse Events
- Click "Events" tab
- See live event stream
- Filter by event type or user ID
- Real-time updates

### 4. Analyze Retention
- Click "Retention" tab
- See 7-day cohort retention table
- Track user engagement patterns

---

## 🛑 Stop the Server

When done, press `Ctrl + C` in the backend terminal to stop the server.

The database (`backend/db/analytics.db`) is automatically saved - your data persists!

---

## 📊 Database

- **Type**: SQLite
- **Location**: `backend/db/analytics.db`
- **Auto-save**: Every 5 seconds
- **No setup needed**: Database auto-initializes

---

## 🚨 Troubleshooting

| Issue | Solution |
|-------|----------|
| Page blank | Wait 10 seconds, refresh |
| API not responding | Check backend is running (Ctrl+C + restart) |
| Port 5000 in use | Change `backend/.env`: `PORT=5001` |
| Database error | Delete `backend/db/analytics.db`, restart server |

---

## 📝 Next Steps

1. ✅ Send lots of test events (use form or cURL)
2. 🎯 Watch dashboard update in real-time
3. 🔍 Explore Events tab filtering
4. 📉 Check Retention analysis
5. 🚀 Ready to deploy? See DEPLOYMENT.md

---

## 🔗 API Reference

```
POST   /api/events                    # Create event
GET    /api/events?limit=50           # Get events
GET    /api/analytics/dashboard       # Dashboard metrics
GET    /api/analytics/retention       # 7-day retention
GET    /health                        # Server health
```

---

**You're all set! 🎉**

The app is running with:
- ✅ SQLite database (no setup needed)
- ✅ React frontend bundled into backend
- ✅ Real-time event ingestion
- ✅ Analytics dashboards
- ✅ Retention analysis

Enjoy! 🚀
