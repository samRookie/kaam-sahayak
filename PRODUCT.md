# PRODUCT.md — Kaam Sahayak

## Overview
Kaam Sahayak is a voice-first task assistant for low-literacy Indian users. People speak or type everyday tasks in their own language, and the app breaks each task into short steps, sets calm reminders, runs a gentle daily check-in, reads bills and notices from a photo, and sets family call reminders. Everything can be heard aloud.

## Users & Core Job
- **Users:** Adults across India who prefer speaking over typing and need clear, respectful, jargon-free guidance in their own script and voice.
- **Core job:** Turn spoken tasks and paper bills into manageable, dated actions without requiring accounts, passwords, or digital literacy.
- **Tone:** Formal, warm, respectful form of address per language. Short sentences. Always confirm what was understood before acting.

## Platform & Stack
- **Web app:** Next.js (App Router, TypeScript), mobile-first at 360 px width, **plain CSS with design tokens; no component library for v1**, bundled local Noto Sans fonts, Lucide icons (ISC).
- **No accounts, no login, no database:** All personal data, tasks, preferences, and compressed bill fields stay on the device.

## Sarvam AI Usage (`sarvamai@1.1.25`, server-only)
- **Speech input (STT):** `saaras:v4` (REST) — 22 Indic languages + English (`od-IN` for Odia).
- **Speech output (TTS):** `bulbul:v4-flash` (native personas) for confirmed persona languages, and `bulbul:v3` for Odia (`od-IN`). Malayalam (`ml-IN`) voice mapping is **pending check** against live Sarvam voice docs before enabling.
- **Task & bill reasoning:** `sarvam-105b` (never `sarvam-105b-conversations`).
- **Document reading:** Document AI Parse via `/doc-ai/v1/job/parse` (never legacy Document Digitization).
- **Safety defaults:** `MOCK_SARVAM` is ON by default; `ACCESS_CODE` protects every Sarvam route; cost log records product, units, and estimated ₹ only (stdout in all envs, `logs/cost-log.jsonl` in dev only).

## v1 Language Set (Confirmed)
- **Initial v1 set (5 languages):** Hindi (`hi-IN`), Marathi (`mr-IN`), Odia (`od-IN`), Telugu (`te-IN`), and English (`en-IN`).
- **Other languages confirmed for BOTH STT (`saaras:v4`) and TTS (`bulbul:v4-flash` persona IDs in `sarvamai@1.1.25`), not yet enabled in v1 UI:** Bengali (`bn-IN`), Gujarati (`gu-IN`), Kannada (`kn-IN`), Punjabi (`pa-IN`), and Tamil (`ta-IN`).
- **Pending check:** Malayalam (`ml-IN`) — listed in `TextToSpeechLanguage` enum, but has no dedicated `_ml_` persona ID in `bulbul:v4-flash`; will remain disabled until verified in live Sarvam voice docs.
- **STT-only (12 languages, text-only in picker):** `as-IN`, `ur-IN`, `ne-IN`, `kok-IN`, `ks-IN`, `sd-IN`, `sa-IN`, `sat-IN`, `mni-IN`, `brx-IN`, `mai-IN`, `doi-IN`.

## Core Screens & States
7 core screens (variants shown as inline states, not separate routes):
1. **Language and voice** (native script names, placeholder voice samples until approved)
2. **Home** (96 px mic button, small keyboard icon, today's task cards)
3. **Task confirmation** (after speaking — confirms understood task + steps)
4. **Task detail** (due time, Done / Later / Delete, inline overdue state)
5. **Bill photo** (camera guide + inline too-dark/blurry warning before upload)
6. **Bill result** (amount, due date, action, spoken summary, original bill line beside each value)
7. **Morning check-in** (greeting, top 3 tasks, "Not today")
8. **Settings and privacy** (language, voice, check-in window, bill retention, inline delete confirmation with "Keep it")

## Hard Constraints
- Bill photos are deleted on the device immediately after extraction. Only extracted fields are kept compressed for 15 days ("kept until [date]"), purged on app open and check-in.
- Do not claim documents are deleted on Sarvam's side; retention terms remain an open item in `README.md`.
- Check-ins: user picks morning / after lunch / evening; at most once a day; quiet hours 9 pm–7 am; weekends off unless enabled; no guilt or broken streaks.
- Destructive actions ask once in plain words with a clear **"Keep it"** option.
- No age, gender, or account prompts.
