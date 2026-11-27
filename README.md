# Bill Bole (बिल बोले) — Voice-First Electricity Bill Assistant

> **"Bas Bolo, Bill Samjho, Payment Karo!"**

**Bill Bole** is a voice-first, mobile-friendly electricity bill assistant built for Indian households — especially elderly citizens, rural families, and first-time smartphone users who struggle with complex utility apps.

---

## Quick Start (One-Command Docker Setup)

No API keys or `.env` file are required. The app starts and runs completely out of the box.

```bash
docker compose up --build
```

Then open **[http://localhost:3000](http://localhost:3000)** in your browser.

---

## Run Locally Without Docker

**Prerequisites:** Node.js 18+ and npm

```bash
npm install
npm run dev
```

Or build and preview on port 3000:

```bash
npm run build
npx vite preview --port 3000 --host 0.0.0.0
```

---

## Environment Variables

Bill Bole requires **zero secret keys** to run. An optional `.env.example` is included for future cloud STT or BBPS sandbox integration, and the application runs normally even without a `.env` file.

---

## Key Features

1. **Multilingual & Dialect-Aware Voice Engine**
   - Full UI and voice support in **Hindi (Devanagari)**, **Hinglish**, and **English** (persisted in `localStorage`).
   - Voice-triggered full-site language switching (e.g., *"Hindi mein baat karo"*, *"English please"*).
   - Understands North Indian / UP speech and Awadhi / Bhojpuri phrasing (e.g., *"kahe etna bilwa aawa ba"*).
2. **7-Step Guided Voice Flow**
   - Welcome greeting → Spoken/typed consumer number with grouped digit readback confirmation → UPPCL-style mock bill retrieval → Plain-language bill explanation (month-over-month comparison + tariff slabs) → Explicit payment confirmation (never asks for UPI PIN/OTP via voice) → Simulated Success / Pending / Failed states + downloadable receipt → Follow-up actions (due date, previous bill, WhatsApp/SMS reminder, grievance ticket).
3. **Real-World Voice Recovery & Accessibility**
   - Handles background noise, unclear speech, silence reminders, duplicate payment prevention, and text/quick-prompt fallbacks when microphone permission is unavailable.
   - **Senior Citizen Mode (बुजुर्ग मोड)** with larger text, high contrast, and adjustable speech speed (`0.8x` / `1.0x` / `1.2x`).

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide Icons, Canvas Confetti
- **Voice & Audio:** Browser Web Speech API (`SpeechRecognition` + `speechSynthesis`), Web Audio API chimes
- **Local NLU:** Custom dialect normalization, spoken Hindi/English digit parser, and intent classifier (`src/data/dialogueFlow.js`)
- **Containerization:** Multi-stage Docker (`node:20-alpine` → `nginx:alpine` on port `3000`)

---

## Pitch Deck & Demo Script

- Printable Pitch Deck (open in browser and `Ctrl+P` → Save as PDF): [`docs/pitch-deck.html`](docs/pitch-deck.html)
- 3-Minute YouTube Demo Script: [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md)
