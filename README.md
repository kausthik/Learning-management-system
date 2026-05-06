# LearnHub LMS — Next.js Frontend

A production-grade Learning Management System frontend built with **Next.js 15**, **TypeScript**, and **Tailwind CSS**. Clean layered architecture designed for long-term maintainability.

---

## 🗂️ Project Structure

```
src/
├── app/                          # Next.js App Router (pages only, no logic)
│   ├── auth/
│   │   ├── login/page.tsx        # Login UI
│   │   └── register/page.tsx     # Register UI
│   ├── dashboard/page.tsx        # Dashboard with stats
│   ├── users/page.tsx            # User Management
│   ├── courses/page.tsx          # Course Management
│   ├── payments/page.tsx         # Payment Management
│   ├── coupons/page.tsx          # Coupon Management
│   ├── globals.css
│   └── layout.tsx
│
├── components/                   # All UI — grouped by domain
│   ├── ui/                       # Generic, reusable primitives
│   │   └── index.tsx             # Button, Input, Select, Badge, Card,
│   │                             # Modal, Pagination, Spinner, StatCard,
│   │                             # ConfirmDialog, EmptyState
│   ├── layout/                   # App shell
│   │   └── index.tsx             # Sidebar, Topbar, AppShell
│   ├── users/                    # User-domain components
│   │   └── index.tsx             # UserTable, UserFilters, UserFormModal
│   ├── courses/                  # Course-domain components
│   │   └── index.tsx             # CourseCard, CourseGrid, CourseFilters, CourseFormModal
│   ├── payments/                 # Payment-domain components
│   │   └── index.tsx             # PaymentTable, PaymentFilters
│   └── coupons/                  # Coupon-domain components
│       └── index.tsx             # CouponTable, CouponFormModal
│
├── hooks/                        # Custom React hooks (data + actions)
│   └── index.ts                  # useAuth, useUsers, useCourses,
│                                 # usePayments, useCoupons
│
├── lib/
│   ├── api/
│   │   ├── client.ts             # Axios instance + interceptors (token refresh)
│   │   └── services.ts           # authService, userService, courseService,
│   │                             # paymentService, couponService
│   ├── utils/
│   │   └── index.ts              # cn(), formatDate(), formatCurrency(), etc.
│   └── validations/
│       └── index.ts              # Zod schemas for all forms
│
├── store/
│   └── authStore.ts              # Zustand store for auth state
│
├── types/
│   └── index.ts                  # All TypeScript interfaces
│
└── constants/
    └── index.ts                  # API routes, nav items, enums
```

---

## 🏛️ Layered Architecture

```
┌──────────────────────────────┐
│           Pages              │  ← app/ — Only orchestrates, no business logic
├──────────────────────────────┤
│         Components           │  ← Presentational + domain UI
│   (ui / layout / features)   │
├──────────────────────────────┤
│          Hooks               │  ← State management + side effects
│  (useUsers, useCourses...)   │
├──────────────────────────────┤
│        API Services          │  ← Pure HTTP calls (no UI)
│  (userService, authService)  │
├──────────────────────────────┤
│      Axios Client            │  ← Token injection, auto-refresh
├──────────────────────────────┤
│   Types / Validations /      │  ← Shared contracts
│   Constants / Utils          │
└──────────────────────────────┘
```

### Key Principles

| Layer | Responsibility | What it MUST NOT do |
|-------|---------------|---------------------|
| **Pages** | Compose components, pass props | Business logic, direct API calls |
| **Components** | Render UI, emit events | Fetch data directly (except via hooks) |
| **Hooks** | Fetch, transform, expose state | Render JSX |
| **Services** | HTTP calls, return typed data | React imports |
| **Store** | Persist auth state | Business logic |
| **Types** | Define shapes | Implementation |

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set environment variable
```bash
# .env.local
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### 3. Run dev server
```bash
npm run dev
```

---

## 🧩 Features

### 👤 Users Management
- List all users with search + role filter
- Edit user name/email/role
- Toggle user active/inactive status
- Delete users (with confirmation)
- Pagination

### 📚 Course Management
- Grid view of courses with thumbnails
- Create/edit courses with full metadata (title, price, level, category)
- Publish courses from draft
- Delete courses (with confirmation)
- Filter by level, status, search

### 💳 Payment Management
- View all transactions in a table
- Filter by status (pending/completed/failed/refunded)
- Initiate refunds (with confirmation)
- Revenue stats summary cards

### 🏷️ Coupon Management
- Create/edit discount coupons (% or fixed)
- Auto-generate coupon codes
- One-click copy coupon code
- Toggle active/inactive status
- View usage counts vs limits

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| **Next.js 15** | Framework (App Router) |
| **TypeScript** | Type safety |
| **Tailwind CSS** | Styling |
| **Zustand** | Auth state management |
| **Axios** | HTTP client with interceptors |
| **React Hook Form** | Form management |
| **Zod** | Schema validation |
| **react-hot-toast** | Toast notifications |
| **lucide-react** | Icons |

---

## 🔐 Auth Flow

1. User logs in → tokens stored in localStorage + Zustand store
2. Every Axios request → attaches `Authorization: Bearer <token>` header
3. On 401 response → auto-refresh using refresh token
4. On refresh failure → clears storage + redirects to `/auth/login`

---

## 📡 Backend API Contract

Expected base URL: `http://localhost:5000/api`

All endpoints return:
```json
{
  "success": true,
  "message": "...",
  "data": { ... }
}
```

Paginated endpoints return:
```json
{
  "success": true,
  "data": {
    "data": [...],
    "total": 100,
    "page": 1,
    "limit": 10,
    "totalPages": 10
  }
}
```
