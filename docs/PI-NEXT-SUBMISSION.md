# Pi Next hackathon — submission kit (MONEEB GLOBAL – Sudan Agro)

> Deadline: **January 5, 2027, 11:59 PM PT** (Jan 6, 07:59 UTC). Verify every rule on the official Pi Next page inside the Developer Web Console; this kit is based on public announcements.

## 1. Fill in before submitting
- Team members + each member's Pi username: `__________`
- Live URL: `https://moneeb-global-pi.vercel.app` (confirm)
- GitHub repo (if requested): `__________`
- Demo video link: `__________`

## 2. App name / tagline
**MONEEB GLOBAL – Sudan Agro**
*Order, pay and track Sudanese agricultural exports with Pi.*

## 3. Short description (≈ 280 characters)
MONEEB GLOBAL – Sudan Agro lets buyers worldwide order authentic Sudanese sesame, gum arabic, peanuts, hibiscus, equipment and fertilizers. Sign in with Pi, reserve an order with a Pi deposit, and track the shipment from the farm to Port Sudan. Available in 5 languages.

## 4. Full description
**The problem.** International buyers of Sudanese crops struggle to find trustworthy suppliers, agree on terms, pay safely and see where their goods are. Small exporters, in turn, have few ways to onboard overseas buyers and get a payment commitment before shipping.

**What the app does.**
- Browse crops, farm equipment, fertilizers and agricultural land services.
- Send a structured order through WhatsApp, or reserve it with a refundable-by-agreement Pi deposit paid inside Pi Browser.
- Track each shipment with a code: farm purchase → quality inspection → packing → inland transport → Port Sudan → international shipping, plus staged-payment status.
- Use the interface in English, Arabic (RTL), Turkish, Chinese and French.

**Who it is for.** Importers, traders and farmers' cooperatives dealing in Sudanese agricultural products, and Pioneers who want a real-world use for Pi.

**How Pi is integrated.**
1. **Pi sign-in** with the Pi SDK (`username`, `payments` scopes).
2. **Pi payments** (`Pi.createPayment`) for the reservation deposit. The server verifies the user (`/me`), the amount and the payment metadata with the Pi Platform API, then approves and completes the payment.
3. Every deposit is recorded server-side (payment ID, TXID, amount, product, Pi user) in a locked-down database table.
4. The buyer gets a ready-made WhatsApp confirmation including the payment ID and TXID.
5. The app never asks for a passphrase. A privacy policy is published at `/privacy`.

**Stage.** Early-stage product by a Sudan-based team. No traction numbers are claimed.

## 5. How the six judging criteria are addressed
| Criterion | What to show / say |
|---|---|
| Mainnet Listing Guidelines | English name, logo, description, preview images, privacy policy, Pi sign-in + payments, no passphrase requests. Re-check each item in the console before submitting. |
| Pi utility & ecosystem fit | Real-world trade: Pi as the sign-in and deposit layer for cross-border agricultural orders. |
| Technical quality & innovation | Server-side payment validation, incomplete-payment recovery, RLS-locked payment table, 5-language RTL-ready UI. |
| User experience | Mobile-first, works without Pi (WhatsApp), clear order → deposit → tracking flow. |
| Long-term value | Repeat orders, shipment tracking history, a path to subscriptions/staged payments later. |
| Uniqueness | Agri-export marketplace for Sudan combining Pi payments with shipment tracking. |

## 6. Demo video script (≈ 90 seconds)
Required content: what it does, who it is for, the problem solved, and **how Pi is integrated** (show sign-in and payment on screen).

| Time | Screen | Narration |
|---|---|---|
| 0:00–0:10 | Home page | "MONEEB GLOBAL – Sudan Agro connects buyers worldwide with authentic Sudanese crops, equipment and fertilizers." |
| 0:10–0:20 | Switch language to Arabic, then back | "The app speaks five languages, including right-to-left Arabic." |
| 0:20–0:35 | Pi Browser: tap **Sign in with Pi** | "Buyers sign in with their Pi account. We never ask for a passphrase." |
| 0:35–0:55 | Order page: fill the form | "They choose a product and send the request, or reserve it with a Pi deposit." |
| 0:55–1:10 | Pay the deposit, show confirmation + WhatsApp message | "The deposit is approved and completed on our server through the Pi Platform API. A WhatsApp confirmation with the payment ID and transaction ID is ready to send." |
| 1:10–1:25 | `/track/SD-48291` | "Then they follow the shipment from the farm to Port Sudan." |
| 1:25–1:30 | Privacy page, closing slide | "Built for the Pi ecosystem, with a published privacy policy. Thank you." |

Tip: run `supabase/demo_shipment.sql` first so the tracking page has data.

## 7. Pre-submission checklist
- [ ] Every team member registered in the Developer Web Console (Hackathon tab); only one member submits.
- [ ] App registered in the console: English name, logo, description, preview images, app URL, privacy policy URL (`/privacy`).
- [ ] Vercel env vars set (`PI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_PI_SANDBOX`, `NEXT_PUBLIC_PI_DEPOSIT`, Supabase URL + anon key) and redeployed.
- [ ] `supabase/pi_payments.sql` executed; a test deposit appears in `pi_payments` with status `completed`.
- [ ] Full sign-in → deposit → WhatsApp flow tested inside Pi Browser (sandbox).
- [ ] Decide Testnet vs Mainnet (`NEXT_PUBLIC_PI_SANDBOX`) as the console instructs.
- [ ] Demo video recorded and linked.
- [ ] Submitted before the deadline. (In 2025, prize eligibility required Pi KYC for team members — confirm the Pi Next rule.)
