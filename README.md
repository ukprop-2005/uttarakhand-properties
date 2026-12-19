# UTTARAKHAND PROPERTIES — Full-Stack Real Estate Website

A modern, luxury, full-stack real estate website and property management platform built for **UTTARAKHAND PROPERTIES** (Est. 2005, Delhi, India — Owner: **Pushkar Singh Karasi**).

Serves properties across **Delhi**, **Dehradun**, and **Gujarat**: residential plots, commercial plots, independent houses, flats/apartments, villas, agricultural land, commercial properties, investment opportunities, and rental listings.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| **Frontend** | React 18, Vite, Tailwind CSS, React Router v6, Framer Motion, Lucide Icons, Axios |
| **Backend** | Node.js, Express.js, REST API, Zod validation, Helmet, CORS, Express Rate Limit |
| **Database** | MongoDB Atlas + Mongoose |
| **Authentication** | JWT (httpOnly cookie + Bearer header) + bcryptjs password hashing |
| **Image Storage** | Cloudinary (production) with local disk fallback (`server/uploads/`) for local dev |
| **Deployment** | Frontend on **Vercel** · Backend on **Render / Railway / VPS** |

---

## Project Structure

```text
uttarakhand-properties/
├── client/                  # React + Vite + Tailwind + Framer Motion frontend (Vercel-ready)
│   ├── public/
│   │   ├── images/          # Curated luxury property & city banner photography
│   │   ├── robots.txt
│   │   ├── sitemap.xml
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/             # Axios API client
│   │   ├── components/      # Navbar, Footer, Logo, Preloader, SEO, PropertyCard, SearchBar, PropertyGallery, AdminLayout, PropertyFormModal
│   │   ├── context/         # AuthContext, SettingsContext, ToastContext
│   │   ├── pages/           # Home, Delhi/Dehradun/Gujarat, Properties, PropertyDetails, ListProperty, About, Contact, Legal, Admin/*
│   │   └── utils/           # INR price formatting, WhatsApp helpers, constants
│   ├── vercel.json          # SPA rewrite rules & image caching headers
│   └── .env.example
├── server/                  # Node.js + Express + Mongoose REST API
│   ├── src/
│   │   ├── config/          # env, MongoDB connection, Cloudinary config
│   │   ├── models/          # Admin, Property, Submission, Enquiry, SiteSettings
│   │   ├── middleware/      # JWT auth, Multer upload validation, rate limiting, error handling
│   │   ├── controllers/     # Auth, Property, Submission, Enquiry, Settings, Stats, SEO Sitemap
│   │   ├── routes/          # REST API endpoints
│   │   ├── utils/           # Slugify, Zod validators, Cloudinary/local storage adapter
│   │   ├── scripts/         # seed.js, seedData.js, devDemo.js
│   │   ├── app.js
│   │   └── server.js
│   ├── render.yaml          # Ready-to-use Render backend deployment blueprint
│   └── .env.example
└── package.json
```

---

## Quick Start (Local Development)

### Prerequisites
- Node.js **18+** (tested on Node 24)
- npm **9+**
- MongoDB Atlas URI (or local MongoDB) — **or** use the built-in local demo mode for instant testing

### 1. Install dependencies
```bash
npm run install:all
```

### 2. Configure environment variables
Copy the example files and fill in your credentials:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

#### `server/.env`
```env
NODE_ENV=development
PORT=5000
CLIENT_URL=http://localhost:5173
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/uttarakhand_properties?retryWrites=true&w=majority
JWT_SECRET=your-strong-random-secret-at-least-32-characters
JWT_EXPIRES_IN=7d

# Initial admin account created by `npm run seed`
ADMIN_NAME=Pushkar Singh Karasi
ADMIN_EMAIL=admin@uttarakhandproperties.in
ADMIN_PASSWORD=YourStrongPasswordHere

# Cloudinary (recommended for permanent image uploads)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_FOLDER=uttarakhand-properties

SERVER_PUBLIC_URL=http://localhost:5000
SITE_PUBLIC_URL=http://localhost:5173
```

#### `client/.env`
```env
VITE_API_URL=http://localhost:5000/api
VITE_SITE_URL=http://localhost:5173
```

### 3. Seed database with Admin Account + Clearly Labelled DEMO Properties
```bash
npm run seed
```
This creates:
- Your administrator account (from `ADMIN_EMAIL` / `ADMIN_PASSWORD`)
- Default site settings (phones `9999709744` & `8278556212`, office location `Delhi, India`, editable business hours)
- 13 clearly labelled **DEMO** properties across Delhi, Dehradun, and Gujarat (plus 1 sample owner submission & 1 sample enquiry for testing admin workflows)

### 4. Start Backend & Frontend
In two terminals:
```bash
# Terminal 1 — Backend API (connects to your MONGODB_URI)
npm run dev:server

# Terminal 2 — React Frontend
npm run dev:client
```
Open **http://localhost:5173**.

> **Instant Local Testing Without MongoDB Atlas:**
> If you don't have a MongoDB Atlas URI configured yet, run `npm run dev:server:demo` instead of `npm run dev:server`. It starts an ephemeral in-memory MongoDB instance seeded with demo listings using the exact same Mongoose models and REST API. **Never use `dev:server:demo` in production.**

### 5. Admin Dashboard Login
Visit `/admin/login` and sign in with the `ADMIN_EMAIL` and `ADMIN_PASSWORD` configured in `server/.env` (default demo credentials when running `dev:server:demo` are printed in the server console).

Inside `/admin`, administrators can:
- View live KPI counts (Total Properties, Active Listings, Sold, Rented, Total Enquiries, New Submissions)
- Add unlimited properties with multiple photo uploads, features, nearby facilities, featured & demo toggles
- Edit, delete, upload/remove photos, update prices, mark Sold / Rented / Available, toggle Featured
- Review Owner Property Submissions — call/WhatsApp owner, Approve (auto-publishes live), Reject, or Delete
- Manage Contact & Property Enquiries — status workflow (New → Contacted → Closed), Call/WhatsApp
- Update Office Address, Google Maps query/URL, Phone Numbers, Email, Editable Business Hours, and Admin Password

---

## External Service Setup

### MongoDB Atlas
1. Create a free account at https://www.mongodb.com/atlas.
2. Create an M0 (Free) cluster and choose a nearby region (e.g., Mumbai `ap-south-1`).
3. Under **Database Access**, create a database user with Read/Write permissions.
4. Under **Network Access**, allow your backend host IP (or `0.0.0.0/0` for dynamic cloud IPs like Render).
5. Copy the connection string (`mongodb+srv://...`) into `MONGODB_URI` in your backend environment variables, adding `/uttarakhand_properties` before `?retryWrites=true`.

### Cloudinary (Permanent Cloud Image Uploads)
1. Create a free account at https://cloudinary.com.
2. From the Dashboard, copy:
   - `Cloud Name` → `CLOUDINARY_CLOUD_NAME`
   - `API Key` → `CLOUDINARY_API_KEY`
   - `API Secret` → `CLOUDINARY_API_SECRET`
3. When configured, all admin property uploads and owner submission photos are automatically optimized and stored permanently in Cloudinary under `uttarakhand-properties/`.

> Note: When Cloudinary env vars are empty during local development, uploads fall back to `server/uploads/`. Always configure Cloudinary in production because ephemeral cloud hosts (like Render free tier) reset local disk on restart.

---

## Deployment Guide (GitHub + Vercel + Backend Host)

> **Important:** Deploying the React frontend on **Vercel** does **NOT** automatically deploy the Express/MongoDB backend. Deploy the backend separately and point `VITE_API_URL` to it.

### Step 1: Push Project to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Uttarakhand Properties full-stack website"
git branch -M main
git remote add origin https://github.com/<your-username>/uttarakhand-properties.git
git push -u origin main
```

### Step 2: Deploy the Express Backend (Render Example)
1. Sign in to https://render.com and click **New → Blueprint** (or **Web Service**).
2. Connect your GitHub repository.
3. Configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install --omit=dev`
   - **Start Command:** `npm start`
   - **Health Check Path:** `/api/health`
4. Set all required Environment Variables:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your MongoDB Atlas URI>`
   - `JWT_SECRET=<strong 32+ char random string>`
   - `CLIENT_URL=https://<your-vercel-domain>.vercel.app`
   - `SERVER_PUBLIC_URL=https://<your-api-domain>.onrender.com`
   - `SITE_PUBLIC_URL=https://<your-vercel-domain>.vercel.app`
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
   - `ADMIN_NAME=Pushkar Singh Karasi`
   - `ADMIN_EMAIL=<your admin email>`
   - `ADMIN_PASSWORD=<your strong admin password>`
5. Once deployed, run `npm run seed` once from the Render Shell (or locally with `MONGODB_URI` pointing to Atlas) to create the admin account and initial settings.
6. Verify `https://<your-api-domain>.onrender.com/api/health` returns `{ "status": "healthy" }`.

### Step 3: Deploy the React Frontend on Vercel
1. Sign in to https://vercel.com and click **Add New → Project**.
2. Import your GitHub repository.
3. Configure:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `client`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add Environment Variables:
   - `VITE_API_URL=https://<your-api-domain>.onrender.com/api`
   - `VITE_SITE_URL=https://<your-vercel-domain>.vercel.app`
5. Deploy! `client/vercel.json` handles SPA route rewrites (`/delhi`, `/dehradun`, `/gujarat`, `/properties/:slug`, `/admin/*`) and asset caching automatically.
6. Update `CLIENT_URL` on your backend host to match your live Vercel URL (and custom domain if added) so CORS & secure cookies work seamlessly.

---

## Key REST API Endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Public | Health check & storage provider |
| `GET` | `/api/properties` | Public | List, search, filter, sort, paginate properties |
| `GET` | `/api/properties/:slug` | Public | Property details + similar properties |
| `POST` | `/api/properties` | Admin | Create property with multiple image uploads |
| `PUT` | `/api/properties/:id` | Admin | Update property, add/remove photos |
| `PATCH` | `/api/properties/:id` | Admin | Quick status/featured/price update |
| `DELETE` | `/api/properties/:id` | Admin | Delete property & associated images |
| `POST` | `/api/submissions` | Public | Submit owner property for approval |
| `GET` | `/api/submissions` | Admin | List owner submissions |
| `POST` | `/api/submissions/:id/approve` | Admin | Approve & publish as live Property |
| `POST` | `/api/submissions/:id/reject` | Admin | Reject submission with note |
| `DELETE` | `/api/submissions/:id` | Admin | Delete submission |
| `POST` | `/api/enquiries` | Public | Save contact / property enquiry |
| `GET` | `/api/enquiries` | Admin | List enquiries |
| `PATCH` | `/api/enquiries/:id` | Admin | Update enquiry status / note |
| `DELETE` | `/api/enquiries/:id` | Admin | Delete enquiry |
| `GET` | `/api/settings` | Public | Office address, phones, map & business hours |
| `PUT` | `/api/settings` | Admin | Update office settings & business hours |
| `GET` | `/api/stats/public` | Public | Homepage counters |
| `GET` | `/api/stats/admin` | Admin | Dashboard KPIs & recent activity |
| `GET` | `/api/seo/sitemap.xml` | Public | Dynamic XML sitemap including live listings |
| `POST` | `/api/auth/login` | Public | Admin login (rate-limited, bcrypt + JWT) |
| `POST` | `/api/auth/logout` | Public | Clear session cookie |
| `GET` | `/api/auth/me` | Admin | Verify current admin session |
| `PATCH` | `/api/auth/password` | Admin | Change admin password |

---

## Security Notes
- Never commit `.env` files, database credentials, Cloudinary secrets, or admin passwords to Git.
- Admin login uses `bcryptjs` (12 salt rounds), JWT tokens (`httpOnly`, `SameSite`, `Secure` in production), and strict rate limiting.
- All file uploads validate MIME types (`image/jpeg`, `image/png`, `image/webp`), extensions, size limits (6 MB), and file count (max 12).
- Change the default admin password immediately after first login via **Admin Dashboard → Site Settings**.
- Before going live with real inventory, delete or replace all listings marked with the **Demo** badge.

---

© 2026 **UTTARAKHAND PROPERTIES**. All Rights Reserved.
