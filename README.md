# MDR Free Split

> **Tagline:** Understand. Split. Pay in UPI.

MDR Free Split is a client-side UPI calculator and split planner, with a source-linked guide library. It scans or accepts a merchant UPI QR, divides the bill into installments, estimates MDR under stated assumptions, and opens each installment in the user's own UPI app. Estimates are not merchant invoices or eligibility decisions.

**Scope:** scan → calculate → redirect to a UPI app. The site does not collect funds, process payments, verify payments, store UPI PINs, or issue refunds. Payment happens directly between the payer and the merchant inside the UPI app.

---

## Key Capabilities

- **Merchant QR decoding**: camera scanning, QR image upload, or manual UPI ID entry. UPI URIs are parsed and validated before use.
- **Strict split math**: the sum of installments must equal the bill amount to 0 paise.
- **MDR scenarios**: compare a modeled standard P2M estimate and category-specific assumptions. Per-payment rounding and important limitations are explained; actual charges depend on the merchant and provider.
- **Local split plans**: plans are saved in `localStorage` for seven days; no account or backend is used.
- **UPI app redirect**: each installment generates a standard `upi://pay` link with the merchant VPA, name, amount, and note. On mobile this opens the user's chosen UPI app; on desktop a QR code is shown.
- **Plan summary**: users can copy the calculated plan. This is not a receipt or proof of payment.
- **No payment tracking**: plans do not have paid/failed/complete states. There are no transaction logs, payment records, or receipts.

## Editorial Content

The site includes ten source-linked guides, an About page, a Contact page, a Privacy Policy, Terms of Use, a Disclaimer and a dedicated 404 screen.

Canonical routes use clean URLs:

```text
/                         Home
/guides                   Guide library
/guides/<slug>            Individual guide
/about                    Project and editorial standards
/contact                  Contact details and correction guidance
/privacy                  Privacy Policy
/terms                    Terms of Use
/disclaimer               Disclaimer
/split                    Calculator (noindex)
/plan/<id>                Locally saved plan (noindex)
```

Legacy `#/split` and `#/plan/<id>` links redirect to their clean equivalents. `vercel.json` enables clean URLs and rewrites saved-plan links to the prerendered plan shell.

### Advertising

The AdSense loader runs on `/guides` and `/guides/<slug>`. Optional switches for the homepage, calculator and saved-plan pages are disabled by default in `src/lib/adsense.ts`; legal pages do not load the script. AdSense Auto ads and placements depend on the publisher account and approval status.

The AdSense publisher ID embedded in the frontend is a public identifier, not a private credential. Do not put private API keys, passwords or service credentials in frontend code or `VITE_*` variables: frontend values are shipped to browsers. `public/ads.txt` should contain the publisher record required by the account.

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| UI | React 19 + TypeScript, Tailwind CSS v4 (`@tailwindcss/vite`) |
| Build | Vite 8 (static SPA output in `dist/`) |
| Icons | `lucide-react` |
| QR scanning | `jsQR` with a native `BarcodeDetector` fast path and camera capture via `getUserMedia` |
| QR generation | `qrcode` |
| Persistence | Browser `localStorage` only |
| Routing | Clean-path SPA routing with legacy hash redirects |

---

## Zero-Credential Architecture

MDR Free Split never collects, handles, logs, or stores:

- UPI PIN
- Net-banking credentials or passwords
- Debit/credit card numbers, CVVs, or expiry dates
- OTPs

PIN entry and payment authorization happen only inside the user's UPI app.

---

## Local Setup

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Type-check
npm run lint

# Production build
npm run build

# Preview the production build
npm run preview
```

The dev server runs at `http://localhost:3000` by default.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite dev server. |
| `npm run lint` | Type-check with `tsc --noEmit`. |
| `npm run build` | Build the production bundle, prerender SEO pages, and regenerate the sitemap. |
| `npm run preview` | Serve the production bundle locally. |

---

## How It Works

1. **Scan or enter merchant details**: scan a UPI QR with the camera, upload an image, or enter the merchant UPI ID manually.
2. **Enter the bill amount**: the app estimates MDR on a single payment.
3. **Configure the split**: choose equal or custom installment amounts. Equal splits put any remaining paise in the final installment; custom amounts must sum to the bill.
4. **Create the split plan**: the plan is saved locally in the browser for seven days.
5. **Open an installment**: choose any installment and open it in a UPI app. The amount and merchant details are pre-filled.
6. **Pay in the UPI app**: the user completes payment directly with the merchant. MDR Free Split receives no payment status.

---

## Project Structure

- `src/components/`: homepage, QR scanner, calculators, and split-plan UI.
- `src/content/`: guide articles, FAQs, legal copy, and shared content types.
- `src/pages/`: guide, About, Contact, legal, and not-found pages.
- `src/lib/`: routing, SEO, AdSense, QR decoding, UPI helpers, and local storage.
- `scripts/prerender-seo.ts`: generates route-specific HTML, metadata, and the sitemap after the Vite build.
- `public/`: static images, icons, `ads.txt`, `robots.txt`, and site-verification assets.
- `site.config.ts`, `vite.config.ts`, and `vercel.json`: canonical site settings and build/deployment configuration.

---

## Deployment

The site is built as a static Vite app and deployed on Vercel. `npm run build` creates `dist/` and automatically runs the `postbuild` SEO step. That step prerenders route-specific HTML and metadata, then regenerates `dist/sitemap.xml` and `public/sitemap.xml` from the current route and guide definitions. Noindex calculator and saved-plan routes are intentionally excluded from the sitemap.

Before deploying:

- Run `npm run lint` and `npm run build`.
- If the domain changes, update `SITE_URL` in `site.config.ts` and keep canonical URLs, `public/robots.txt`, and the generated sitemap consistent.
- Keep the required Google Search Console verification asset and `public/ads.txt` in the deployment. Verify both are reachable on the live domain; `ads.txt` must contain the publisher record configured in AdSense.
- Confirm Vercel deploys the Vite output in `dist/`. `vercel.json` enables clean URLs, sets `noindex` headers for tool/plan routes, and rewrites saved-plan links to the prerendered plan shell.
- Check the build output for the SEO-generation message and verify live `/sitemap.xml`, `/ads.txt`, a guide URL, and the Search Console verification URL after deployment.

Search Console ownership verification and AdSense site approval are separate processes. A correct sitemap or `ads.txt` file does not guarantee AdSense approval.

---

## Regulatory & Compliance Notes

MDR Free Split is not a bank, NBFC, payment aggregator, or licensed payment system operator. It does not process, hold, verify, or settle payments and does not issue refunds. All payments happen directly between the user and the merchant inside a UPI app.

MDR Free Split does not provide features intended to bypass or evade payment-network fees or banking controls. The split calculator is provided as a planning aid. MDR rules and rates can change; verify current NPCI, PIB and issuer guidance before relying on any estimate. Splitting a bill does not change a merchant's P2M/P2PM classification or category.

PhonePe, Google Pay, Paytm, BHIM, and other names are trademarks of their respective owners. Mention does not imply partnership, endorsement, or sponsorship.
