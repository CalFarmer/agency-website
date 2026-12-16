# Personal CRM API

A simple REST API for managing contacts.

## Setup

```bash
cp .env.example .env  # Update with your MongoDB credentials
npm install
node server.js
```

## API Endpoints

- `GET /api/contacts` - Get all contacts
- `POST /api/contacts` - Create new contact
- `GET /api/contacts/:id` - Get specific contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact
- `GET /health` - Health check

## Request Body (Create/Update)

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "555-1234",
  "tags": ["personal", "friend"],
  "notes": "Met at conference in 2023"
}
```

## Environment Variables

- `MONGODB_URI` - MongoDB connection string
- `MONGODB_DBNAME` - Database name (optional, defaults to 'crm')