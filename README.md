# GreenBasket client
Purpose: smart grocery marketplace storefront. Live URL: add after deployment.
Features: animated home, shop with search/filter/sort/pagination, register/login, cart count, AI assistant.
Packages: next, react, motion, react-hot-toast, tailwindcss.

## Run
Start the server first, then `cp .env.example .env.local && npm install && npm run dev`.

## Deploy (Vercel)
Import the repo, set `API_URL` to the Render URL (no trailing slash), deploy. /api is proxied, so there is no CORS setup and the login cookie is first-party.

## Still to build
Product details, cart, checkout, SSLCommerz/Stripe, three dashboards with charts, profile, Google login, forgot password, image upload, category/store admin, loading/404/error pages, mobile menu.
