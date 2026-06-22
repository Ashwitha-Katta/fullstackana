# Railway Deployment Guide

## Prerequisites
- GitHub account with your repo pushed
- Railway account (sign up at https://railway.app)

## Step 1: Push to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/fullstack-analytics.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy on Railway

### Option A: Via Railway Dashboard (Easiest)
1. Go to https://railway.app
2. Click "New Project" → "Deploy from GitHub"
3. Authorize GitHub and select this repository
4. Railway auto-detects the Dockerfile
5. Create PostgreSQL database:
   - Click "Add Service"
   - Select "PostgreSQL"
6. Set environment variables:
   - In PostgreSQL service: Railway auto-provides `DATABASE_URL`
   - In backend service:
     - `NODE_ENV=production`
     - `PORT=5000`

### Option B: Via Railway CLI
```bash
npm install -g @railway/cli
railway login
railway init
railway up
```

## Step 3: Configure Services

### Backend Service (from Dockerfile)
- Build Command: Auto (uses Dockerfile)
- Start Command: `node backend/server.js`
- Port: 5000

### PostgreSQL Service
- Railway creates this automatically with `DATABASE_URL` env var

## Step 4: View Your App
- Railway generates a URL: `your-app.railway.app`
- Database automatically initializes on first backend startup
- Frontend built into backend at `/` root

## Environment Variables
Railway automatically provides `DATABASE_URL`. No need to set individual DB vars.

## Troubleshooting

### Build Fails
Check Railway build logs. Common issues:
- Missing Node version → Add `package.json` scripts
- Port already in use → Use `PORT` env var (Railway sets this)

### Database Connection Fails
- Ensure PostgreSQL service is created
- Check `DATABASE_URL` is set in backend service
- Click "Redeploy" after adding database

### Frontend Not Loading
- Ensure backend built frontend: `npm run build` in Dockerfile
- Frontend files at `backend/public/`
- Backend serves with `express.static()`

## Monitoring
- Railway Dashboard shows real-time logs
- Check build/deployment status
- Monitor database and CPU usage

## Scaling
- Railway free tier: limited resources
- For production: upgrade plan for better performance
- Database auto-backs up hourly

## Next Steps
- Add custom domain
- Setup health checks
- Add monitoring alerts
- Configure automatic deployments on git push

---

For more info: https://docs.railway.app
