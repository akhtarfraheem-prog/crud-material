# Frontend - React + Material UI

This is the frontend application built with React and Material UI.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm start
```

The application will open at http://localhost:3000

## Features

- Material UI components
- Real-time search
- Column sorting
- CRUD operations with modal dialogs
- Form validation
- Success/Error notifications
- Responsive design

## Project Structure

```
src/
├── components/
│   ├── UserTable.js           # Data table with sorting
│   ├── UserForm.js            # Create/Edit form dialog
│   └── DeleteConfirmDialog.js # Delete confirmation
├── services/
│   └── api.js                 # API service layer
├── App.js                     # Main application
├── index.js                   # Entry point
└── index.css                  # Global styles
```

## Available Scripts

- `npm start` - Start development server
- `npm build` - Build for production
- `npm test` - Run tests
- `npm eject` - Eject from Create React App

## Configuration

The API URL is configured in `src/services/api.js`:
```javascript
const API_URL = 'http://localhost:5000/api';
```

Change this if your backend runs on a different port.
