# 🚀 Premium 3D MERN Portfolio CMS

An Awwwards-quality developer portfolio with a secure Admin CMS, built on the MERN stack with React Three Fiber, GSAP, and Framer Motion.

---

## ✨ Features

- **3D Hero Scene** — React Three Fiber particle system, floating tech orb with distort material
- **Smooth Scrolling** — Lenis smooth scroll with GSAP ScrollTrigger
- **Framer Motion** — Page transitions, stagger animations, scroll-triggered reveals
- **Typewriter Effect** — Animated role titles in the hero section
- **Admin CMS** — Secure JWT-protected dashboard to manage projects
- **MongoDB Integration** — Full CRUD for portfolio projects
- **Dark Theme** — Premium glassmorphism design system
- **Fully Responsive** — Mobile-first design

---

## 🛠️ Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18, Vite, React Three Fiber, Drei, Framer Motion, Lenis |
| Backend | Node.js, Express.js, MongoDB, Mongoose |
| Auth | JWT, bcrypt, httpOnly cookies |
| Styling | Vanilla CSS Modules, CSS Custom Properties |

---

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Setup

```bash
git clone <your-repo>
cd Portfolio
```

### 2. Backend Setup

```bash
cd backend
cp .env.example .env
# Edit .env with your MongoDB URI and JWT_SECRET
npm install
npm run seed       # Creates admin account + sample projects
npm run dev        # Starts on http://localhost:5000
```

### 3. Frontend Setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev        # Starts on http://localhost:5173
```

---

## 🔐 Admin Access

After running `npm run seed`, navigate to `http://localhost:5173/admin/login`

| Field | Value |
|---|---|
| Email | `admin@portfolio.dev` |
| Password | `Admin@123` |

> ⚠️ Change credentials in `.env` before deploying to production!

---

## 📦 API Endpoints

### Auth
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Login |
| POST | `/api/auth/logout` | Protected | Logout |
| GET | `/api/auth/me` | Protected | Get current admin |

### Projects
| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/api/projects` | Public | List all (paginated) |
| GET | `/api/projects/:id` | Public | Get one |
| POST | `/api/projects` | Protected | Create |
| PUT | `/api/projects/:id` | Protected | Update |
| DELETE | `/api/projects/:id` | Protected | Delete |

---

## 🚢 Deployment

### Frontend → Vercel
1. Connect GitHub repo to Vercel
2. Set root directory: `frontend`
3. Add env var: `VITE_API_URL=https://your-backend.onrender.com/api`

### Backend → Render
1. New Web Service from GitHub
2. Set root directory: `backend`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables from `.env`

---

## 📁 Project Structure

```
Portfolio/
├── backend/
│   ├── src/
│   │   ├── config/db.js
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── utils/
│   ├── scripts/seed.js
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        │   ├── 3d/           # React Three Fiber scenes
        │   └── layout/       # Navbar, Footer, ScrollProgress
        ├── context/          # Auth + Project contexts
        ├── pages/
        │   ├── Admin/        # Dashboard + Login
        │   └── Home/
        ├── sections/         # Hero, About, Skills, Experience, Projects, Contact
        └── services/         # API layer (axios)
```
