# Kaam Sahayak

A voice-first, zero-account, device-local task assistant for low-literacy Indian users. Built with Next.js (App Router, TypeScript) and the official [`sarvamai`](https://www.npmjs.com/package/sarvamai) SDK.

## Privacy & Local-Only Data
- No login, no accounts, no database. Personal data stays on the device.
- **Bill photos** are sent only for extraction when mock mode is off and are discarded immediately after parsing by the client. Extracted fields are kept locally for 15 days.
- **Cost logging** records only `{ timestamp, product, units, unitType, estimatedInr, mock }` to `stdout` (and `logs/cost-log.jsonl` when `NODE_ENV !== "production"`). It never records document text, audio, or personal details.

## Open Items (Before Live Production Rollout)
- **Sarvam Document AI retention terms:** Do not claim documents are deleted immediately on Sarvam's side. Public docs describe a default retention window (45 days on platform history / ~8 days on some API capability windows), with custom or zero-retention options available under enterprise contracts (`support@sarvam.ai`). Confirm the exact standard API TTL with Sarvam before real-user rollout.
- **Bulbul TTS exact per-1,000-character pricing:** Verify current pay-as-you-go character rate from Sarvam's billing page and update `src/lib/config.ts`.

## Mock Mode (Default ON)
`MOCK_SARVAM` defaults to `true`. Unless `MOCK_SARVAM=false` is explicitly set in the server environment, **zero network calls** are made to Sarvam AI and saved mock responses are returned.

## Required Environment Variables
See [`.env.example`](.env.example):
- `SARVAM_API_KEY` — server-only Sarvam API key (never prefixed with `NEXT_PUBLIC_`).
- `MOCK_SARVAM` — `true` by default; set to `false` to enable live calls.
- `ACCESS_CODE` — required in the `x-access-code` request header on all Sarvam API routes.

## Screenshots (`360 px` mobile)

| Language & Voice | Home | Bill Result | Morning Check-in |
| :---: | :---: | :---: | :---: |
| ![Language and voice](docs/screenshots/01-language.png) | ![Home](docs/screenshots/02-home.png) | ![Bill result](docs/screenshots/06-bill-result.png) | ![Morning check-in](docs/screenshots/07-check-in.png) |

## Scripts
```bash
npm run dev
npm run lint
npm run build
```

## Next Version
The following planned features are intentionally left out of v1 to keep this release focused and verified:
- Family call reminders
- Evening recap
- Calendar (`.ics`) export

## Credits & Licences
- Icons: [Lucide](https://lucide.dev/) (`lucide-react`), ISC licence (see [`LICENSES/LUCIDE-ISC.txt`](LICENSES/LUCIDE-ISC.txt)).
- Fonts: Google [Noto Fonts](https://fonts.google.com/noto) (`Noto Sans`, `Noto Sans Devanagari`, `Noto Sans Oriya`, `Noto Sans Telugu`), SIL Open Font License 1.1 (see [`LICENSES/NOTO-OFL.txt`](LICENSES/NOTO-OFL.txt)).
