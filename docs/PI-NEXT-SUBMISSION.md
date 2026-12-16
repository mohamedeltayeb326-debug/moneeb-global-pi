# Pi Next hackathon — submission kit (MONEEB GLOBAL – Sudan Agro)

> Sources: the official Pi Next page (minepi.com/pi-next) and public announcements. **Re-check every rule in the Developer Web Console before submitting.**

## 0. Key rules (as published)
- Deadline: **Jan 5, 2027, 11:59 PM PST** (= Jan 6, 07:59 UTC).
- Standard Pi app route (Developer Web Console) — this project. (SoloHost is the alternative route.)
- **Every team member registers** in the Console (Hackathon tab); **one member submits**.
- Submission includes a **demo video ≤ 3 minutes**: what it does, who it is for, how Pi is integrated; and the list of team members.
- An optional midpoint submission exists; details are emailed to registrants — check your inbox.
- Prize eligibility in 2025 required Pi KYC for team members — confirm the Pi Next rule and complete KYC early.
- Mainnet listing requirements (community summary, verify officially): professional UI, developer KYC, distinct branding, domain not starting with "pi", Pi-only login and transactions, minimal data collection, no unnecessary redirects. This app: Pi sign-in, **Pi-only payments**, no other login, quotes via WhatsApp are contact only.

## 1. Fill in before submitting
- Team members + Pi usernames: `__________`
- Live URL: `https://moneeb-global-pi.vercel.app` (confirm)
- GitHub repo: `__________`   Demo video link: `__________`

## 2. Name / tagline
**MONEEB GLOBAL – Sudan Agro** — *Order Sudanese crops, pay with Pi, track every shipment.*

## 3. Short description (≈ 280 characters)
MONEEB GLOBAL – Sudan Agro lets buyers worldwide order authentic Sudanese sesame, gum arabic, peanuts, hibiscus and more, pay with Pi, and track the shipment from the farm to Port Sudan with a tracking code. Equipment, fertilizers and land are available by quote. 5 languages.

## 4. Full description
**Problem.** Overseas buyers of Sudanese crops struggle to find trustworthy suppliers, pay safely and see where their goods are. Small exporters have few ways to onboard international buyers and get a payment commitment before shipping.

**What the app does.**
- Browse crops, equipment, fertilizers and agricultural land services in English, Arabic (RTL), Turkish, Chinese and French.
- Sign in with Pi, place a crop order and **pay in Pi** inside Pi Browser. The total is computed on the server from the product price in Pi.
- Receive a **tracking code** immediately after payment and follow six shipment stages from the farm to Port Sudan.

**Who it is for.** Importers, traders and cooperatives dealing in Sudanese agricultural products, and Pioneers looking for real-world use of Pi.

**How Pi is integrated.**
1. Pi SDK sign-in (`username`, `payments`).
2. `Pi.createPayment` for the order total; server-side approval and completion through the Pi Platform API.
3. The server verifies the user (`/me`), the order and the amount before approving, and the same payment can never be linked to two orders or complete twice.
4. Orders and payments are stored in a locked-down database (RLS, no public policies); the public tracking page exposes no personal data.
5. No passphrase is ever requested. Privacy policy at `/privacy`.

**Stage.** Early-stage product by a Sudan-based team. No traction numbers are claimed. Prices shown in the demo are testnet placeholders.

## 5. Judging criteria → what to show
| Criterion | Show / say |
|---|---|
| Mainnet Listing Guidelines | English name, logo, description, screenshots, privacy policy, Pi sign-in + Pi-only payments, no passphrase requests |
| Pi utility & ecosystem fit | Real cross-border trade settled in Pi, with a tracking code as proof of fulfilment |
| Technical quality & innovation | Server-computed totals, user/amount/order verification, idempotent completion, unique tracking codes, incomplete-payment recovery, RLS-locked database |
| User experience | Mobile-first, 5 languages, one clear flow: order → pay → tracking code |
| Long-term value | Repeat orders, shipment history, path to staged payments and more products |
| Uniqueness | Agri-export marketplace for Sudan combining Pi payments with shipment tracking |

## 6. Demo video script (target 2:30, max 3:00)
| Time | Screen | Narration |
|---|---|---|
| 0:00–0:15 | Home | "MONEEB GLOBAL connects buyers worldwide with authentic Sudanese crops — ordered and paid with Pi." |
| 0:15–0:30 | Switch to Arabic and back | "Five languages, including right-to-left Arabic." |
| 0:30–0:50 | Pi Browser: tap Sign in with Pi | "Buyers sign in with their Pi account. We never ask for a passphrase." |
| 0:50–1:20 | Order page: choose white sesame, enter 2.5 tons | "The total is calculated on our server from the product's Pi price, not in the browser." |
| 1:20–1:50 | Approve payment in Pi Browser | "The payment is approved and completed through the Pi Platform API after we verify the user, the order and the amount." |
| 1:50–2:15 | Tracking code screen → track page | "The buyer gets a tracking code instantly and follows the shipment from the farm to Port Sudan." |
| 2:15–2:30 | Supabase `orders` row (paid), then `/privacy` | "Every order is recorded securely. Built for the Pi ecosystem with a published privacy policy." |

Tip: run `supabase/demo_shipment.sql` so `/track/SD-48291` shows a demo order. Record in sandbox (Test-Pi).

## 7. Pre-submission checklist
- [ ] Every team member registered (Hackathon tab); Pi KYC status checked.
- [ ] App registered in the Console: English name, logo, description, preview images, URL, privacy URL (`/privacy`).
- [ ] `public/validation-key.txt` matches the key the Console issues; `/validation-key.txt` opens on the live site.
- [ ] Vercel env vars set (`PI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_PI_SANDBOX`, `NEXT_PUBLIC_SITE_URL`) and redeployed.
- [ ] `supabase/schema.sql` executed; a test order in Pi Browser ends as `paid` with a tracking code, and `pi_payments` shows `completed`.
- [ ] Real prices set in `src/app/products.ts` (or clearly labelled as testnet demo prices).
- [ ] Legacy `api/` folder removed from the repo.
- [ ] Demo video ≤ 3 min recorded and linked; submission sent before the deadline.
