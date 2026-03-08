# Material UI CRUD Application

A full-stack CRUD (Create, Read, Update, Delete) application built with React, Material UI, Node.js, Express, and MySQL. Features include sorting, searching, and a modern, responsive UI.

## 🚀 Features

- ✅ **Full CRUD Operations**: Create, Read, Update, and Delete users
- 🔍 **Search Functionality**: Search across name, email, phone, and position
- 🔄 **Sorting**: Sort by any column (ID, Name, Email, Phone, Position)
- 🎨 **Material UI Design**: Modern and responsive interface
- ⚡ **Real-time Updates**: Instant feedback with loading states
- 📱 **Responsive**: Works on desktop, tablet, and mobile devices
- 🔔 **Notifications**: User-friendly success and error messages

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [MySQL](https://www.mysql.com/) (v5.7 or higher)
- npm or yarn package manager

## 🛠️ Installation

### 1. Clone or Navigate to the Project

```bash
cd crud-material
```

### 2. Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment variables
# Copy .env.example to .env and update with your MySQL credentials
cp .env.example .env

# Edit .env file with your database credentials
# DB_HOST=localhost
# DB_USER=root
# DB_PASSWORD=yourpassword
# DB_NAME=crud_db
# DB_PORT=3306
# PORT=5000
```

### 3. Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run the database.sql script
source database.sql

# Or manually execute:
# CREATE DATABASE crud_db;
# USE crud_db;
# Then copy and paste the table creation and sample data from database.sql
```

### 4. Frontend Setup

```bash
# Navigate to frontend folder (from project root)
cd frontend

# Install dependencies
npm install
```

## 🚀 Running the Application

### Start Backend Server

```bash
# From backend folder
cd backend
npm start

# Or for development with auto-reload
npm run dev
```

Backend will run on: http://localhost:5000

### Start Frontend Application

```bash
# From frontend folder (in a new terminal)
cd frontend
npm start
```

Frontend will run on: http://localhost:3000

## 📁 Project Structure

```
crud-material/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   └── userController.js    # User CRUD logic
│   ├── routes/
│   │   └── userRoutes.js        # API routes
│   ├── .env                     # Environment variables
│   ├── .env.example             # Environment template
│   ├── database.sql             # Database schema
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express server
│
├── frontend/
│   ├── public/
│   │   └── index.html           # HTML template
│   ├── src/
│   │   ├── components/
│   │   │   ├── UserTable.js     # User table component
│   │   │   ├── UserForm.js      # Create/Edit form
│   │   │   └── DeleteConfirmDialog.js
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.js               # Main application
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   └── package.json             # Frontend dependencies
│
└── README.md                    # This file
```

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users with optional search and sorting |
| GET | `/api/users/:id` | Get single user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/:id` | Update existing user |
| DELETE | `/api/users/:id` | Delete user |

### Query Parameters for GET /api/users

- `search`: Search term (searches across name, email, phone, position)
- `sortBy`: Column to sort by (id, name, email, phone, position)
- `sortOrder`: Sort order (ASC or DESC)

Example: `/api/users?search=john&sortBy=name&sortOrder=ASC`

## 💡 Usage

1. **View Users**: All users are displayed in a table with sorting capabilities
2. **Search**: Type in the search box to filter users in real-time
3. **Sort**: Click on any column header to sort by that column
4. **Add User**: Click the "Add User" button to create a new user
5. **Edit User**: Click the edit icon (✏️) on any row to modify user details
6. **Delete User**: Click the delete icon (🗑️) to remove a user (with confirmation)

## 🎨 Technologies Used

### Frontend
- **React** - UI library
- **Material UI (MUI)** - Component library
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **MySQL2** - MySQL client
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variables

## 🐛 Troubleshooting

### Database Connection Error
- Verify MySQL is running
- Check credentials in `.env` file
- Ensure database `crud_db` is created

### Port Already in Use
- Backend: Change `PORT` in `.env`
- Frontend: React will prompt to use different port

### CORS Errors
- Ensure backend is running on port 5000
- Check API URL in `frontend/src/services/api.js`

## 📝 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created with ❤️ using React and Material UI

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!
