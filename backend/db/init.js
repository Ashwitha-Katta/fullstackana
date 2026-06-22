import { pool } from '../server.js';

export const initializeDatabase = async () => {
  const createTablesQuery = `
    CREATE TABLE IF NOT EXISTS events (
      id SERIAL PRIMARY KEY,
      event_type VARCHAR(255) NOT NULL,
      user_id VARCHAR(255) NOT NULL,
      properties JSONB DEFAULT '{}',
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_events_user_id ON events(user_id);
    CREATE INDEX IF NOT EXISTS idx_events_event_type ON events(event_type);
    CREATE INDEX IF NOT EXISTS idx_events_timestamp ON events(timestamp);
    CREATE INDEX IF NOT EXISTS idx_events_user_timestamp ON events(user_id, timestamp);
  `;

  try {
    await pool.query(createTablesQuery);
    console.log('Database tables initialized');
  } catch (err) {
    console.error('Error initializing database:', err);
    throw err;
  }
};
