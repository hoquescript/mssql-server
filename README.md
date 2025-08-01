# SQL Server API

Express server with MS SQL Server connectivity using Hono framework.

## Setup

1. Install dependencies:
```bash
bun install
```

2. Create `.env` file:
```bash
cp env.example .env
```

3. Update `.env` file with your database credentials:
```env
# Database Configuration
DB_USER=dotuser
DB_PASSWORD=your_actual_password
DB_NAME=your_database_name
DB_SERVER=103.7.4.146

# Server Configuration
PORT=3000
```

4. Start server:
```bash
bun run dev
```

## Environment Variables

- `DB_USER`: Database username (default: dotuser)
- `DB_PASSWORD`: Database password
- `DB_NAME`: Database name
- `DB_SERVER`: Database server IP (default: 103.7.4.146)
- `PORT`: Server port (default: 3000)

## API Endpoints

### POST /api/data
Insert data into a table.

**Request:**
```json
{
  "table": "users",
  "data": {
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }
}
```

**Response:**
```json
{
  "message": "Data inserted successfully",
  "rowsAffected": 1
}
```

### POST /api/query
Execute custom SQL queries.

**Request:**
```json
{
  "query": "SELECT * FROM users WHERE age > @minAge",
  "params": {
    "minAge": 25
  }
}
```

**Response:**
```json
{
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30
    }
  ],
  "rowsAffected": 1
}
```

### GET /api/health
Check server and database status.

**Response:**
```json
{
  "status": "OK",
  "database": "Connected"
}
```
