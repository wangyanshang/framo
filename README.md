# SlotProof — Official Website & Public Assets

> **SlotProof v2.0.0 (Build 4)** is an offline slot-guided photo proof and instant signed PDF camera for iOS (`#6A5073` Inspector Aubergine-Graphite + Apple iOS 26 Colorless Liquid Glass, Light & Dark adaptive).

- **Live Website:** https://wangyanshang.github.io/framo/
- **Support & Field Guide:** https://wangyanshang.github.io/framo/support/
- **Privacy Policy:** https://wangyanshang.github.io/framo/privacy/
- **Terms of Service:** https://wangyanshang.github.io/framo/terms/
- **LLM / Agent Index:** https://wangyanshang.github.io/framo/llms.txt
- **Issues & Launch Tracker:** https://github.com/wangyanshang/framo/issues

> Availability: **iOS v2.0.0 (Build 4) Internal TestFlight Beta — Public App Store launch pending review queue.** Keeping the existing `wangyanshang/framo` repository and `/framo/` URL preserves all historical legal and support links with zero broken redirects.

## Highlights (v2.0.0)

- **4 Built-In Auto-Advancing Industry Slot Packs:** Airbnb & Rental Turnover, Home & Trade Service, Electronics & Console Rental, and Vehicle Exterior Condition.
- **Anti-Lens-Jump Optical Lock (`0.5x / 1x / 2x`):** Explicit focal lock inside the Colorless Liquid Glass viewfinder prevents unwanted close-up macro lens switching.
- **Offline Integrity Stamping:** On-device GPS coordinates, compass bearing, UTC timestamp, and cryptographic `SHA-256` digest without signal or cloud accounts.
- **Non-Destructive Crimson Defect Markup:** Drop vector callout circles onto captured frames while keeping raw originals intact.
- **Dual Touch Signatures & Streaming Signed PDF:** Inspector + Client/Tenant on-screen sign-off with instant A4 or US Letter Before/After PDF reports.

## Single-Source Pricing (iOS StoreKit 2)

| Tier | Price | Included |
| --- | --- | --- |
| **Free Forever** | `$0` | Unlimited offline projects & slot captures, all 4 built-in packs, `0.5x / 1x / 2x` lens lock, offline GPS/compass/SHA-256 stamps, non-destructive defect markup, dual touch signatures, **3 PDF exports / month** |
| **SlotProof Pro** | `$19.99 / year` or `$39.99` Lifetime (`$24.99` 48h Launch Early-Bird) | Unlimited PDF exports, custom business header & logo, true Before/After side-by-side PDF layout, custom slot templates, raw evidence bundle export |

## Repository Layout

- `index.html` — Landing page with interactive 4-pack slot camera, lens lock, crimson defect markup, live HTML5 signature canvas, notarized A4/US Letter Before/After PDF preview, competitor comparison matrix, StoreKit 2 pricing, FAQ, and bottom `Release History`
- `privacy/index.html` — Apple App Store & GDPR Privacy Policy
- `terms/index.html` — Standard Apple EULA & StoreKit 2 Billing Terms
- `support/index.html` — 4-step offline inspection field guide, permissions help, and zero-PII diagnostics template
- `assets/site.css`, `assets/slotproof.js`, `assets/favicon.svg`, `assets/og-slotproof.png`, `assets/og-framo.png` — Light/Dark adaptive `#6A5073` + Colorless Liquid Glass styling, zero-dependency interactive demo, brand icon, and `1200x630` social preview images
- `robots.txt`, `sitemap.xml`, `llms.txt` — Search and AI discovery metadata
- `docs/LAUNCH_PLAYBOOK_72H.md` — Strictly offline 72-hour launch playbook (zero external auto-posting)

## Local Preview

```bash
python3 -m http.server 8790
```

Then open `http://localhost:8790/`.
