# ShopEasy — E-Commerce Web Application

A full-stack online store with product catalog, cart, checkout, JWT authentication,
role-based access (Admin/User), and order tracking.

**Stack:** React (Vite) frontend · Node.js/Express backend · MongoDB (Mongoose)

---

## Project Structure

```
ecommerce-app/
├── backend/          Express API + MongoDB models
└── frontend/         React (Vite) client
```

## Features

- **Product catalog** with search and category filter
- **Cart** with add/remove/update quantity (persisted in browser)
- **Checkout** with shipping address form, places a real order against the API
- **JWT authentication** — register/login, token stored client-side
- **Role-based access** — `user` (browse, buy, view own orders) vs `admin`
  (manage products, view & update all orders)
- **REST API** for products and orders, protected with auth/admin middleware
- **MongoDB** persistence via Mongoose, with stock decremented on order placement

---

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=any_long_random_string
PORT=5000
```

If you don't have MongoDB installed locally, create a free cluster at
[MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and paste its connection
string into `MONGO_URI` instead.

Seed the database with an admin user, a test user, and sample products:
```bash
npm run seed
```
This creates:
- Admin: `admin@example.com` / `admin123`
- User: `user@example.com` / `user123`
- 6 sample products

Start the API:
```bash
npm run dev      # with nodemon (auto-restart)
# or
npm start
```
API runs at `http://localhost:5000`.

---

## 2. Frontend Setup

```bash
cd frontend
npm install
cp .env.example .env
```

`.env` should point at your backend:
```
VITE_API_URL=http://localhost:5000/api
```

Start the dev server:
```bash
npm run dev
```
App runs at `http://localhost:3000`.

---

## 3. Using the App

1. Open `http://localhost:3000` — browse the product catalog (no login needed).
2. **Register** a new account, or **log in** as the seeded admin/user.
3. Add products to your cart, go to **Cart → Checkout**, fill in shipping
   details, and place the order (decrements stock, creates an order record).
4. View your purchase history under **My Orders**.
5. Log in as `admin@example.com` to access the **Admin** panel:
   - **Manage Products** — add, edit, delete products
   - **Manage Orders** — view all customer orders, update status
     (Pending → Processing → Shipped → Delivered/Cancelled)

---

## API Reference

| Method | Endpoint                  | Access        | Description                  |
|--------|----------------------------|---------------|-------------------------------|
| POST   | `/api/auth/register`       | Public        | Create account                |
| POST   | `/api/auth/login`          | Public        | Login, returns JWT            |
| GET    | `/api/auth/me`             | Logged in     | Current user profile          |
| GET    | `/api/products`            | Public        | List products (search/filter) |
| GET    | `/api/products/:id`        | Public        | Single product                |
| POST   | `/api/products`            | Admin         | Create product                |
| PUT    | `/api/products/:id`        | Admin         | Update product                |
| DELETE | `/api/products/:id`        | Admin         | Delete product                |
| POST   | `/api/orders`               | Logged in     | Place an order                |
| GET    | `/api/orders/my-orders`     | Logged in     | Current user's orders         |
| GET    | `/api/orders/all`           | Admin         | All orders                    |
| GET    | `/api/orders/:id`            | Owner/Admin   | Single order                  |
| PUT    | `/api/orders/:id/status`     | Admin         | Update order status           |

---

## Notes / Possible Extensions

- Passwords are hashed with bcrypt; JWTs expire after 30 days.
- For a production deployment, swap the placeholder image URLs for real
  uploads (e.g. Cloudinary) and add a payment gateway integration (Razorpay/Stripe)
  instead of the current "Cash on Delivery" stub.
- Deploy backend to Render/Railway and frontend to Vercel/Netlify, matching the
  workflow you've already used for your other projects.
