# Framo — Official Website & Public Assets

> **Framo** is the 15ms on-device framing & dual-iPhone Co-Shoot retro CCD camera for iOS. Zero 2-second cloud lag. Zero image uploads.

- **Live Website:** https://wangyanshang.github.io/framo/
- **Support & Co-Shoot Pairing Guide:** https://wangyanshang.github.io/framo/support/
- **Privacy Policy:** https://wangyanshang.github.io/framo/privacy/
- **Terms of Service:** https://wangyanshang.github.io/framo/terms/
- **LLM / Agent Index:** https://wangyanshang.github.io/framo/llms.txt
- **Issues & Launch Waitlist:** https://github.com/wangyanshang/framo/issues

## Highlights

- **<15ms On-Device Dual-Frame Lock + 120Hz Gyro:** Runs Apple Vision geometry and CoreMotion sensor fusion strictly on-device.
- **Eye-Open Auto-Snap:** Locks when the dual frame overlaps and fires only when eyes are open.
- **Dual-iPhone Zero-Data Co-Shoot Monitor:** Peer-to-peer `MultipeerConnectivity` live monitor with Tap-to-Pin `(x, y)` framing anchors and double-tap reset to AI.
- **Authentic Retro CCD Pipeline:** `SONY T1`, `IXUS`, `FUJI`, and `GR` optical recipes with highlight halation, amber date stamp, and Lossless Original Dual-Save.

## Single Source of Truth Pricing

| Tier | Price | Included |
| --- | --- | --- |
| **Free Forever** | `$0` | `<15ms` On-Device Dual-Frame Guidance, `120Hz` Gyro Tracking, Eye-Open Auto-Snap, `SONY T1` & `FUJI` CCD recipes, Lossless Original Dual-Save |
| **Framo Pro** | `$9.99 / year` or `$19.99` Lifetime (`$12.99` 48h Launch Early-Bird) | Full Retro CCD Vault (`IXUS`, `GR` & upcoming rolls), Unlimited Dual-iPhone Nearby Zero-Data Co-Shoot Monitor & Tap-to-Pin Framing, Batch Non-Destructive Re-Grade |

## Repository Layout

- `index.html` — Landing page with interactive Dual-Frame Lock rangefinder, Co-Shoot Tap-to-Pin demo, competitor matrix, pricing, FAQ, and JSON-LD
- `privacy/index.html` — Apple App Store & GDPR Privacy Policy
- `terms/index.html` — Standard Apple EULA & In-App Purchase Terms
- `support/index.html` — 3-step Co-Shoot setup, permissions guide, and zero-PII diagnostics workflow
- `assets/site.css`, `assets/rangefinder.js`, `assets/favicon.svg`, `assets/og-framo.png` — Static styling, zero-dependency interactive scripts, icon, and 1200x630 OG preview
- `robots.txt`, `sitemap.xml`, `llms.txt` — Search and AI discovery metadata
- `docs/LAUNCH_PLAYBOOK_72H.md` — Offline 72-hour launch scripts and channel assets

## Local Preview

```bash
python3 -m http.server 8790
```

Then open `http://localhost:8790/`.
