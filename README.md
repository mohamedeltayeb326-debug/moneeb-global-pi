# MONEEB GLOBAL – Sudan Agro

Order authentic Sudanese agricultural products — sesame, gum arabic, peanuts, hibiscus, baobab and more — and **pay for the order with Pi**. Every paid order gets a **tracking code** to follow the shipment from the farm to Port Sudan.

Built for the **Pi Next hackathon**.
> Independent project. Not an official Pi Core Team product.

## How it works

1. The buyer signs in with Pi (Pi SDK, `username` + `payments` scopes).
2. The buyer fills in the order form. The **server** creates the order (`pending`) and computes the total in Pi from the product price — the browser never decides the amount.
3. The buyer approves the payment in Pi Browser.
4. The server verifies the user, the order and the amount with the Pi Platform API, approves and completes the payment, marks the order `paid` and generates a tracking code (`SD-XXXXXXXX`).
5. The buyer sees the tracking code and follows the shipment at `/track/<code>` (6 stages: farm purchase → quality inspection → packing → inland transport → Port Sudan → international shipping).

Equipment, fertilizers and land have no fixed price: the buyer requests a quote on WhatsApp (contact only; payments are always made in Pi).

```
Browser (Pi Browser)             Next.js server                         Pi Platform API / Supabase
────────────────────             ──────────────                         ──────────────────────────
Pi.authenticate()  ────────────────────────────────────────────────►    accessToken
POST /api/orders  ─────────────► verify token (/me), validate,          insert order (pending, total_pi)
                                 total_pi = price × quantity
Pi.createPayment({orderId})
 onReadyForServerApproval ─────► POST /api/pi/approve                   GET /payments/:id → check user,
                                                                         amount == order.total_pi, not closed
                                                                         POST /approve, link payment_id to order
 onReadyForServerCompletion ───► POST /api/pi/complete                  POST /complete → order = paid,
                                                                         tracking_code generated (unique, retried)
tracking code shown ◄──────────
```

Incomplete payments found at sign-in are completed or cancelled automatically (both routes are idempotent). Duplicate calls never create a second tracking code.

## Features

- Pi sign-in and **Pi-only payments** with server-side verification.
- Order lifecycle in Supabase: `orders` (pending / paid / cancelled) + `pi_payments` audit ledger.
- Public tracking page that never exposes personal data (only product, quantity, stage).
- 5 languages (English, Arabic with RTL, Turkish, Chinese, French).
- Catalog pages for equipment, fertilizers and agricultural land; FAQ; privacy policy; 404/error pages; SEO (metadata, canonical, sitemap, robots, JSON-LD); installable web app manifest.
- Printable invoice page (internal tool, priced in Pi).

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

### Environment variables (`.env.local` and Vercel)

| Variable | Where | Description |
|---|---|---|
| `PI_API_KEY` | server only | App API key from the Pi Developer Console |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Lets the API routes read/write `orders` and `pi_payments`. Never expose or commit it. |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_PI_SANDBOX` | public | `true` = Testnet / Test-Pi, `false` = Mainnet |
| `PI_VALIDATION_KEY` | build time (optional) | Validation key of the Pi app registered for this deployment. If set, `scripts/write-validation-key.mjs` writes it to `public/validation-key.txt` during the build (use as Build Command: `node scripts/write-validation-key.mjs && next build`). |
| `NEXT_PUBLIC_SITE_URL` | public | Production URL, e.g. `https://moneeb-global-pi.vercel.app` (used for canonical URLs, sitemap, robots) |

`NEXT_PUBLIC_*` values are read at build time: redeploy after changing them.

### Checking the configuration

Open `/api/health` on any deployment: it reports the network (`TESTNET (sandbox)` or `MAINNET`), whether the Pi API key is set and accepted by Pi, and whether the database is reachable. It never shows secrets. Testnet deployments also show a **TESTNET** badge in the header.

### Database

Run [`supabase/schema.sql`](supabase/schema.sql) once in Supabase → SQL Editor (safe to re-run). It creates `orders` and `pi_payments` with Row Level Security enabled and **no public policies**: only the server (service role) can read or write them.

- Move a shipment forward: Supabase → Table Editor → `orders` → set `stage` (0–5). The buyer sees it immediately on the tracking page.
- Optional demo order for screenshots/video: [`supabase/demo_shipment.sql`](supabase/demo_shipment.sql) (tracking code `SD-48291`).

### Prices

Product prices in Pi per ton live in `src/app/products.ts` (`PRICE_PI`). **The current numbers are demo/testnet placeholders** — set your real prices before going to Mainnet. The server computes every order total from this table only.

### Testing Pi sign-in and payments

Pi authentication and payments only work inside **Pi Browser**. Deploy (Vercel), register the app URL in the Pi Developer Console, keep `NEXT_PUBLIC_PI_SANDBOX=true`, open the app from Pi Browser, sign in, and place an order. Then check Supabase → `orders` (status `paid`, tracking code set) and `pi_payments` (status `completed`).

## Project structure

```
src/app/
  page.tsx, layout.tsx            home + shell
  PiProvider.tsx                  Pi SDK, sign-in, createPayment
  LangProvider.tsx                language + RTL
  translations.ts, catalog.ts     all UI text (5 languages)
  products.ts, productNames.ts    prices (Pi), product names
  order/                          order form → Pi payment → tracking code
  track/, track/[id]/             shipment tracking
  equipment/ fertilizers/ lands/  catalog pages (quote requests)
  invoice/                        printable invoice (internal)
  privacy/                        privacy policy
  api/orders                      create order (server-side total)
  api/pi/approve|complete|cancel  payment verification and completion
  api/track/[code]                public tracking data
supabase/schema.sql               database schema
```

## Security notes

- `PI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are server-only secrets. The app never asks for a Pi passphrase.
- The approve route rejects a payment unless the user owns the order, the order is `pending`, the amount equals the order total stored in the database and the payment is still open.
- `payment_id` and `tracking_code` are unique in the database.
- A user can have at most 10 pending orders per hour. Consider stronger rate limiting before Mainnet.

## Privacy

See `/privacy`. Orders (buyer details, total, payment and transaction IDs, shipment stage) are stored in Supabase and are never exposed by the tracking page.

---

## ملخص بالعربية

يتيح الموقع طلب المحاصيل السودانية **والدفع بعملة Pi فقط**. ينشئ الخادم الطلب ويحسب إجماليه بنفسه، ثم يتحقق من الدفعة ويوافق عليها ويكملها، ويصدر **رمز تتبع** للمشتري يتابع به شحنته من المزرعة حتى بورتسودان. المعدات والأسمدة والأراضي بلا سعر ثابت: يطلب المشتري عرض سعر عبر واتساب (تواصل فقط). لتشغيله: `npm install`، ثم املأ المتغيرات، وشغّل `supabase/schema.sql` في Supabase، وغيّر الأسعار التجريبية في `src/app/products.ts`. الدفع وتسجيل الدخول يعملان داخل **Pi Browser** فقط.
