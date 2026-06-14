# 🛍️ ShopNow — Full-Stack E-Commerce Application

A complete, production-ready e-commerce web application built with React, Node.js, Express, and MongoDB.

---

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── config/          # Database configuration
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth & error middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routes
│   ├── seed.js          # Database seeder
│   ├── server.js        # Entry point
│   ├── .env             # Environment variables
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/  # Reusable components
    │   │   └── layout/  # Navbar
    │   ├── context/     # Auth & Cart context
    │   ├── pages/       # All page components
    │   └── utils/       # Axios instance
    ├── index.html
    └── package.json
```

---

## ⚡ Quick Setup

### Prerequisites
- Node.js v18+ installed
- MongoDB installed locally OR MongoDB Atlas account
- VS Code (recommended)

---

### Step 1 — MongoDB Setup

**Option A: Local MongoDB**
1. Download & install MongoDB: https://www.mongodb.com/try/download/community
2. Start MongoDB service:
   - Windows: MongoDB runs as a service automatically
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

**Option B: MongoDB Atlas (Cloud - Free)**
1. Go to https://cloud.mongodb.com
2. Create a free cluster
3. Get your connection string (looks like: `mongodb+srv://user:pass@cluster.mongodb.net/ecommerce`)
4. Replace `MONGO_URI` in `backend/.env` with your Atlas URI

---

### Step 2 — Backend Setup

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Configure environment (edit .env if needed)
# Default .env works with local MongoDB

# (Optional) Seed the database with sample data
node seed.js

# Start the backend server
npm start
# OR for development with auto-reload:
npm run dev
```

Server runs on **http://localhost:5000**

---

### Step 3 — Frontend Setup

Open a **new terminal**:

```bash
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend runs on **http://localhost:5173**

---

## 🔑 Demo Accounts

After running `node seed.js`:

| Role  | Email           | Password  |
|-------|-----------------|-----------|
| Admin | admin@shop.com  | admin123  |
| User  | user@shop.com   | user123   |

---

## 🌟 Features

### User Features
- ✅ Register & Login with JWT authentication
- ✅ Browse and search products
- ✅ View product details
- ✅ Add to cart, update quantity, remove items
- ✅ Checkout with shipping info
- ✅ View order history

### Admin Features
- ✅ Dashboard with stats (users, products, orders, revenue)
- ✅ Add / Edit / Delete products
- ✅ View all orders & update status
- ✅ View & delete users

---

## 🔌 API Endpoints

### Auth
- `POST /api/auth/register` — Register new user
- `POST /api/auth/login` — Login
- `GET /api/auth/me` — Get current user

### Products
- `GET /api/products` — Get all products (+ `?search=`)
- `GET /api/products/:id` — Get single product
- `POST /api/products` — Create product (Admin)
- `PUT /api/products/:id` — Update product (Admin)
- `DELETE /api/products/:id` — Delete product (Admin)

### Orders
- `POST /api/orders` — Create order
- `GET /api/orders/my` — Get my orders
- `GET /api/orders` — Get all orders (Admin)
- `GET /api/orders/:id` — Get order by ID
- `PUT /api/orders/:id/status` — Update order status (Admin)

### Admin
- `GET /api/admin/stats` — Dashboard stats
- `GET /api/admin/users` — All users
- `DELETE /api/admin/users/:id` — Delete user

---

## 🛠️ Tech Stack

| Layer    | Technology               |
|----------|--------------------------|
| Frontend | React 18 + Vite          |
| Styling  | Tailwind CSS             |
| Routing  | React Router v6          |
| State    | Context API              |
| HTTP     | Axios                    |
| Backend  | Node.js + Express.js     |
| Database | MongoDB + Mongoose       |
| Auth     | JWT (jsonwebtoken)       |
| Password | bcryptjs                 |

---

## 🔧 Environment Variables

`backend/.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

---

## 📝 Notes

- Cart data is stored in `localStorage` (no login required to add items)
- JWT tokens expire after 30 days
- Stock is automatically decremented when an order is placed
- Admins cannot be deleted through the UI
- Image URLs should be publicly accessible URLs (Unsplash, CDN, etc.)
