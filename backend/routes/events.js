import express from 'express';
import { pool } from '../server.js';

const router = express.Router();

// Ingest event
router.post('/', async (req, res) => {
  const { event_type, user_id, properties, timestamp } = req.body;
  
  if (!event_type || !user_id) {
    return res.status(400).json({ error: 'event_type and user_id required' });
  }

  try {
    const result = await pool.query(
      `INSERT INTO events (event_type, user_id, properties, timestamp)
       VALUES ($1, $2, $3, $4)
       RETURNING id, event_type, user_id, timestamp`,
      [event_type, user_id, JSON.stringify(properties || {}), timestamp || new Date()]
    );
    
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get events with filtering
router.get('/', async (req, res) => {
  const { event_type, user_id, start_date, end_date, limit = 100, offset = 0 } = req.query;

  try {
    let query = 'SELECT * FROM events WHERE 1=1';
    const params = [];

    if (event_type) {
      params.push(event_type);
      query += ` AND event_type = $${params.length}`;
    }

    if (user_id) {
      params.push(user_id);
      query += ` AND user_id = $${params.length}`;
    }

    if (start_date) {
      params.push(new Date(start_date));
      query += ` AND timestamp >= $${params.length}`;
    }

    if (end_date) {
      params.push(new Date(end_date));
      query += ` AND timestamp <= $${params.length}`;
    }

    query += ` ORDER BY timestamp DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
    params.push(parseInt(limit), parseInt(offset));

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get event count
router.get('/count', async (req, res) => {
  try {
    const result = await pool.query('SELECT COUNT(*) as count FROM events');
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
