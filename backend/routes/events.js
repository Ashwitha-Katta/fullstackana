import express from 'express';
import { getDb } from '../db/init.js';

const router = express.Router();

// Ingest event
router.post('/', async (req, res) => {
  const { event_type, user_id, properties, timestamp } = req.body;
  
  if (!event_type || !user_id) {
    return res.status(400).json({ error: 'event_type and user_id required' });
  }

  try {
    const db = getDb();
    const now = timestamp || new Date().toISOString();
    
    db.run(
      `INSERT INTO events (event_type, user_id, properties, timestamp)
       VALUES (?, ?, ?, ?)`,
      [event_type, user_id, JSON.stringify(properties || {}), now]
    );
    
    res.status(201).json({
      event_type,
      user_id,
      timestamp: now
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get events with filtering
router.get('/', async (req, res) => {
  const { event_type, user_id, start_date, end_date, limit = 100, offset = 0 } = req.query;

  try {
    const db = getDb();
    let query = 'SELECT * FROM events WHERE 1=1';
    const params = [];

    if (event_type) {
      query += ' AND event_type = ?';
      params.push(event_type);
    }

    if (user_id) {
      query += ' AND user_id = ?';
      params.push(user_id);
    }

    if (start_date) {
      query += ' AND timestamp >= ?';
      params.push(new Date(start_date).toISOString());
    }

    if (end_date) {
      query += ' AND timestamp <= ?';
      params.push(new Date(end_date).toISOString());
    }

    query += ` ORDER BY timestamp DESC LIMIT ? OFFSET ?`;
    params.push(parseInt(limit), parseInt(offset));

    const stmt = db.prepare(query);
    stmt.bind(params);
    
    const result = [];
    while (stmt.step()) {
      result.push(stmt.getAsObject());
    }
    stmt.free();
    
    const events = result.map(event => ({
      ...event,
      properties: JSON.parse(event.properties)
    }));
    
    res.json(events);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// Get event count
router.get('/count', async (req, res) => {
  try {
    const db = getDb();
    const stmt = db.prepare('SELECT COUNT(*) as count FROM events');
    stmt.step();
    const result = stmt.getAsObject();
    stmt.free();
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
