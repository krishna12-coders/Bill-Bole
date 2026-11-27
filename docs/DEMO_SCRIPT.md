# Bill Bole — 3-Minute YouTube Demo Script

**Target length:** 2:30 – 2:50 (under 3:00 limit)
**Setup:** Open `http://localhost:3000` (running via `docker compose up`) in Chrome with microphone enabled, or use Quick Voice Prompts if recording in a quiet screen-capture setup.

---

### 0:00 – 0:25 | Intro & Problem
- **Show:** Home screen of **Bill Bole (बिल बोले)** with tagline *"Bas Bolo, Bill Samjho, Payment Karo!"*.
- **Say:** "Hi, this is Bill Bole — a voice-first electricity bill assistant built for elderly citizens, rural households, and first-time smartphone users in India. Instead of navigating complex English menus, users just tap one big mic button and speak naturally."
- **Point out:** Auto-spoken welcome greeting, Senior Citizen Mode (`बुजुर्ग मोड`), Speech Speed (`0.8x Slow`), and Hindi/Hinglish/English language switcher.

### 0:25 – 1:10 | Core Voice Flow (Steps 1–3)
- **Action:** Tap the mic (or quick prompt) and say: **"Haan, mera bill check karo."**
- **Show:** Assistant asks for the consumer number. Speak or enter **`1020304050`**.
- **Show:** Assistant repeats the digits in groups (*"10 20 30 40 50"*) for safety confirmation. Say **"Haan"** (Yes).
- **Show:** UPPCL Bill Card updates with **₹1,250**, masked ID `1020••••50`, **210 units**, and due date **20 November 2026**.

### 1:10 – 1:45 | Dialect Support & Bill Explanation (Step 4)
- **Action:** Speak/trigger an Awadhi/Bhojpuri or Hinglish query: **"Mera bill itna zyada kyun aaya?"** (or *"kahe etna bilwa aawa ba"*).
- **Show:** The **Bill Explanation Modal** opens, comparing **September (145 units, ₹820)** vs **October (210 units, ₹1,250)** with slab breakdown, fixed charges, and energy-saving tips.

### 1:45 – 2:20 | Safe Payment & 3-State Simulation (Steps 5–6)
- **Action:** Say **"Mujhe bill pay karna hai."**
- **Show:** Explicit confirmation prompt + **Security Rule banner** (*never asks for UPI PIN or OTP via voice*).
- **Show:** Payment Modal with **Success / Pending / Failure** outcome simulator.
- **Action:** Run **Success** → confetti + *"Aapka payment successfully complete ho gaya hai!"* + downloadable/printable **Digital BBPS Receipt** with QR code and WhatsApp share.

### 2:20 – 2:50 | Full Website Language Switch & Follow-ups (Step 7)
- **Action:** Say **"Switch to English"** (or click `English` / `हिन्दी` in header) — show the **entire website** (headings, bill card, buttons, modals, drawer) translate instantly, and refresh the page to show `localStorage` persistence.
- **Action:** Open **Conversation Drawer** (`बातचीत देखें`) to show live transcript, audio replay, and text-input fallback.
- **Closing:** "Bill Bole runs 100% out of the box with `docker compose up` on port 3000 with zero API keys needed. Thank you!"
