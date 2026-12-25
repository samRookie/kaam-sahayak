# DESIGN.md — Kaam Sahayak

## Principles
- **Voice-first, low-literacy friendly:** One main action per screen. Short sentences, respectful phrasing, no jargon, no hero illustrations on the first screen.
- **Calm and clear:** Generous touch targets, high contrast, zero clutter, zero guilt on missed check-ins.
- **Offline-safe assets:** Bundle Noto Sans `.woff2` fonts locally (Devanagari, Odia, Telugu, Latin). No external font servers or CDNs.
- **Styling stack:** Plain CSS with design tokens; no component library for v1 (no Tailwind CSS, shadcn/ui, or Radix).

## Colour Palette & Verified WCAG AA Contrast

| Token | Hex | Role | Verified Contrast |
| --- | --- | --- | --- |
| `--bg-cream` | `#FBF5E9` | Page & card surface | — |
| `--text-earth` | `#2E1F12` | Primary body & heading text | **14.64:1** on `#FBF5E9` (PASS AA) |
| `--primary-leaf` | `#2F6B3A` | Primary actions & Done state | **6.39:1** white text / **5.89:1** cream text (PASS AA) |
| `--secondary-indigo` | `#2B3A6B` | Secondary actions, replay & voice | **10.94:1** white text / **10.07:1** cream text (PASS AA) |
| `--accent-turmeric` | `#C98A1B` | Large highlight fills/borders **only** | **5.40:1** with `#2E1F12` text (PASS AA) |
| `--accent-turmeric-text` | `#8F5F0D` | Adjusted dark turmeric for text on cream | **5.08:1** (`5.0751:1`) on `#FBF5E9` (PASS AA; `L=0.1405` vs `L=0.9170`. Raw `#C98A1B` on `#FBF5E9` fails at `2.71:1`) |
| `--danger-terracotta` | `#B5482A` | Overdue bills & destructive confirm **only** | **5.35:1** white text / **4.93:1** on cream (PASS AA) |

> **Adjustment note:** `#C98A1B` must never be used as text on `#FBF5E9` (`2.71:1` fails AA). Use `#2E1F12` text on a `#C98A1B` fill (`5.40:1`), or `#8F5F0D` for text on `#FBF5E9` (`5.08:1`, exact `5.0751:1`).

## Typography
- **Exact local bundled font family names (SIL OFL 1.1, see `LICENSES/NOTO-OFL.txt`):**
  - `Noto Sans` (Latin / `en-IN`)
  - `Noto Sans Devanagari` (`hi-IN`, `mr-IN`)
  - `Noto Sans Oriya` (`od-IN` — canonical Google Fonts family name)
  - `Noto Sans Telugu` (`te-IN`)
- **CSS stack:** `"Noto Sans", "Noto Sans Devanagari", "Noto Sans Oriya", "Noto Sans Telugu", system-ui, sans-serif`
- **v1 language set:** 5 languages (`hi-IN`, `mr-IN`, `od-IN`, `te-IN`, `en-IN`). Malayalam (`ml-IN`) voice support is **pending check** and excluded until confirmed.
- **Body size:** Minimum `18 px`, line-height `1.5`.
- **Bill values (amount / due date):** `28 px–32 px` bold for rapid scanning.
- **Font scaling:** Must remain readable and unclipped at 360 px width with large system font scale.

## Sizing & Controls
- **Primary mic button:** At least `96 × 96 px` circular button, centered on Home.
- **Standard buttons:** At least `56 px` tall with rounded edges, clear focus ring, icon + short label in the chosen language.
- **Replay button:** Present on every spoken prompt.
- **Icons:** Lucide (`lucide-react`, ISC licence). Include licence file and credit in `README.md`.

## Layout & Spacing
- Single-column mobile layout constrained to `max-width: 480 px`, centered, designed first for `360 px`.
- Comfortable padding (`16–20 px`), generous vertical rhythm (`12–20 px` between cards/actions).
- No welcome illustration or hero image on the first screen.

## Motion (Strict)
- **Only two animations** (using `gsap` / `@gsap/react`), each wrapped in `gsap.matchMedia()` so `prefers-reduced-motion: reduce` shows zero animation:
  1. Task card moving to **Done**.
  2. **Morning check-in** card appearing.
- **Nothing else animates.** No fade-ins, bounces, or distracting transitions anywhere else.

## Accessibility & Error Handling
- Every interactive control is keyboard reachable with an accessible label.
- Errors show **one plain sentence + simple icon**, with an option to hear it spoken aloud.
- Destructive actions show one plain confirmation screen/state with a clear **"Keep it"** button.
