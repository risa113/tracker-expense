# Personal Expense Tracker - MERN Stack

A full-stack web application built with the MERN (MongoDB, Express, React, Node.js) stack that allows users to track their income and expenses with an intuitive dashboard and visualization.

## 📋 Features

✅ User Authentication
- Secure user registration with validation
- JWT-based login system
- Protected routes and transactions
- Secure logout functionality

✅ Transaction Management
- Add income and expense transactions
- View all transactions with filtering
- Edit existing transactions
- Delete transactions with confirmation
- Categorize transactions (Salary, Freelance, Food, Travel, Shopping, Bills, Education, Health, Entertainment, Other)

✅ Financial Dashboard
- View total balance (Income - Expenses)
- View total income
- View total expenses
- View transaction count
- Recent transactions list
- Monthly income and expense chart
- Responsive design for all devices

✅ UI/UX
- Clean, professional light-themed interface
- Responsive layout (desktop, tablet, mobile)
- Loading indicators
- Success and error messages
- Empty state messages
- Confirmation dialogs for destructive actions

## 🛠️ Technology Stack

### Frontend
- **React.js 18+** with Vite
- **React Router DOM** for navigation
- **Axios** for API calls
- **Recharts** for data visualization
- **React Icons** for UI icons
- **Plain CSS** for styling

### Backend
- **Node.js** runtime
- **Express.js** web framework
- **MongoDB** database
- **Mongoose** ODM
- **JWT (JSON Web Token)** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests
- **dotenv** for environment variables

## 📁 Project Structure

```
personal-expense-tracker/
├── client/                          # Frontend React application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── SummaryCard.jsx
│   │   │   ├── TransactionForm.jsx
│   │   │   ├── TransactionList.jsx
│   │   │   └── ExpenseChart.jsx
│   │   ├── pages/
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Dashboard.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── transactionController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Transaction.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── transactionRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js (v14.0.0 or higher)
- npm (v6.0.0 or higher)
- MongoDB (local or MongoDB Atlas)

### Step 1: Clone and Navigate

```bash
git clone https://github.com/risa113/tracker-expense.git
cd personal-expense-tracker
```

### Step 2: MongoDB Setup

#### Option A: Local MongoDB

1. **Install MongoDB Community Edition**
   - Download from: https://www.mongodb.com/try/download/community
   - Follow installation guide for your OS

2. **Start MongoDB Service**
   - **Windows**: MongoDB starts automatically or use MongoDB Compass
   - **macOS**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

#### Option B: MongoDB Atlas (Cloud)

1. **Create MongoDB Atlas Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Sign up for free tier

2. **Create a Cluster**
   - Click "Create a Deployment"
   - Choose M0 (free tier)
   - Select your region
   - Click "Create"

3. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Set username and password
   - Select "Built-in Role: Atlas Admin"
   - Click "Add User"

4. **Add Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow access from anywhere" or add your IP
   - Click "Confirm"

5. **Get Connection String**
   - Click "Connect" on your cluster
   - Select "Drivers"
   - Copy the connection string
   - Format: `mongodb+srv://USERNAME:PASSWORD@CLUSTER/database?retryWrites=true&w=majority`

### Step 3: Backend Setup

```bash
cd server
npm install
```

Create `server/.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/personal-expense-tracker
JWT_SECRET=my_secure_expense_tracker_secret_key_12345
CLIENT_URL=http://localhost:5173
```

**For MongoDB Atlas**, replace MONGO_URI:
```env
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/personal-expense-tracker?retryWrites=true&w=majority
```

Start backend server:

```bash
npm run dev
```

✅ Backend will run at: `http://localhost:5000`

### Step 4: Frontend Setup

Open a new terminal:

```bash
cd client
npm install
```

Create `client/.env` file:

```env
VITE_API_URL=http://localhost:5000/api
```

Start frontend server:

```bash
npm run dev
```

✅ Frontend will run at: `http://localhost:5173`

## 📡 API Endpoints

### Authentication Routes

```
POST   /api/auth/register        Register new user
POST   /api/auth/login           Login user
GET    /api/auth/profile         Get user profile (Protected)
```

### Transaction Routes (All Protected - Requires JWT)

```
GET    /api/transactions         Get all user transactions
POST   /api/transactions         Create new transaction
PUT    /api/transactions/:id     Update transaction
DELETE /api/transactions/:id     Delete transaction
```

## 🔐 Authentication Flow

### Registration

1. User fills registration form (name, email, password, confirm password)
2. Frontend validates all fields
3. Password must be at least 6 characters
4. Confirm password must match password
5. Backend checks for duplicate email
6. Password is hashed using bcryptjs
7. User is created in database
8. JWT token is returned and stored in localStorage
9. User is redirected to dashboard

### Login

1. User enters email and password
2. Backend finds user by email
3. Password is compared with hash using bcryptjs
4. JWT token is generated and returned
5. Token is stored in localStorage
6. User is redirected to dashboard

### Protected Routes

1. JWT token is automatically attached to all API requests
2. Backend verifies token in authMiddleware
3. If token is invalid/expired, user is redirected to login
4. Each transaction is verified to belong to logged-in user

## 📊 Transaction Schema

```javascript
{
  _id: ObjectId,
  user: ObjectId,
  title: String,
  amount: Number,
  type: String,
  category: String,
  date: Date,
  description: String,
  createdAt: Date,
  updatedAt: Date
}
```

### Categories

- **Income**: Salary, Freelance
- **Expense**: Food, Travel, Shopping, Bills, Education, Health, Entertainment, Other

## 🧪 Testing the Application

### Register Test

1. Go to: `http://localhost:5173/register`
2. Fill form with test data
3. Click Register
4. You'll be redirected to dashboard

### Add Transaction Test

1. Click "Add Transaction" on dashboard
2. Fill form with transaction details
3. Click "Add"
4. Transaction appears in list

### Edit Transaction Test

1. Click Edit on any transaction
2. Modify values
3. Click "Update"
4. Changes are reflected immediately

### Delete Transaction Test

1. Click Delete on any transaction
2. Confirm deletion
3. Transaction is removed from list

## ❌ Common Errors and Solutions

### Error: "Cannot GET /api/transactions"

**Cause**: Backend is not running

**Solution**:
```bash
cd server
npm run dev
```

### Error: "CORS error" or "Access to XMLHttpRequest blocked"

**Cause**: CORS not properly configured

**Solution**:
- Ensure `CLIENT_URL=http://localhost:5173` in server/.env
- Check that CORS middleware is enabled in server.js
- Verify frontend is running on port 5173

### Error: "MongooseError: Cannot connect to MongoDB"

**Cause**: MongoDB is not running or connection string is wrong

**Solution**:
- **Local MongoDB**: Ensure MongoDB service is running
- **MongoDB Atlas**: Verify connection string and credentials

### Error: "Invalid or expired token"

**Cause**: JWT token expired or corrupted

**Solution**:
- Log out and log back in
- Clear localStorage

### Error: "EADDRINUSE: address already in use :::5000"

**Cause**: Port 5000 is already in use

**Solution**:
```bash
# Kill process on port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9
```

## 🔍 Development Commands

### Backend

```bash
cd server
npm install
npm run dev
```

### Frontend

```bash
cd client
npm install
npm run dev
```

---

**Happy Tracking!** 💰📊
