import sql from 'mssql';

export const sqlConfig = {
  user: process.env.DB_USER || 'dotuser',
  password: process.env.DB_PASSWORD || 'your_password_here',
  database: process.env.DB_NAME || 'your_database_name',
  server: process.env.DB_SERVER || '103.7.4.146',
  pool: {
    max: 10,
    min: 0,
    idleTimeoutMillis: 30000
  },
  options: {
    encrypt: true,
    trustServerCertificate: true
  }
};

let pool: sql.ConnectionPool;

export async function connectDB() {
  try {
    pool = await sql.connect(sqlConfig);
    console.log('Connected to SQL Server');
  } catch (err) {
    console.error('Database connection failed:', err);
  }
}

export function getPool() {
  return pool;
} 