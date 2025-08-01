import { Hono } from 'hono';
import { config } from 'dotenv';
import { connectDB } from './config/database.js';
import dataRouter from './routes/data.js';
import healthRouter from './routes/health.js';

config();

const app = new Hono();
const PORT = process.env.PORT || 3000;

app.route('/', dataRouter);
app.route('/', healthRouter);

export default {
  port: PORT,
  fetch: app.fetch
};

console.log(`Server running on port ${PORT}`);
connectDB();
