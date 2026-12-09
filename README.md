# NovaCart

NovaCart is a demo commerce storefront built with React, TypeScript, Vite, Express and SQLite. The catalog is seeded with fictional products and illustrative INR prices, not live exchange rates. Visitors can browse, search, filter, view product details, maintain a browser-specific cart and wishlist, and place a **demo** cash-on-delivery order. No payment or delivery is processed. Demo delivery is ₹99 for orders below ₹999 and free from ₹999.

The hero film is [stock footage by Ron Lach on Pexels](https://www.pexels.com/video/various-clothing-and-apparel-at-a-store-8306450/), used under the [Pexels license](https://www.pexels.com/license/). It is approximately 14 MB; the still image is shown when reduced motion or data saver is enabled, or if the video cannot load. Replace or compress it before deployment if bandwidth is a concern.

## Requirements and local development

Install Node.js 22.13 or newer (Node 24 LTS recommended), then run:

```sh
npm install
npm run dev
```

Open <http://localhost:5173>. Vite proxies `/api` to the server at port 4000. On Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is disabled. If a port is in use, stop the other application first.

For a single-process preview of the built frontend and API:

```sh
npm run build
npm start
```

Open <http://localhost:4000>. `npm run typecheck` checks both TypeScript projects. Rollup's WebAssembly build avoids native binary restrictions on some Windows installations.

## Admin dashboard

Copy `.env.example` to `.env`, replace the example `ADMIN_PASSWORD` with a unique password of at least 16 characters, and restart the server. Open <http://localhost:5173/admin> (or `/admin` on the built server). Admin access is disabled until a valid password is configured. Do not commit or share `.env`. The dashboard can list demo orders and change their status; signing out invalidates the current admin session. Changing the configured password invalidates existing admin sessions. `npm test` runs an isolated integration test for checkout and admin access.

For Docker Compose, set `ADMIN_PASSWORD` in your environment or in a local `.env` file; Compose passes it to the container. Set `COOKIE_SECURE=true` behind HTTPS. The bundled Compose file is configured for local HTTP only and must be adjusted before hosting.

## Project structure

```text
src/
  App.tsx        Storefront pages and navigation
  api.ts         API client
  types.ts       Shared frontend types
  pages/         Checkout page
  assets/        Product and original image assets
server/
  index.ts       API routes, validation and static hosting
  database.ts    SQLite initialization
  data.ts        Demo catalog
data/            Runtime SQLite database (generated, ignored by Git)
legacy/          Archived original static pages and scripts
Dockerfile       Container build
compose.yaml     Local container configuration and persistent volume
```

## Container preview

With Docker installed, run `docker compose up --build` and open <http://localhost:4000>. A named volume persists the SQLite database. The provided Compose file disables secure cookies **only for local HTTP**. For a hosted demo, terminate HTTPS and set `COOKIE_SECURE=true`; use a persistent disk and back up the database and its SQLite WAL files together. Never rely on ephemeral container storage for data you need to keep.

Configuration: `PORT` defaults to `4000`, `DATABASE_PATH` defaults to `./data/store.sqlite`, and `COOKIE_SECURE` may be `true` or `false` (defaults to true in production). The API and frontend are served from the same origin in the built application.

## API

Endpoints under `/api/v1`: `GET /health`, `GET /categories`, `GET /products`, `GET /products/:id`, `GET /cart`, `POST /cart/items`, `PATCH /cart/items/:productId`, `DELETE /cart/items/:productId`, `GET /wishlist`, `PUT` and `DELETE /wishlist/:productId`, `POST /orders` and `GET /orders`. Product listing supports `category`, `search` and `sort`. Order creation validates contact and address fields and calculates prices on the server. Existing orders created before the INR change retain their original USD currency.

## Before using with real customers

This is a deployable **demo**, not a production commerce system. Orders are associated with a browser cookie, not a verified account; deleting or losing that cookie loses access to the order history. The admin dashboard lists orders, and the demo checkout reserves sample stock and restores it on an eligible cancellation. Orders created before inventory tracking do not modify stock when cancelled. There is no real payment, order fulfillment, tax calculation, email notification, account recovery or durable customer authentication. SQLite and the current single-process design are not suitable for horizontally scaled production. Product images, ratings, prices, promotions, inventory and policies are placeholders. There is no automated backup, monitoring, fraud protection, complete privacy/compliance implementation or production security audit.

Before accepting actual orders, choose a deployment provider and payment method, add verified authentication and authorization, a production database and backups, a real payment or COD fulfillment workflow, inventory and tax handling, order administration and notifications, secure configuration, observability, tests, and a security review. Do not enter real customer information into a public demo without a suitable privacy and security setup.
