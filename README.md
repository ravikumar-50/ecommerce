# QuickCart Full-Stack E-Commerce Web Application

**QuickCart** is a lightweight, responsive, and beginner-friendly full-stack E-Commerce platform designed specifically for learning, presentation, and portfolio displays. 

It replicates a real-world online shopping application with essential features like dynamic catalog browsing, client/server synchronized carts, checkout processing, order tracking, and a comprehensive admin control panel—all optimized for local development and designed to run smoothly on low-end laptops.

---

## 🌟 Key Features

### 🛒 Customer Experience
* **Dynamic Home & Catalog**: Responsive catalog page with instant Search keyword matches, Category filters, and Price/Rating sorting.
* **Product Detail Views**: Large high-resolution images, detailed descriptions, quantity increments, and active inventory status warnings (e.g. "Only 3 left!").
* **Dual-Sync Shopping Cart**: Highly optimized Cart state that stores items in client `localStorage` for instant and unauthenticated browsing, merging and syncing automatically with MongoDB once the user signs in.
* **Mock Checkout Process**: Clean billing and shipping forms supporting a simulated "Cash on Delivery" order checkout with inventory stock decrements and success animations.
* **Order History Tracking**: Interactive purchase log displaying dates, totals, shipping details, and colorful real-time order status badges.

### 🛡️ Admin Dashboard
* **Product Inventory CRUD**: Create, edit (via modal panels), and delete products dynamically.
* **Order Log Tracking**: Access all orders submitted in the database, complete with buyer contact details.
* **Order Status updates**: Easily adjust order processing states (`Pending` ➔ `Processing` ➔ `Shipped` ➔ `Delivered` ➔ `Cancelled`) via dropdown controls.

---

## 💻 Tech Stack

### Frontend
* **React.js** (Vite bundler)
* **Tailwind CSS** (v3 stable layout engine)
* **Axios** (ESM API client with automatic token injection)
* **React Router DOM v6** (Stateful multi-view router)
* **Lucide React** (Clean, minimalist icons)

### Backend
* **Node.js** & **Express.js** (REST API architecture)
* **MongoDB** & **Mongoose** (Beginner-friendly document database schemas)
* **JWT (JSON Web Token)** (Stateless authorization sessions)
* **Bcrypt.js** (Robust, salted password hashing)

---

## 📂 Project Structure

```text
ProjectManagemt/
├── backend/
│   ├── config/db.js          # MongoDB Mongoose connection
│   ├── middleware/           # JWT and role restriction filters
│   ├── models/               # User, Product, Cart, Order models
│   ├── routes/               # Modular Express API endpoints
│   ├── seed.js               # Database population script
│   ├── server.js             # Core Express server entrypoint
│   └── .env.example          # Environment configuration template
├── frontend/
│   ├── src/
│   │   ├── components/       # Common Navbars, Footers, ProductCards
│   │   ├── context/          # Auth, Cart, and custom Toast providers
│   │   ├── pages/            # Page view controllers
│   │   ├── services/api.js   # Axios config with token interceptors
│   │   ├── App.jsx           # Routing & Context mapping wrapper
│   │   └── index.css         # Google Fonts, Custom animations
│   ├── tailwind.config.js    # Tailwind layout patterns
│   └── vite.config.js        # Vite bundler parameters
└── README.md                 # Project documentation
```

---

## 🚀 Local Installation & Run Guide

Follow these steps to run the complete QuickCart application locally on your computer.

### Step 1: Start MongoDB
Ensure you have **MongoDB Community Server** running locally, or have access to a remote **MongoDB Atlas** connection string.
* Default local connection string used: `mongodb://127.0.0.1:27017/quickcart`

### Step 2: Configure & Seed the Backend
1. Open a terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. Create your `.env` configuration file by copying the template:
   ```bash
   copy .env.example .env
   # Or manually create .env and define:
   # PORT=5000
   # MONGODB_URI=mongodb://127.0.0.1:27017/quickcart
   # JWT_SECRET=quickcart_secret_key
   ```
3. Run the **Seeder Script** to automatically clear out old items and populate the database with realistic mock products, an admin account, and a test customer account:
   ```bash
   npm run seed
   ```
4. Start the Express backend server in development mode (launches on port `5000` with hot-reloading active):
   ```bash
   npm run dev
   ```

### Step 3: Run the Frontend
1. Open a separate terminal and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. Start the Vite React development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to the URL displayed in the terminal (usually `http://localhost:5173`).

---

## 🔑 Prepopulated Testing Accounts

You can immediately log in and test different user roles using the prepopulated credentials loaded during seeding:

### 👤 Test Customer Account
* **Email:** `user@quickcart.com`
* **Password:** `user123`
* **Capabilities:** Browse items, search catalog, add items to cart, place cash on delivery orders, track order history.

### 👑 Admin Manager Account
* **Email:** `admin@quickcart.com`
* **Password:** `admin123`
* **Capabilities:** All customer rights, plus access to the **Admin Dashboard** tab to create/edit/delete products, view all orders, and adjust fulfillment statuses.
