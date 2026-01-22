# SmartCart

A full-stack e-commerce platform built with the MERN stack (MongoDB, Express, React, Node.js).

## Prerequisites

- **Node.js**: Ensure Node.js is installed.
- **MongoDB**: Ensure MongoDB is running locally on port `27017`.

## Getting Started

### 1. Setup Environment

**Backend (.env)**
The server comes pre-configured, but ensure `server/.env` exists with:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/smartcart
JWT_SECRET=supersecretkey123
```

### 2. Seed Database (Optional)
To populate the database with sample products and users:
```bash
# Run from the root directory
node server/seeder.js
```

### 3. Start the Backend Server
```bash
# Run from the root directory
node server/index.js
```
The server will start on `http://localhost:5000`.

### 4. Start the Frontend Application
Open a new terminal window:
```bash
cd client
npm run dev
```
The application will run at `http://localhost:5173`.

## Login Credentials
- **Admin**: `admin@example.com` / `123456`
- **User**: `john@example.com` / `123456`
