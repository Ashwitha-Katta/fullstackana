import express from 'express';
import { pool } from '../server.js';

const router = express.Router();

// Dashboard metrics
router.get('/dashboard', async (req, res) => {
  try {
    const { start_date, end_date } = req.query;
    const startDate = start_date ? new Date(start_date) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const endDate = end_date ? new Date(end_date) : new Date();

    // Total events
    const totalEvents = await pool.query(
      'SELECT COUNT(*) as count FROM events WHERE timestamp >= $1 AND timestamp <= $2',
      [startDate, endDate]
    );

    // Unique users
    const uniqueUsers = await pool.query(
      'SELECT COUNT(DISTINCT user_id) as count FROM events WHERE timestamp >= $1 AND timestamp <= $2',
      [startDate, endDate]
    );

    // Events per type
    const eventTypes = await pool.query(
      `SELECT event_type, COUNT(*) as count FROM events 
       WHERE timestamp >= $1 AND timestamp <= $2
       GROUP BY event_type ORDER BY count DESC`,
      [startDate, endDate]
    );

    // Events over time (daily)
    const eventsOverTime = await pool.query(
      `SELECT DATE(timestamp) as date, COUNT(*) as count FROM events
       WHERE timestamp >= $1 AND timestamp <= $2
       GROUP BY DATE(timestamp) ORDER BY date ASC`,
      [startDate, endDate]
    );

    res.json({
      total_events: totalEvents.rows[0].count,
      unique_users: uniqueUsers.rows[0].count,
      events_by_type: eventTypes.rows,
      events_over_time: eventsOverTime.rows
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Retention analysis
router.get('/retention', async (req, res) => {
  try {
    const result = await pool.query(`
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
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '1 day' THEN e.user_id END) as day_1,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '2 days' THEN e.user_id END) as day_2,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '3 days' THEN e.user_id END) as day_3,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '4 days' THEN e.user_id END) as day_4,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '5 days' THEN e.user_id END) as day_5,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '6 days' THEN e.user_id END) as day_6,
          COUNT(DISTINCT CASE WHEN DATE(e.timestamp) = fe.first_date + INTERVAL '7 days' THEN e.user_id END) as day_7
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

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
