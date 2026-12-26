# Framo — Official Website & Public Assets

> **Framo v1.2** brings Apple iOS 26 Colorless Liquid Glass, an 82% classic CCD in-screen viewfinder, 4 linked real-camera metallic shells (`T1-S / F-400 / IX-85 / GR-28`), `<15ms` on-device Dual-Frame Lock, and zero-data Dual-iPhone Co-Shoot for iOS.

- **Live Website:** https://wangyanshang.github.io/framo/
- **Support & Co-Shoot Pairing Guide:** https://wangyanshang.github.io/framo/support/
- **Privacy Policy:** https://wangyanshang.github.io/framo/privacy/
- **Terms of Service:** https://wangyanshang.github.io/framo/terms/
- **LLM / Agent Index:** https://wangyanshang.github.io/framo/llms.txt
- **Issues & Launch Waitlist:** https://github.com/wangyanshang/framo/issues

## Highlights (v1.2.0)

- **Direction A — Apple iOS 26 Colorless Liquid Glass & 82% CCD Viewfinder:** Obsidian & Natural Titanium neutral chrome, single colorless top glass capsule, origin-anchored control popover, in-screen pixel OSD (`AF-S / LOCK · 12M`, `R01 04/36 · EV`), floating `.5 · 1× · 35 · 50` glass focal pill, and concentric optical emerald shutter ring.
- **4 Linked Real-Camera Metallic Shells:** `T1-S` (Brushed Silver-Titanium · Y2K Cool Flash), `F-400` (Deep Forest Metal · Cyan Street), `IX-85` (Warm Champagne White-Titanium · Warm Gold Skin), and `GR-28` (Matte Magnesium Obsidian · Hi-Contrast B&W).
- **<15ms On-Device Dual-Frame Lock + 120Hz Gyro:** Runs Apple Vision geometry and CoreMotion sensor fusion strictly on-device, plus 5 Pose Silhouette Guides and Eye-Open Auto-Snap.
- **Dual-iPhone Zero-Data Co-Shoot Monitor:** Peer-to-peer `MultipeerConnectivity` live monitor with remote Tap-to-Pin `(x, y)` framing anchors and double-tap reset to AI.
- **Authentic Retro CCD Pipeline & Studio Exports:** Highlight halation, warm amber date stamp, Lossless Original Dual-Save, Photo Import & Develop, Front Screen Soft-Flash Ring, Before/After Comparison Card & 3-Second Framing-Rescue Reel export, and Batch Re-Grade in the 35mm Contact Sheet.

## Single Source of Truth Pricing

| Tier | Price | Included |
| --- | --- | --- |
| **Free Forever** | `$0` | `<15ms` Dual-Frame Lock, `120Hz` Gyro Tracking, Eye-Open Auto-Snap, `T1-S` (Y2K Cool Flash · Brushed Silver-Titanium) & `F-400` (Cyan Street · Deep Forest Metal), Lossless Original Dual-Save, Photo Import & Develop |
| **Framo Pro** | `$9.99 / year` or `$19.99` Lifetime (`$12.99` 48h Launch Early-Bird) | Full Linked CCD Shell Library (`IX-85` Warm Gold Skin · Warm Champagne White-Titanium, `GR-28` Hi-Contrast B&W · Matte Magnesium Obsidian & upcoming rolls), Unlimited Dual-iPhone Zero-Data Co-Shoot Monitor & Remote Tap-to-Pin, Batch Non-Destructive Re-Grade in 35mm Contact Sheet & Clean Watermark-Free Exports |

## Repository Layout

- `index.html` — Landing page with interactive Direction A Liquid Glass 82% CCD viewfinder (`T1-S` / `F-400` / `IX-85` / `GR-28` linked metallic shells + floating focal pill + control popover), Co-Shoot Tap-to-Pin demo, competitor matrix, pricing, FAQ, and JSON-LD
- `privacy/index.html` — Apple App Store & GDPR Privacy Policy
- `terms/index.html` — Standard Apple EULA & In-App Purchase Terms
- `support/index.html` — 3-step Co-Shoot setup, v1.2 Liquid Glass controls & 35mm Contact Sheet guide, permissions, and zero-PII diagnostics workflow
- `assets/site.css`, `assets/rangefinder.js`, `assets/favicon.svg`, `assets/og-framo.png` — Obsidian & Natural Titanium Liquid Glass styling, zero-dependency interactive scripts, icon, and 1200x630 OG preview
- `robots.txt`, `sitemap.xml`, `llms.txt` — Search and AI discovery metadata
- `docs/LAUNCH_PLAYBOOK_72H.md` — Offline 72-hour launch scripts and channel assets

## Local Preview

```bash
python3 -m http.server 8790
```

Then open `http://localhost:8790/`.
