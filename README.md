# 🔧 FixMate — Repair Booking Platform

**FixMate** connects people who need something fixed with skilled local technicians. Customers find a repair service, book it in a few clicks, and follow the job until it's done. Technicians list their services and manage incoming jobs. Admins keep the whole platform in check.

🌐 **Live site:** https://fixmate-client-rose.vercel.app
🖥️ **Server API:** https://fixmate-server-itmum.vercel.app
📦 **Server repo:** https://github.com/Itmum/fixmate-server

---

## 🎯 Objective

Booking a repair is usually done by phone calls and guesswork: you don't know the price, who is coming, or what happened to your request. FixMate puts the whole process online:

- **Clear prices.** Every service shows its base price, category and service mode (Home Visit / Shop Drop-off) up front.
- **Trusted listings.** A technician's service goes live only after an admin approves it.
- **Track the job.** Each booking moves through a clear status flow, visible to both customer and technician:

  `requested → accepted → in-progress → completed` (or `rejected` / `cancelled`)

---

## 🔑 Demo Accounts

All demo accounts use the password **`Test1234`**.

| Role | Email |
|---|---|
| 🛡️ Admin | `admin@fixmate.test` |
| 🔧 Technician | `rakib@fixmate.test` |
| 🔧 Technician | `sabbir@fixmate.test` |
| 👤 Customer | `customer@fixmate.test` |

You can also create your own account with email/password or **Sign in with Google** (new Google accounts become customers).

---

## ✨ Features

### 🌍 Public
- Home page with hero, categories, featured services, "How it works" and "Why choose us" sections
- **All Services** page with **search** by title, **category filter** and **sort** by newest / price (low → high, high → low). Filters live in the URL, so a filtered list can be shared or bookmarked.
- Service details page with full info and a **Request Repair** button
- About page

### 👤 Customer
- Book a repair: device problem, address, phone and preferred date
- **My Bookings** with status and payment badges
- Cancel a booking while it is still `requested`

### 🔧 Technician
- **Add / Edit / Delete** services, with image upload
- **My Services** with each service's approval status
- **Booking Requests**: accept or reject new jobs, then move them to `in-progress` and `completed`
- Filter requests by status

### 🛡️ Admin
- Overview with platform stats
- **Manage Services**: approve or reject technician listings (pending ones shown first)
- **Manage Users**: change any user's role
- **All Bookings** across the platform, filterable by status

### 🧩 Everywhere
- **Authentication** with email/password and Google OAuth (Better Auth)
- **Role-based routes**: `proxy.ts` sends logged-out users to sign-in (and back afterwards) and keeps each role inside its own dashboard
- **Profile page**: update name, photo, phone, area and bio
- **Image upload** through ImgBB (the API key stays on the server)
- **Responsive design**: tables turn into cards on phones and tablets
- Custom **404 page** and **loading spinners**
- Toast notifications and confirmation dialogs for destructive actions

---

## 🛠️ Tech Stack

| Area | Tools |
|---|---|
| Framework | [Next.js 16](https://nextjs.org) (App Router) + React 19 + TypeScript |
| Styling | Tailwind CSS 4, [shadcn/ui](https://ui.shadcn.com), lucide-react icons |
| Auth | [Better Auth](https://better-auth.com) (email/password + Google), MongoDB adapter |
| Database | MongoDB Atlas |
| Backend | Express 5 REST API ([fixmate-server](https://github.com/Itmum/fixmate-server)) |
| Images | ImgBB API |
| Notifications | Sonner (toasts) |
| Hosting | Vercel (client + server) |

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (public)/          # Home, About, Services, Service details, Sign in / Sign up
│   ├── dashboard/
│   │   ├── customer/      # Overview, My Bookings
│   │   ├── technician/    # Overview, My Services, Add/Edit Service, Booking Requests
│   │   ├── admin/         # Overview, Manage Services, Manage Users, All Bookings
│   │   └── profile/       # Shared profile page for every role
│   ├── api/
│   │   ├── auth/          # Better Auth route handler
│   │   └── upload/        # Uploads images to ImgBB
│   └── not-found.tsx      # 404 page
├── components/            # Navbar, cards, forms, filters, dashboard parts, shadcn/ui
├── lib/                   # Auth setup, session helpers, constants, types
└── proxy.ts               # Protects /dashboard routes by login and role
```

---

## 🔐 Environment Variables

The app needs these in `.env.local` (see [`.env.example`](.env.example)). Values are never committed.

| Key | Used for |
|---|---|
| `MONGODB_URI`, `DB_NAME` | Database used by Better Auth |
| `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` | Better Auth sessions |
| `API_URL`, `NEXT_PUBLIC_API_URL` | Address of the Express server |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in |
| `IMGBB_API_KEY` | Image uploads |
