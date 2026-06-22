import express from 'express';
import { getDb } from '../db/init.js';

const router = express.Router();

// Dashboard metrics
router.get('/dashboard', async (req, res) => {
  try {
    const db = getDb();
    const { start_date, end_date } = req.query;
    const startDate = start_date ? new Date(start_date).toISOString() : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    const endDate = end_date ? new Date(end_date).toISOString() : new Date().toISOString();

    // Total events
    let stmt = db.prepare('SELECT COUNT(*) as count FROM events WHERE timestamp >= ? AND timestamp <= ?');
    stmt.bind([startDate, endDate]);
    stmt.step();
    const totalEvents = stmt.getAsObject();
    stmt.free();

    // Unique users
    stmt = db.prepare('SELECT COUNT(DISTINCT user_id) as count FROM events WHERE timestamp >= ? AND timestamp <= ?');
    stmt.bind([startDate, endDate]);
    stmt.step();
    const uniqueUsers = stmt.getAsObject();
    stmt.free();

    // Events per type
    stmt = db.prepare(`
      SELECT event_type, COUNT(*) as count FROM events 
      WHERE timestamp >= ? AND timestamp <= ?
      GROUP BY event_type ORDER BY count DESC
    `);
    stmt.bind([startDate, endDate]);
    const eventTypes = [];
    while (stmt.step()) {
      eventTypes.push(stmt.getAsObject());
    }
    stmt.free();

    // Events over time (daily)
    stmt = db.prepare(`
      SELECT DATE(timestamp) as date, COUNT(*) as count FROM events
      WHERE timestamp >= ? AND timestamp <= ?
      GROUP BY DATE(timestamp) ORDER BY date ASC
    `);
    stmt.bind([startDate, endDate]);
    const eventsOverTime = [];
    while (stmt.step()) {
      eventsOverTime.push(stmt.getAsObject());
    }
    stmt.free();

    res.json({
      total_events: totalEvents.count,
      unique_users: uniqueUsers.count,
      events_by_type: eventTypes,
      events_over_time: eventsOverTime
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Retention analysis
router.get('/retention', async (req, res) => {
  try {
    const db = getDb();
    const stmt = db.prepare(`
      WITH first_event AS (
        SELECT user_id, MIN(DATE(timestamp)) as first_date
        FROM events
        GROUP BY user_id
      ),
      retention_data AS (
        SELECT 
          fe.first_date,
          COUNT(DISTINCT fe.user_id) as cohort_size,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date THEN e.user_id END) as day_0,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+1 day') THEN e.user_id END) as day_1,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+2 days') THEN e.user_id END) as day_2,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+3 days') THEN e.user_id END) as day_3,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+4 days') THEN e.user_id END) as day_4,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+5 days') THEN e.user_id END) as day_5,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+6 days') THEN e.user_id END) as day_6,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = DATE(fe.first_date, '+7 days') THEN e.user_id END) as day_7
        FROM first_event fe
        LEFT JOIN events e ON fe.user_id = e.user_id
        GROUP BY fe.first_date
      )
      SELECT 
        first_date,
        cohort_size,
        ROUND(100.0 * day_0 / cohort_size, 1) as day_0_pct,
        ROUND(100.0 * day_1 / cohort_size, 1) as day_1_pct,
        ROUND(100.0 * day_2 / cohort_size, 1) as day_2_pct,
        ROUND(100.0 * day_3 / cohort_size, 1) as day_3_pct,
        ROUND(100.0 * day_4 / cohort_size, 1) as day_4_pct,
        ROUND(100.0 * day_5 / cohort_size, 1) as day_5_pct,
        ROUND(100.0 * day_6 / cohort_size, 1) as day_6_pct,
        ROUND(100.0 * day_7 / cohort_size, 1) as day_7_pct
      FROM retention_data
      ORDER BY first_date DESC
      LIMIT 30
    `);

    const result = [];
    while (stmt.step()) {
      result.push(stmt.getAsObject());
    }
    stmt.free();
    
    res.json(result);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
