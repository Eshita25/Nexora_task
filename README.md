# Mock E-Commerce Cart

A simple full-stack shopping cart built with React (frontend) and Node.js (backend).

---

## Features
- Product listing with pagination (9 items per page)
- Add and remove items from cart
- Checkout form with dynamic receipt generation
- Minimal Spotify-inspired dark UI

---

## Tech Stack
**Frontend:** React, Axios, CSS Grid  
**Backend:** Node.js, Express, MongoDB / mock data

---

## Installation and Setup
```bash
# 1. Clone the repository
git clone "https://github.com/your-username/mock-ecom-cart.git"
cd mock-ecom-cart

# 2. Frontend setup
cd frontend
npm install
npm start
##### Frontend will run on http://localhost:3000

# 3. Backend setup (open a new terminal window in project root)
cd backend
npm install
node server.js
##### Backend will run on http://localhost:5000


# API Endpoints
GET     /api/products       -> Fetch all available products
GET     /api/cart           -> Retrieve all items in the cart
POST    /api/cart           -> Add an item to the cart
DELETE  /api/cart/:id       -> Remove an item from the cart
POST    /api/checkout       -> Generate checkout receipt
```

---

## Notes
- Run both frontend and backend simultaneously for full functionality.
- Use `pkill node` to stop backend if needed.
