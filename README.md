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

## Complete Example: Posting Array of Emails

### 1. Create Database Table
First, create a table to store emails:

```sql
CREATE TABLE emails (
    id INT IDENTITY(1,1) PRIMARY KEY,
    email VARCHAR(255) NOT NULL,
    source VARCHAR(100),
    extracted_date DATETIME DEFAULT GETDATE(),
    status VARCHAR(50) DEFAULT 'active'
);
```

### 2. Post Single Email
```javascript
const response = await fetch('http://localhost:3000/api/data', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    table: 'emails',
    data: {
      email: 'john.doe@example.com',
      source: 'website_contact',
      status: 'active'
    }
  })
});

const result = await response.json();
console.log(result);
```

### 3. Post Multiple Emails (Batch Insert)
For multiple emails, you can use the query endpoint with a batch insert:

```javascript
const response = await fetch('http://localhost:3000/api/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    query: 'INSERT INTO emails (email, source, status) VALUES (@email1, @source1, @status1), (@email2, @source2, @status2), (@email3, @source3, @status3)',
    params: {
      email1: 'john.doe@example.com',
      source1: 'website_contact',
      status1: 'active',
      email2: 'jane.smith@example.com',
      source2: 'newsletter_signup',
      status2: 'active',
      email3: 'bob.wilson@example.com',
      source3: 'contact_form',
      status3: 'active'
    }
  })
});

const result = await response.json();
console.log(result);
```

### 4. Post Array of Emails (Using Loop)
For a dynamic array of emails, you can use JavaScript/Node.js:

```javascript
const emails = [
  { email: "john.doe@example.com", source: "website_contact" },
  { email: "jane.smith@example.com", source: "newsletter_signup" },
  { email: "bob.wilson@example.com", source: "contact_form" },
  { email: "alice.johnson@example.com", source: "social_media" },
  { email: "charlie.brown@example.com", source: "referral" }
];

// Post each email individually
for (const emailData of emails) {
  const response = await fetch('http://localhost:3000/api/data', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      table: 'emails',
      data: {
        ...emailData,
        status: 'active'
      }
    })
  });
  
  const result = await response.json();
  console.log(`Inserted: ${emailData.email}`, result);
}
```

### 5. Retrieve All Emails
```javascript
const response = await fetch('http://localhost:3000/api/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    query: 'SELECT * FROM emails ORDER BY extracted_date DESC'
  })
});

const result = await response.json();
console.log(result.data);
```

### 6. Search Emails by Source
```javascript
const response = await fetch('http://localhost:3000/api/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    query: 'SELECT * FROM emails WHERE source = @source',
    params: {
      source: 'website_contact'
    }
  })
});

const result = await response.json();
console.log(result.data);
```

### 7. Count Total Emails
```javascript
const response = await fetch('http://localhost:3000/api/query', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    query: 'SELECT COUNT(*) as total_emails FROM emails WHERE status = @status',
    params: {
      status: 'active'
    }
  })
});

const result = await response.json();
console.log(`Total emails: ${result.data[0].total_emails}`);
```

## Error Handling
The API returns appropriate error messages:
- `400`: Invalid request data
- `500`: Database connection or query errors

Example error response:
```json
{
  "error": "Failed to insert data",
  "details": "Invalid column name 'invalid_column'"
}
```
