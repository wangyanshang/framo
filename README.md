# Framo — Official Website & Public Assets

> **Framo v1.1** is the 15ms on-device framing & dual-iPhone Co-Shoot retro CCD camera for iOS. Tactile Metallic CCD Double-Chassis, zero 2-second cloud lag, and zero image uploads.

- **Live Website:** https://wangyanshang.github.io/framo/
- **Support & Co-Shoot Pairing Guide:** https://wangyanshang.github.io/framo/support/
- **Privacy Policy:** https://wangyanshang.github.io/framo/privacy/
- **Terms of Service:** https://wangyanshang.github.io/framo/terms/
- **LLM / Agent Index:** https://wangyanshang.github.io/framo/llms.txt
- **Issues & Launch Waitlist:** https://github.com/wangyanshang/framo/issues

## Highlights (v1.1.0)

- **Tactile Metallic CCD Double-Chassis:** Switch between Graphite Titanium (`#171714` + `#7A7A48`) and Brushed Champagne Silver (`#E5E2D6`), with Segmented LCD + AF Emerald LED, Knurled EV Wheel, Two-Stage Shutter, and 35mm Sprocketed Contact Sheet.
- **<15ms On-Device Dual-Frame Lock + 120Hz Gyro:** Runs Apple Vision geometry and CoreMotion sensor fusion strictly on-device, plus 5 Pose Silhouette Guides and Eye-Open Auto-Snap.
- **W—T Optical Focal Presets & Front Screen Soft-Flash Ring:** Tactile `0.5x / 1x / 35mm / 50mm` focal steps, warm front-screen selfie ring flash, and a 4-Step Interactive Highlights Walkthrough.
- **Dual-iPhone Zero-Data Co-Shoot Monitor:** Peer-to-peer `MultipeerConnectivity` live monitor with remote Tap-to-Pin `(x, y)` framing anchors and double-tap reset to AI.
- **Authentic Retro CCD Pipeline & Studio Exports:** Four official homage optical codes (`T1-S` Y2K Cool Flash, `F-400` Cyan Street, `IX-85` Warm Gold Skin, `GR-28` Hi-Contrast B&W) with highlight halation, amber date stamp, Lossless Original Dual-Save, Photo Import & Develop, Before/After Comparison Card & 3-Second Framing-Rescue Reel export, and Batch Re-Grade in the 35mm Contact Sheet.

## Single Source of Truth Pricing

| Tier | Price | Included |
| --- | --- | --- |
| **Free Forever** | `$0` | `<15ms` Dual-Frame Lock, `120Hz` Gyro Tracking, Eye-Open Auto-Snap, `T1-S` (Y2K Cool Flash) & `F-400` (Cyan Street) CCD looks, Lossless Original Dual-Save, Photo Import & Develop |
| **Framo Pro** | `$9.99 / year` or `$19.99` Lifetime (`$12.99` 48h Launch Early-Bird) | Full CCD Stock Library (`IX-85` Warm Gold Skin, `GR-28` Hi-Contrast B&W & upcoming rolls), Unlimited Dual-iPhone Zero-Data Co-Shoot Monitor & Remote Tap-to-Pin, Batch Non-Destructive Re-Grade in 35mm Contact Sheet & Clean Watermark-Free Exports |

## Repository Layout

- `index.html` — Landing page with interactive Tactile Metallic Double-Chassis rangefinder (`T1-S` / `IX-85` / `F-400` / `GR-28`), Co-Shoot Tap-to-Pin demo, v1.1 highlights, competitor matrix, pricing, FAQ, and JSON-LD
- `privacy/index.html` — Apple App Store & GDPR Privacy Policy
- `terms/index.html` — Standard Apple EULA & In-App Purchase Terms
- `support/index.html` — 3-step Co-Shoot setup, v1.1 controls & 35mm Contact Sheet guide, permissions, and zero-PII diagnostics workflow
- `assets/site.css`, `assets/rangefinder.js`, `assets/favicon.svg`, `assets/og-framo.png` — Static styling, zero-dependency interactive scripts, icon, and 1200x630 OG preview
- `robots.txt`, `sitemap.xml`, `llms.txt` — Search and AI discovery metadata
- `docs/LAUNCH_PLAYBOOK_72H.md` — Offline 72-hour launch scripts and channel assets

## Local Preview

```bash
python3 -m http.server 8790
```

Then open `http://localhost:8790/`.
