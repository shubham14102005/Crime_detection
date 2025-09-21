# Crime Detection Web App - Setup Guide

## Prerequisites

Before running the application, make sure you have the following installed:

1. **Node.js** (v14 or higher) - [Download from nodejs.org](https://nodejs.org/)
2. **MongoDB** - Either:
   - Local MongoDB installation - [Download from mongodb.com](https://www.mongodb.com/try/download/community)
   - MongoDB Atlas (cloud) - [Sign up at mongodb.com/atlas](https://www.mongodb.com/atlas)

## Quick Start

### 1. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies (already done)
npm install

# Seed the database with sample data
npm run seed

# Start the development server
npm run dev
```

The backend server will start on `http://localhost:5000`

### 2. Frontend Setup

Open a new terminal window/tab:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies (already done)
npm install

# Start the React development server
npm start
```

The frontend will start on `http://localhost:3000` and automatically open in your browser.

## Database Configuration

### Option 1: Local MongoDB
- Make sure MongoDB is running on your local machine
- The app will connect to `mongodb://localhost:27017/crime_detection`
- No additional configuration needed

### Option 2: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get your connection string
4. Update the `MONGODB_URI` in `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/crime_detection
   ```

## Demo Credentials

After running the seed script, you can login with these accounts:

### Admin Account
- **Username:** `admin`
- **Password:** `admin123`
- **Permissions:** Full access - can create/edit criminals and cases

### Officer Account
- **Username:** `officer1`
- **Password:** `officer123`
- **Permissions:** Read-only - can search and view criminal profiles

## Application Features

### For Officers:
1. **Search Dashboard** - Search criminals by M.O. keywords
2. **Criminal Profiles** - View detailed criminal information and case history
3. **Search Examples** - Try keywords like:
   - "lock picking"
   - "jewelry store"
   - "night burglar"
   - "electronic devices"

### For Admins:
- All Officer features, plus:
4. **Add Criminals** - Create new criminal profiles
5. **Manage Cases** - Add chargesheets to existing criminals

## Testing the Search Functionality

The sample database includes several criminals with different M.O. patterns:

1. **John Smith** ("The Night Burglar")
   - Search: "lock picking", "holiday", "apartment"
   
2. **Maria Garcia** ("The Shadow")
   - Search: "jewelry store", "glass cutting", "morning"
   
3. **Robert Johnson** ("Tech Thief")
   - Search: "electronic devices", "lunch hours", "office"

4. **Emma Wilson** ("The Phantom")
   - Search: "luxury vehicles", "shopping mall", "key jammers"

5. **Michael Brown** ("Cash King")
   - Search: "bank fraud", "fake ID", "business attire"

## File Structure

```
crime_detection/
├── backend/               # Node.js/Express API
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── controllers/      # Business logic
│   ├── middleware/       # Authentication middleware
│   ├── server.js         # Main server file
│   ├── seed.js           # Database seeder
│   └── .env              # Environment variables
├── frontend/             # React application
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── context/      # React context (auth)
│   │   ├── services/     # API services
│   │   ├── types/        # TypeScript types
│   │   └── styles/       # CSS stylesheets
│   └── public/           # Static assets
└── README.md             # Project documentation
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/profile` - Get current user

### Criminal Management
- `GET /api/criminals/search?query=keywords` - Search criminals
- `GET /api/criminals/:id` - Get criminal details
- `POST /api/criminals` - Create criminal (Admin only)
- `PUT /api/criminals/:id` - Update criminal (Admin only)

### Chargesheets
- `POST /api/chargesheets` - Create chargesheet (Admin only)
- `GET /api/chargesheets/criminal/:id` - Get criminal's cases

## Troubleshooting

### Common Issues:

1. **MongoDB Connection Error**
   - Make sure MongoDB is running
   - Check the connection string in `.env`
   - Ensure network access for MongoDB Atlas

2. **Port Already in Use**
   - Backend: Change `PORT` in `.env`
   - Frontend: React will prompt to use different port

3. **CORS Issues**
   - The backend is configured to allow all origins in development
   - Check that backend is running on port 5000

4. **Search Not Working**
   - Ensure you've run `npm run seed` to populate the database
   - Check that text indexes were created properly

### Getting Help

If you encounter issues:
1. Check the browser console for frontend errors
2. Check the terminal for backend errors
3. Ensure both servers are running
4. Verify MongoDB connection

## Next Steps

This is a prototype/intermediate level application. To make it production-ready, consider:

1. **Security Enhancements:**
   - Add password strength requirements
   - Implement rate limiting
   - Add HTTPS/SSL
   - Environment-specific configurations

2. **Features:**
   - Photo upload functionality
   - Advanced search filters
   - Report generation
   - Data analytics dashboard

3. **Performance:**
   - Database optimization
   - Caching implementation
   - Image optimization
   - Load balancing

4. **Testing:**
   - Unit tests
   - Integration tests
   - End-to-end testing

Enjoy using the Crime Detection Web App! 🔍