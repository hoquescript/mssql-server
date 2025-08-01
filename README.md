# Email Extractor API Server

A high-performance REST API server built with Hono framework for SQL Server database operations



## Quick Start

### Prerequisites
- [Bun](https://bun.sh/) runtime
- SQL Server database access

### Installation

1. **Clone and install dependencies:**
```bash
git clone <repository-url>
cd server
bun install
```

2. **Configure environment:**
```bash
cp env.example .env
```

3. **Update `.env` with your database credentials:**
```env
# Database Configuration
DB_USER=dotuser
DB_PASSWORD=your_actual_password
DB_NAME=your_database_name
DB_SERVER=103.7.4.146

# Server Configuration
PORT=3000
```

4. **Start the server:**
```bash
bun run dev
```

The server will start on `http://localhost:3000`

## API Reference

### Core Endpoints

#### `POST /api/data`
Insert a single record into any table.

**Request Body:**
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

#### `POST /api/batch-insert` 
Insert multiple records efficiently using database transactions.

**Request Body:**
```json
{
  "table": "users",
  "data": [
    {
      "name": "John Doe",
      "email": "john@example.com",
      "age": 30
    },
    {
      "name": "Jane Smith",
      "email": "jane@example.com",
      "age": 25
    },
    {
      "name": "Bob Wilson",
      "email": "bob@example.com",
      "age": 35
    }
  ]
}
```

**Response:**
```json
{
  "message": "Batch insert completed successfully",
  "rowsAffected": 3,
  "recordsInserted": 3
}
```

#### `POST /api/query`
Execute custom SQL queries with parameterized inputs.

**Request Body:**
```json
{
  "query": "SELECT * FROM users WHERE age > @minAge AND status = @status",
  "params": {
    "minAge": 25,
    "status": "active"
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
      "age": 30,
      "status": "active"
    }
  ],
  "rowsAffected": 1
}
```


## Email Management Examples

### Database Setup

Create the emails table:

```sql
CREATE TABLE emails (
    id INT IDENTITY(1,1) PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    source VARCHAR(100),
    extracted_date DATETIME DEFAULT GETDATE(),
    status VARCHAR(50) DEFAULT 'active',
    metadata NVARCHAR(MAX) -- For additional data as JSON
);

-- Create index for better performance
CREATE INDEX idx_emails_source ON emails(source);
CREATE INDEX idx_emails_status ON emails(status);
```

### Single Email Insert

```javascript
const response = await fetch('http://localhost:3000/api/data', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    table: 'emails',
    data: {
      email: 'john.doe@example.com',
      source: 'website_contact',
      status: 'active',
      metadata: JSON.stringify({ page: '/contact', timestamp: new Date() })
    }
  })
});

const result = await response.json();
console.log(result);
```

### Batch Email Insert

```javascript
const emails = [
  { email: "john.doe@example.com", source: "website_contact" },
  { email: "jane.smith@example.com", source: "newsletter_signup" },
  { email: "bob.wilson@example.com", source: "contact_form" },
  { email: "alice.johnson@example.com", source: "social_media" },
  { email: "charlie.brown@example.com", source: "referral" }
];

const response = await fetch('http://localhost:3000/api/batch-insert', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    table: 'emails',
    data: emails.map(email => ({
      ...email,
      status: 'active',
      metadata: JSON.stringify({ extracted_at: new Date().toISOString() })
    }))
  })
});

const result = await response.json();
console.log(`Inserted ${result.recordsInserted} emails`);
```

### Query Examples

```javascript
const response = await fetch('http://localhost:3000/api/query', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    query: 'SELECT * FROM emails WHERE status = @status ORDER BY extracted_date DESC',
    params: { status: 'active' }
  })
});
```

## Error Handling

The API provides detailed error responses:

**400 Bad Request:**
```json
{
  "error": "Table name and data array are required"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Failed to insert data",
  "details": "Invalid column name 'invalid_column'"
}
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DB_USER` | Database username | `dotuser` |
| `DB_PASSWORD` | Database password | - |
| `DB_NAME` | Database name | - |
| `DB_SERVER` | Database server IP | `103.7.4.146` |
| `PORT` | Server port | `3000` |

## Development

### Available Scripts

```bash
bun run dev          # Start development server
bun run build        # Build for production
bun run start        # Start production server
```




