import { Hono } from 'hono';
import { getPool } from '../config/database.js';

const dataRouter = new Hono();

dataRouter.post('/api/data', async (c) => {
  try {
    const pool = getPool();
    if (!pool) {
      return c.json({ error: 'Database not connected' }, 500);
    }

    const body = await c.req.json();
    const { table, data } = body;
    
    if (!table || !data || typeof data !== 'object') {
      return c.json({ error: 'Table name and data object are required' }, 400);
    }

    const columns = Object.keys(data);
    const values = Object.values(data);
    
    if (columns.length === 0) {
      return c.json({ error: 'Data object cannot be empty' }, 400);
    }

    const placeholders = columns.map((_, index) => `@${index}`).join(', ');
    const query = `INSERT INTO ${table} (${columns.join(', ')}) VALUES (${placeholders})`;
    
    const request = pool.request();
    values.forEach((value, index) => {
      request.input(index.toString(), value);
    });
    
    const result = await request.query(query);
    
    return c.json({ 
      message: 'Data inserted successfully',
      rowsAffected: result.rowsAffected[0]
    }, 201);
  } catch (error) {
    console.error('Error inserting data:', error);
    return c.json({ error: 'Failed to insert data', details: (error as Error).message }, 500);
  }
});

dataRouter.post('/api/query', async (c) => {
  try {
    const pool = getPool();
    if (!pool) {
      return c.json({ error: 'Database not connected' }, 500);
    }

    const body = await c.req.json();
    const { query, params = {} } = body;
    
    if (!query) {
      return c.json({ error: 'Query is required' }, 400);
    }

    const request = pool.request();
    Object.entries(params).forEach(([key, value]) => {
      request.input(key, value);
    });
    
    const result = await request.query(query);
    
    return c.json({ 
      data: result.recordset,
      rowsAffected: result.rowsAffected[0]
    });
  } catch (error) {
    console.error('Error executing query:', error);
    return c.json({ error: 'Failed to execute query', details: (error as Error).message }, 500);
  }
});

export default dataRouter; 