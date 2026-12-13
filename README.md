# MONEEB GLOBAL – Sudan Agro

Order authentic Sudanese agricultural products — sesame, gum arabic, peanuts, hibiscus, baobab — plus farm equipment, fertilizers and land services. Sign in with **Pi**, reserve an order with a **Pi deposit**, and **track the shipment** from the farm to Port Sudan.

Built for the **Pi Next hackathon** and the Pi Network ecosystem.
> Independent project. Not an official Pi Core Team product.

## Features

- **Pi sign-in** (`username` + `payments` scopes) with the Pi SDK.
- **Pi reservation deposit**: server-side approval and completion through the Pi Platform API. The server validates the user, the amount and the payment metadata before approving.
- **WhatsApp ordering**: every order can also be sent as a ready-made WhatsApp message (including the Pi payment ID and TXID after a deposit).
- **Shipment tracking** by code (`/track/SD-48291`): six stages from farm purchase to international shipping, plus staged payment status.
- **Payment records** in Supabase (`pi_payments`) for reconciliation.
- **5 languages** with RTL support: English, Arabic, Turkish, Chinese, French.
- Catalog pages for equipment, fertilizers and agricultural land, a printable invoice page, and a privacy policy.

## How the Pi payment flow works

```
Browser (Pi Browser)                Next.js server                    Pi Platform API
────────────────────                ──────────────                    ───────────────
Pi.authenticate()  ───────────────────────────────────────────────►  user + accessToken
Pi.createPayment()
  onReadyForServerApproval ──► POST /api/pi/approve
                                 GET  /me (verify user)  ─────────►
                                 GET  /payments/:id  ─────────────►  check uid, amount, metadata
                                 POST /payments/:id/approve ──────►
                                 upsert pi_payments (approved)
  user signs in wallet
  onReadyForServerCompletion ► POST /api/pi/complete
                                 POST /payments/:id/complete ─────►
                                 upsert pi_payments (completed + txid)
WhatsApp confirmation with payment ID + TXID
```

Incomplete payments found at sign-in are completed or cancelled automatically (`/api/pi/complete`, `/api/pi/cancel`).

## Tech stack

Next.js 15 (App Router) · React 19 · TypeScript · Pi SDK 2.0 · Supabase (Postgres) · Vercel

## Getting started

```bash
npm install
cp .env.example .env.local   # then fill in the values below
npm run dev                  # http://localhost:3000
```

### Environment variables

| Variable | Where | Description |
|---|---|---|
| `PI_API_KEY` | server only | App API key from the Pi Developer Console |
| `NEXT_PUBLIC_PI_SANDBOX` | public | `true` for Testnet/sandbox, `false` for Mainnet |
| `NEXT_PUBLIC_PI_DEPOSIT` | public | Reservation deposit in Pi (default `1`) |
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (shipment tracking reads) |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Used by the API routes to write `pi_payments`. Never expose it or commit it. |

### Database

1. Open Supabase → **SQL Editor** and run [`supabase/pi_payments.sql`](supabase/pi_payments.sql). It creates the `pi_payments` table with Row Level Security enabled and no public policies, so only the server (service role) can read or write it.
2. The tracking page also expects two tables that already exist in the project:
   - `shipments(code, crop_name, current_stage)`
   - `escrow_payments(id, shipment_code, stage, percent, status)`

   Keep Row Level Security enabled on them and expose only what the public tracking page needs.

### Testing Pi sign-in and payments

Pi authentication and payments only work inside **Pi Browser** (or the Pi sandbox). Deploy to Vercel (or use a tunnel), register the app URL in the Pi Developer Console, keep `NEXT_PUBLIC_PI_SANDBOX=true`, and open the app from Pi Browser. Outside Pi Browser, ordering through WhatsApp still works.

## Project structure

```
src/app/
  page.tsx, layout.tsx          home + shell (header, footer)
  PiProvider.tsx                Pi SDK loading, sign-in, createPayment
  LangProvider.tsx              language + RTL handling
  translations.ts, catalog.ts   all UI text (5 languages)
  order/                        order form + WhatsApp + Pi deposit
  track/ , track/[id]/          shipment tracking
  equipment/ fertilizers/ lands/  catalog pages
  invoice/                      printable invoice (internal tool)
  privacy/                      privacy policy
  api/pi/approve|complete|cancel  Pi server-side payment routes (+ _db.ts, _lib.ts)
supabase/pi_payments.sql        payments table
```

## Security notes

- `PI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are server-only secrets.
- The app never asks for or sees a Pi passphrase.
- The approve route rejects payments whose user, amount or metadata don't match what the server expects.
- Consider adding rate limiting to `/api/pi/*` before going to Mainnet.

## Privacy

See [`/privacy`](src/app/privacy.ts). Order details are sent only through WhatsApp when the user chooses to; deposit records (payment ID, TXID, amount, product, Pi user ID and username) are stored in Supabase.

---

## ملخص بالعربية

موقع لتصدير المحاصيل السودانية (سمسم، صمغ عربي، فول سوداني، كركديه، باوباب) والمعدات والأسمدة والأراضي. يتيح تسجيل الدخول عبر **Pi**، وحجز الطلب بـ**عربون Pi**، وإرسال الطلب عبر واتساب، و**تتبّع الشحنة** من المزرعة إلى بورتسودان. يدعم خمس لغات (الإنجليزية، العربية، التركية، الصينية، الفرنسية). لتشغيله: ثبّت الحزم بـ `npm install`، واملأ متغيرات البيئة في `.env.local`، وشغّل ملف `supabase/pi_payments.sql` في Supabase، ثم `npm run dev`. الدفع وتسجيل الدخول عبر Pi يعملان داخل **Pi Browser** فقط.
