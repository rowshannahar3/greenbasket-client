# 🛒 GreenBasket — Client

A smart, AI-assisted grocery marketplace where shoppers order from local stores, managers run their inventory and admins oversee the platform.

**Live site:** https://greenbasket-ashy.vercel.app

## Purpose
GreenBasket makes everyday grocery shopping quicker: compare prices and stock, pay online or on delivery, and get meal and shopping-list help from an AI assistant.

## Key Features
- Animated home page with hero slider, featured products, offers and category tabs
- Shop with search, category filter, price sorting and pagination
- Product details, cart and checkout with delivery address
- SSLCommerz (sandbox) and cash-on-delivery payments
- Email/password and Google sign-in, plus password reset
- Role-based dashboards for Admin, Store Manager and Customer
- Product and profile image uploads through Cloudinary
- **Tori**, a Gemini-powered grocery assistant
- Responsive layout with loading, error and 404 pages

## NPM Packages
| Package | Use |
|---|---|
| `next` | React framework and API proxy |
| `react`, `react-dom` | User interface |
| `motion` | Animations (Framer Motion) |
| `react-hot-toast` | Notifications |
| `tailwindcss`, `@tailwindcss/postcss` | Styling |

## Run Locally
```bash
npm install
cp .env.example .env.local
npm run dev
```
Start the [server](#) first.

| Variable | Description |
|---|---|
| `API_URL` | Server address, e.g. `http://localhost:5000` |
| `NEXT_PUBLIC_GOOGLE_CLIENT_ID` | Google OAuth client ID |

## Deployment
Hosted on Vercel. Add both variables in the project settings.
