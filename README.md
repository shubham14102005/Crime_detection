# Crime Detection Web App

A MERN stack application for Criminal Modus Operandi (M.O.) Database System designed for police officers to identify potential suspects based on crime patterns.

## Features

- **User Authentication**: JWT-based authentication with role-based access (Admin/Officer)
- **Criminal Profile Management**: Admin can create, edit, and delete criminal profiles
- **Chargesheet Management**: Link multiple charges to criminal profiles
- **M.O. Search**: Powerful keyword-based search for identifying suspects
- **Secure Access**: Role-based permissions ensuring data security

## Tech Stack

- **Frontend**: React.js
- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)

## Project Structure

```
crime_detection/
├── backend/           # Node.js/Express API server
├── frontend/          # React.js client application
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)

### Backend Setup
1. Navigate to backend directory: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` file with required environment variables
4. Start the server: `npm run dev`

### Frontend Setup
1. Navigate to frontend directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm start`

## User Roles

- **Admin**: Can perform all CRUD operations on criminal profiles and chargesheets
- **Officer**: Can only search the database and view records

## API Endpoints

- POST `/api/auth/login` - User authentication
- GET `/api/criminals/search` - Search criminals by M.O. keywords
- POST `/api/criminals` - Create new criminal profile (Admin only)
- GET `/api/criminals/:id` - Get criminal details
- POST `/api/chargesheets` - Add chargesheet (Admin only)

## Database Schema

### Users Collection
- username: String
- password: String (hashed)
- role: String ('Admin'/'Officer')

### Criminals Collection
- name: String
- alias: String
- dob: Date
- photoUrl: String
- modusOperandi: String (searchable text)

### Chargesheets Collection
- caseId: String
- date: Date
- crimeType: String
- summary: String
- criminalId: ObjectId (reference to criminal)