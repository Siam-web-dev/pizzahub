# PizzaHub — Client Application

**PizzaHub** is a full-stack Pizza Ordering & Delivery Platform built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **HeroUI v3**, **Framer Motion**, and **Better Auth**.

## Features

- **Public Storefront**: Wood-fired hero banner, featured menu items, 6 pizza categories, "Why Choose PizzaHub", "How PizzaHub Works", and testimonials.
- **Browse Menu**: Public menu browsing with server-side search, category filter, kitchen location filter, and price sorting (`price_asc` / `price_desc`).
- **Authentication**: Email/password sign-up and sign-in, Google OAuth, role selection (`customer` or `vendor`), and JWT token issuance via Better Auth (`/api/auth/token`, `/api/auth/jwks`).
- **Menu Details & Ordering**: Private item details gallery (`/menu/[id]`) with scheduled delivery date, address, and special instructions.
- **Role-Based Dashboards**:
  - **Customer**: Order overview, order history with status timeline, cancel pending orders, profile settings.
  - **Vendor**: Kitchen overview, add menu item with ImgBB upload (Free plan capped at 3 active/pending items), manage/edit/toggle availability, accept/reject customer orders, Stripe Premium subscription upgrade.
  - **Admin**: Platform overview with category & order charts, user search/filter & block/unblock, menu approval/rejection/deletion, read-only transaction history.
- **Dark / Light Mode**: Theme toggle persisted in `localStorage`.

## Technology Stack & Packages

- `next` (`^16.5.1`), `react` (`19.3.1`), `react-dom` (`19.3.1`)
- `@heroui/react`, `@heroui/styles`, `tailwindcss`
- `better-auth`, `@better-auth/mongo-adapter`
- `framer-motion`, `lucide-react`, `react-icons`
- `react-hook-form`, `react-hot-toast`

## Installation & Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Configure these in `.env` (see `.env.example`):

- `BETTER_AUTH_SECRET`
- `BETTER_AUTH_URL`
- `NEXT_PUBLIC_BETTER_AUTH_URL`
- `NEXT_PUBLIC_API_URL`
- `MONGODB_URL`
- `DB_NAME`
- `GOOGLE_CLIENT_ID` (or `CLIENT_ID`)
- `GOOGLE_CLIENT_SECRET` (or `CLIENT_SECRET`)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`

## How Authentication & JWT Verification Work

1. Better Auth handles registration, login, Google OAuth, and session cookies at `/api/auth/[...all]`.
2. Public registration only permits `customer` or `vendor` roles (`admin` roles are assigned directly in the database).
3. The client requests a signed JWT from `/api/auth/token` and attaches `Authorization: Bearer <token>` when calling the Express API.
4. The Express backend verifies the token signature against Better Auth's `/api/auth/jwks` endpoint and loads the user's real role and `isBlocked` status from MongoDB.
