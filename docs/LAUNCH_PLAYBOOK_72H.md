# Framo — 72-Hour Offline Launch Playbook

> **OFFLINE ASSET ONLY — DO NOT AUTO-POST.**
> Execute only after all 6 pre-launch release gates are green, App Store v1.0 is live with active StoreKit IAPs, and real-device 15-second outdoor footage has replaced the website interactive preview.
>
> **Canonical Website:** `https://wangyanshang.github.io/framo/`
> **Single Source of Truth Pricing:** Free Forever (`$0`) · Framo Pro `$9.99 / year` or `$19.99` Lifetime (`$12.99` 48-hour Launch Early-Bird).

---

## 0. Launch Timing & Wave Sequence (72 Hours)

| Window | Channel | Primary Goal | Required Asset |
| --- | --- | --- | --- |
| **Hour 0–12 (Wave 1)** | `Show HN` (Tue/Wed 07:30–09:00 PT) | Technical credibility, zero-cloud architecture discussion, early stars & iOS testers | 15s raw screen + over-the-shoulder clip + live interactive site |
| **Hour 12–24 (Wave 2)** | `r/iphoneography` & `r/iosapps` | Native video engagement, real photo samples, practical feedback | Native uploaded 15s vertical/4:5 video + first comment |
| **Hour 24–48 (Wave 3)** | `Product Hunt` + 48h `$12.99` Lifetime Early-Bird | Conversion spike with clear 48-hour urgency | 5 gallery slides + 15s video + Maker first comment |
| **Hour 48–72 (Wave 4)** | TikTok / Instagram Reels / YouTube Shorts + 2h Hotfix Loop | Viral `#instagramhusband` reach + rapid bug-fix trust loop back to Waves 1–3 | One-take 15s vertical video + rapid App Store patch reply |

---

## 1. 15-Second `#instagramhusband` / `#boyfriendcamera` One-Take Video Script

**Target Platforms:** TikTok, Instagram Reels, YouTube Shorts
**Format:** 9:16 vertical, 60fps, one uncut real-world outdoor take (natural street lighting, zero studio polish so it reads as authentic).
**On-Screen Audio:** Crisp natural street audio + soft mechanical shutter click at `0:11`.

### Beat-by-Beat Storyboard

| Time | Camera / Visual Action | On-Screen Caption (Short, High Contrast) | Voiceover / Natural Cue |
| --- | --- | --- | --- |
| **0:00 – 0:03** | **The Pain Hook:** Quick flash of a terrible tilted couple photo — top of head cropped or feet cut off, awkward wide-angle distortion. Camera tilts up to boyfriend holding iPhone looking confused. | `Every vacation photo my boyfriend takes...` | *"Wait, step back—no, tilt it up—you cut off my shoes again."* |
| **0:03 – 0:08** | **Zero-Data Co-Shoot Magic:** Over-the-shoulder shot of both iPhones. Subject opens **Co-Shoot Monitor** (already linked over peer-to-peer Bluetooth/Wi-Fi Direct, zero cell bars needed). Subject taps the exact spot on their own screen where they want to stand; a crisp pin immediately locks onto the photographer's viewfinder. | `So I turned my iPhone into a live monitor (0 cell data)` | *"Watch. I just tap where I want to stand on my own phone."* |
| **0:08 – 0:12** | **15ms Dual-Frame Lock + Auto-Snap:** Close-up on photographer's screen. Photographer moves iPhone until the white 120Hz gyro live frame glides cleanly over the target box -> frame snaps **optical green** (`14ms`), checks open eyes, and fires **Auto-Snap** automatically with a crisp flash. | `Overlap the box -> green lock -> Auto-Snap (<15ms)` | *(Quiet beep + crisp CCD shutter click)* |
| **0:12 – 0:15** | **CCD Reveal + Split Before/After:** Instant split-screen comparison: left = chaotic stock photo from `0:01`; right = crisp, balanced retro **`IXUS` / `SONY T1`** CCD frame with subtle highlight halation and amber `98 12 25` date stamp. | `Zero cloud lag. Authentic CCD.` | *"First try. Saved both the CCD shot and lossless original."* |

### Caption & Pinned Comment Copy

- **Caption:**
  `Ended the vacation photo arguments with a second iPhone and a 15ms on-device dual-frame guide. Zero cloud lag, zero cellular data, authentic retro CCD straight out of camera. #instagramhusband #boyfriendcamera #iphoneography #ccdcamera #iosapp`
- **Pinned First Comment:**
  `App is Framo on iOS (Free Forever for 15ms Dual-Frame Lock, 120Hz gyro, Eye-Open Auto-Snap, SONY T1 & FUJI + lossless original dual-save; Pro unlocks IXUS, GR & unlimited dual-iPhone Co-Shoot). Link in bio or search "Framo CCD" on the App Store. Launch early-bird Lifetime is $12.99 for 48 hours.`

---

## 2. `Show HN` Full Technical Post

### Title Options (Pick One — Zero Marketing Fluff)

- **Primary:** `Show HN: Framo – Replacing 2s cloud VLM camera framing with <15ms Vision + 120Hz IMU`
- **Alternate:** `Show HN: Framo – On-device 15ms dual-frame camera and zero-data P2P dual-iPhone monitor`

### URL

`https://wangyanshang.github.io/framo/`

### Author Top Comment (Post Immediately After Submitting)

```text
Hi HN, I built Framo, an iOS retro CCD camera that tries to solve two practical problems without touching a cloud server:

1. Why "AI framing assistants" feel unusable in the real world
Most recent "boyfriend camera" apps compress viewfinder frames, upload them to a cloud VLM, and speak back instructions ("tilt left, step back") 2 to 4 seconds later. By the time the hint arrives, the photographer has already moved, the subject blinked, and every user costs ongoing GPU token burn.

In Framo, we threw out cloud VLMs completely:
- Subject geometry runs locally on Apple Vision (<15ms median per cycle on Apple Silicon).
- We fuse Vision bounding geometry with 120Hz CoreMotion gyroscope data to drive a dual-frame optical overlay (a fixed target box + a gyro-stabilized live frame).
- You just overlap the two frames like a mechanical rangefinder. Once aligned within tolerance, local eye-openness checks verify nobody is mid-blink before Auto-Snap releases the shutter.

2. Zero-data Dual-iPhone Co-Shoot Monitor
Even with good framing heuristics, people often have a specific composition in mind ("put that archway behind my left shoulder"). Instead of shouting instructions, a second iPhone joins as a live peer monitor over Apple's MultipeerConnectivity (encrypted Bluetooth discovery + Wi-Fi Direct).
- Works with zero cellular data, zero router, and zero relay server.
- The subject taps anywhere on their live monitor to send normalized (x, y) anchor coordinates straight to the Host Camera's Dual-Frame target.
- Double-tapping hands framing control back to on-device AI.

3. Retro CCD Color Pipeline & Architecture Tradeoffs
- Four optical recipes (SONY T1, IXUS, FUJI, GR) implemented in CoreImage + Metal with highlight halation, tactile grain, optional amber date stamp, and lossless original dual-save.
- Zero backend servers, zero accounts, zero analytics SDKs. Even if HN sends 10,000 visitors today, our runtime cloud bill is $0 because inference and P2P sync happen strictly on-device.

Pricing (transparent, no cloud tax):
- Free Forever ($0): <15ms Dual-Frame Guidance, 120Hz Gyro Tracking, Eye-Open Auto-Snap, SONY T1 & FUJI recipes, Lossless Original Dual-Save.
- Framo Pro ($9.99/yr or $19.99 Lifetime, $12.99 during the 48h launch window): Full CCD Vault (IXUS, GR & future rolls), unlimited Dual-iPhone Co-Shoot Monitor & Tap-to-Pin, and Batch Non-Destructive Re-Grade.

There is an interactive browser rangefinder + Co-Shoot Tap-to-Pin demo right on the landing page (no install needed). Happy to answer any technical questions on Vision/CoreMotion sensor fusion, MultipeerConnectivity latency edge cases, or CoreImage halation curves.
```

### Anticipated HN Technical Questions (Pre-Briefed Answers)

- **"How do you prevent Vision jitter between frames?"** — We decouple Vision inference cadence from the 120Hz display loop. CoreMotion angular velocity predicts inter-frame translation smoothly while low-pass filtering Vision anchor updates, so the box moves like physical glass instead of twitchy bounding boxes.
- **"What about MultipeerConnectivity reliability in crowded places?"** — Peer discovery uses Bluetooth LE and upgrades cleanly to Wi-Fi Direct; we cap preview stream resolution/FPS dynamically so control packets (Tap-to-Pin coordinates + shutter trigger) stay low-latency even with RF congestion.
- **"Why a lifetime purchase if you add new film rolls?"** — Because there is zero recurring cloud inference or relay bandwidth cost per user. One-time buyers never cost us ongoing API tokens.

---

## 3. `r/iphoneography` & `r/iosapps` Native Video Post Matrix

> **Rule:** Always upload the 15-second video natively to Reddit (never post a bare external link). Keep body copy concise and place links, pricing, and technical notes in the first comment.

| Dimension | `r/iphoneography` (Photography-First Angle) | `r/iosapps` (Indie App & Craft Angle) |
| --- | --- | --- |
| **Post Type** | Native 15s demo video + 2–3 real unedited vs CCD sample stills | Native 15s demo video showing Dual-Frame Lock + Co-Shoot live pairing |
| **Title** | `I built an offline dual-iPhone viewfinder + retro CCD camera so my partner can pin her exact framing live (with lossless original dual-save)` | `[iOS] Framo — 15ms on-device Dual-Frame camera & zero-data Dual-iPhone Co-Shoot monitor (Free Forever core + $12.99 48h Lifetime early-bird)` |
| **Post Body** | Focus on photographic workflow: zero-lag composition, eye-open Auto-Snap, keeping lossless originals alongside CCD halation (`SONY T1`, `IXUS`, `FUJI`, `GR`), and letting subjects see/pin their own framing offline during travel. | Focus on indie engineering: zero cloud VLMs, `<15ms` Apple Vision + 120Hz CoreMotion, `MultipeerConnectivity` peer-to-peer Co-Shoot, zero accounts/trackers, and clear non-predatory pricing. |
| **First Comment (Exact Template)** | See Template A below | See Template B below |

### First Comment Template A (`r/iphoneography`)

```text
Shot with Framo (my indie iOS camera app, just launched v1.0).

Why I made it: I love retro CCD aesthetics (Dazz Cam / NOMO / ProCCD), but none of them helped when handing my phone to someone else for a portrait—and cloud "AI framing" apps lag by 2+ seconds and upload your viewfinder.

What is included:
- Free Forever ($0): <15ms on-device Dual-Frame Guidance, 120Hz gyro tracking, Eye-Open Auto-Snap, SONY T1 & FUJI recipes, and Lossless Original Dual-Save (so you never lose the clean shot).
- Framo Pro ($9.99/yr or $19.99 Lifetime; $12.99 for the first 48h): IXUS & GR recipes (+ upcoming rolls), unlimited Dual-iPhone Nearby Zero-Data Co-Shoot Monitor with Tap-to-Pin framing, and Batch Non-Destructive Re-Grade.

Everything runs 100% on-device with zero uploads and zero login.
Website + interactive rangefinder demo: https://wangyanshang.github.io/framo/
Would genuinely love critique on the skin tones and halation intensity across SONY T1 / IXUS / FUJI / GR!
```

### First Comment Template B (`r/iosapps`)

```text
Hey r/iosapps! Sharing Framo v1.0 after months of tuning on-device framing latency and peer-to-peer dual-iPhone monitoring.

Quick breakdown:
- <15ms On-Device Dual-Frame Lock: Apple Vision + 120Hz CoreMotion gyro (zero 2-second cloud VLM wait).
- Eye-Open Auto-Snap: fires automatically once the dual frames overlap and eyes are open (or switch to Manual anytime).
- Dual-iPhone Zero-Data Co-Shoot Monitor: uses Apple MultipeerConnectivity over local Bluetooth/Wi-Fi Direct. Subject taps where they want to stand -> pins (x, y) live on Host Camera; double-tap resets to AI.
- Privacy: 0 cloud image uploads, 0 accounts, 0 analytics SDKs.

Pricing (exact StoreKit tiers):
- Free Forever ($0): <15ms Dual-Frame Guidance, 120Hz Gyro Tracking, Eye-Open Auto-Snap, SONY T1 & FUJI CCD recipes, Lossless Original Dual-Save.
- Framo Pro: $9.99/year or $19.99 Lifetime ($12.99 48-hour Launch Early-Bird). Unlocks IXUS, GR & upcoming rolls, unlimited Co-Shoot Monitor & Tap-to-Pin, and Batch Non-Destructive Re-Grade.

Try the interactive web rangefinder + Co-Shoot demo here: https://wangyanshang.github.io/framo/
Support / feedback / feature requests: https://github.com/wangyanshang/framo/issues
```

---

## 4. Product Hunt 48-Hour `$12.99` Launch Early-Bird Checklist

### Listing Metadata
- **Product Name:** `Framo`
- **Tagline (<=60 chars):** `15ms on-device dual-frame & dual-iPhone Co-Shoot CCD camera` (59 chars)
- **Topics:** `iOS`, `Photography`, `Camera`, `Privacy`, `Artificial Intelligence`
- **Launch Offer Badge:** `48-Hour Launch Early-Bird: Framo Pro Lifetime $12.99 (normally $19.99)`
- **Website Link:** `https://wangyanshang.github.io/framo/`

### Maker First Comment
```text
Hey Product Hunt!

If you have ever handed your iPhone to a partner or friend and gotten back 14 blurry, crooked photos with your feet cropped off—you know why I built Framo.

Cloud "AI boyfriend camera" apps tried to fix this by uploading your viewfinder to cloud vision models, which means 2–4 seconds of awkward lag, cellular data usage, privacy concerns, and high subscription prices.

Framo does everything locally on iOS:
1. <15ms Dual-Frame Lock + 120Hz Gyro: Overlap the two optical frames until they turn green—Eye-Open Auto-Snap handles the shutter with zero blink disasters.
2. Dual-iPhone Zero-Data Co-Shoot Monitor: Pair a second iPhone over Apple MultipeerConnectivity (no Wi-Fi router or cell signal needed). The subject watches live and taps exactly where they want to be framed.
3. Authentic Retro CCD Pipeline: SONY T1, IXUS, FUJI, and GR with real highlight halation, amber date stamp, and Lossless Original Dual-Save.

Pricing:
- Free Forever ($0): <15ms Dual-Frame Guidance, 120Hz Gyro Tracking, Eye-Open Auto-Snap, SONY T1 & FUJI recipes, Lossless Original Dual-Save.
- Framo Pro: $9.99/year or $19.99 Lifetime.
- Product Hunt 48h Launch Early-Bird: Unlock Framo Pro Lifetime for $12.99 directly in the app during the first 48 hours!

You can test the Dual-Frame Lock physics and Tap-to-Pin Co-Shoot right on our homepage before downloading. Ask me anything about the optics, P2P sync, or CCD grading!
```

### 5 Gallery Slide Outlines (`1270x760` or `16:9` Darkroom Champagne-Bronze Theme)

1. **Slide 1 — Hero Value Hook:** Split darkroom showcase showing the real iOS Dual-Frame Lock viewfinder locking green (`14.2ms · 120Hz`) next to a crisp `IXUS` portrait output. Headline: *Overlap the Dual Frame. Shoot in 15ms.*
2. **Slide 2 — Dual-iPhone Zero-Data Co-Shoot:** Two real iPhones side by side — Peer Monitor finger tapping `(0.58, 0.42)` and Host Camera reticle snapping instantly to the pin with badge `MultipeerConnectivity · 0 B Cloud`. Headline: *Your Second iPhone Is Now a Live Director's Monitor.*
3. **Slide 3 — 4 Retro CCD Stocks + Lossless Dual-Save:** 2x2 real-photo grid comparing `SONY T1` (Cool Teal), `IXUS` (Warm Gold), `FUJI` (Crisp Mint), and `GR` (High-Contrast), plus corner toggle showing `Lossless Original Saved`. Headline: *Authentic CCD Halation. Never Lose the Original.*
4. **Slide 4 — Speed & Privacy Contrast:** Clean darkroom comparison card: `Framo (<15ms On-Device, 0 Cloud Uploads)` vs `Cloud VLM Cameras (2,000–4,000ms Lag, Uploads Frames)`. Headline: *Zero 2-Second Cloud Lag. Works Offline Everywhere.*
5. **Slide 5 — Transparent Launch Pricing:** Side-by-side Free Forever (`$0`) vs Framo Pro (`$9.99/yr` or `$19.99 Lifetime` with `$12.99 48h Launch Early-Bird` callout). Headline: *Core Framing Free Forever. Lifetime Early-Bird $12.99.*

### Pre-Launch & 72-Hour Target Metrics Scorecard

| Metric | 72-Hour Target | Verification Source |
| --- | --- | --- |
| Website Unique Visitors | `>= 3,000` | Launch referrer links / App Store Connect Campaign |
| App Store Product Page Views | `>= 1,500` | App Store Connect Analytics |
| First-Time Downloads (Install CVR >= 25%) | `>= 400` | App Store Connect Analytics |
| Co-Shoot Pairing Success (Zero Crash) | `>= 90%` reported smooth | GitHub Issues / `Copy Diagnostics` feedback |
| Framo Pro Conversion (Early-Bird `$12.99` + Annual) | `>= 4% – 8%` of installs | App Store Connect Sales & Trends |
| 2-Hour Hotfix Loop (Wave 4) | Ship 1 rapid polish build addressing top 2 Wave 1–3 comments and reply directly to original threads | App Store Connect + HN/Reddit/PH thread replies |

### Post-Launch Retrospective Checkpoints
- **T+48h:** Record actual UV, downloads, early-bird `$12.99` conversion rate, top friction points, and hotfix release outcome.
- **T+14d:** Evaluate organic App Store Search impressions, review velocity after the 5th locked-frame review prompt, and retention across `SONY T1` / `IXUS` / `FUJI` / `GR`.
