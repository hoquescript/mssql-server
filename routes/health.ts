import { Hono } from 'hono';
import { getPool } from '../config/database.js';

const healthRouter = new Hono();

healthRouter.get('/api/health', (c) => {
  const pool = getPool();
  return c.json({ 
    status: 'OK', 
    database: pool ? 'Connected' : 'Disconnected' 
  });
});

export default healthRouter; 