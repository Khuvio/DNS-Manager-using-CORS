# 🌐 DNS Manager — MERN Stack + MVC Architecture

A full-featured DNS record management system built with **MongoDB, Express, React, Node.js** following **MVC (Model-View-Controller)** architecture.

---

## 🚀 Quick Start (No Install Needed)

### Option A — Just Open in Browser (Zero Setup)
```
Open: client/public/index.html  ← Double-click, works instantly!
```
Uses React via CDN. No Node.js or npm needed. Full mock backend included.

**Demo Credentials:**
- Admin: `admin@example.com` / `admin123`
- Viewer: `viewer@example.com` / `viewer123`

---

### Option B — Full MERN Stack (With MongoDB)

#### Prerequisites
- Node.js 18+
- MongoDB running locally OR MongoDB Atlas URI

#### Setup
```bash
# 1. Install dependencies
npm install

# 2. Copy env file
cp .env.example .env

# 3. Edit .env with your MongoDB URI (optional, defaults to localhost)
# MONGO_URI=mongodb://localhost:27017/dns_manager

# 4. Seed sample data
npm run seed

# 5. Start server
npm start         # Production
npm run dev       # Development (with nodemon auto-reload)
```

Server starts at: **http://localhost:5000**

---

## 📁 Project Structure (MVC)

```
dns-manager/
├── server/
│   ├── server.js                  ← Entry point (Express app)
│   ├── models/
│   │   ├── DNSRecord.js           ← M: DNS Record Mongoose schema
│   │   └── User.js                ← M: User Mongoose schema
│   ├── controllers/
│   │   ├── dnsController.js       ← C: DNS CRUD business logic
│   │   └── authController.js      ← C: Auth (login/register)
│   ├── routes/
│   │   ├── dnsRoutes.js           ← Route → Controller mapping
│   │   └── authRoutes.js          ← Auth routes
│   ├── middleware/
│   │   ├── auth.js                ← JWT protect + admin guard
│   │   └── errorHandler.js        ← Global error handler
│   └── config/
│       └── seed.js                ← Sample data seeder
├── client/
│   ├── public/index.html          ← React (CDN) frontend
│   └── build/index.html           ← Served by Express in production
├── package.json
├── .env.example
└── README.md
```

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint           | Description         | Auth |
|--------|--------------------|---------------------|------|
| POST   | /api/auth/register | Register user       | None |
| POST   | /api/auth/login    | Login (get JWT)     | None |
| GET    | /api/auth/me       | Get current user    | JWT  |

### DNS Records
| Method | Endpoint               | Description          | Auth        |
|--------|------------------------|----------------------|-------------|
| GET    | /api/dns               | List all records     | JWT         |
| GET    | /api/dns/:id           | Get single record    | JWT         |
| POST   | /api/dns               | Create record        | JWT + Admin |
| PUT    | /api/dns/:id           | Update record        | JWT + Admin |
| DELETE | /api/dns/:id           | Delete record        | JWT + Admin |
| PATCH  | /api/dns/:id/toggle    | Toggle active status | JWT + Admin |
| GET    | /api/dns/zones         | List all zones       | JWT         |
| GET    | /api/dns/lookup/:domain| DNS lookup           | None        |

### Query Parameters (GET /api/dns)
- `?zone=example.com` — Filter by zone
- `?type=A` — Filter by record type
- `?domain=mail` — Search by domain
- `?page=1&limit=20` — Pagination

---

## 🎯 Features

### Frontend (React CDN)
- ✅ Login/Auth with role-based access (Admin/Viewer)
- ✅ Dashboard with stats and charts
- ✅ Full CRUD for DNS records (Create, Read, Update, Delete)
- ✅ Toggle active/inactive per record
- ✅ Filter by zone, type, or search text
- ✅ DNS Lookup tool
- ✅ Zone management view
- ✅ Toast notifications
- ✅ Responsive design

### Backend (Express + Mongoose)
- ✅ MVC architecture (Models → Controllers → Routes)
- ✅ JWT authentication middleware
- ✅ Role-based authorization (admin/viewer)
- ✅ Input validation via Mongoose schema
- ✅ Global error handler
- ✅ Pagination support
- ✅ Duplicate record detection

### DNS Record Types Supported
A, AAAA, CNAME, MX, TXT, NS, PTR, SRV, SOA

---

## 🛠 Tech Stack
| Layer      | Technology           |
|------------|----------------------|
| Frontend   | React 18 (CDN/JSX)   |
| Backend    | Node.js + Express 4  |
| Database   | MongoDB + Mongoose 8 |
| Auth       | JWT + bcryptjs       |
| Dev Tool   | nodemon              |
