# Changelog

- **Step 0 & Step 1**: Verified `sarvamai@1.1.25` models, languages, voices, and endpoints from docs; finalized implementation plan and got approval.
- **Step 2**: Scaffolded minimal Next.js App Router + TypeScript app, server-only Sarvam client with mock mode ON by default, `ACCESS_CODE` guard, input validation, Vercel-safe cost logger, and validated API routes.
- **Step 3**: Built 7 core screens + inline states in plain CSS with design tokens, device-local compressed storage (15-day bill purge), pre-upload blur/darkness check, placeholder voice samples, and 2 reduced-motion-safe GSAP animations.
- **Polish & Hardening**: Fixed sample fallback due-date leak, resolved F8/F9/F10/F13 on Home, documented Next Version features in `README.md`, and added in-memory per-IP rate limiting (`429`) to all 4 `/api/*` routes.
