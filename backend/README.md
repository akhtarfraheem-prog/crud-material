# Backend - Node.js + Express + MySQL

This is the backend API for the CRUD application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with your MySQL credentials
```

3. Setup database:
```bash
mysql -u root -p < database.sql
```

4. Run server:
```bash
# Production
npm start

# Development (with nodemon)
npm run dev
```

## API Documentation

### Get All Users
```
GET /api/users
Query params: search, sortBy, sortOrder
```

### Get User by ID
```
GET /api/users/:id
```

### Create User
```
POST /api/users
Body: { name, email, phone, position }
```

### Update User
```
PUT /api/users/:id
Body: { name, email, phone, position }
```

### Delete User
```
DELETE /api/users/:id
```

## Environment Variables

- `DB_HOST`: MySQL host (default: localhost)
- `DB_USER`: MySQL username
- `DB_PASSWORD`: MySQL password
- `DB_NAME`: Database name (default: crud_db)
- `DB_PORT`: MySQL port (default: 3306)
- `PORT`: Server port (default: 5000)
