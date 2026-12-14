# FoodLoop — Round 2 Product, Design & Verification Report

**Team:** Intelli Coders · **Track:** NEXUS 2026 UI/UX Round 2 · **Date:** 14 December 2026

---

## 1. Problem & Validation

Hotels frequently finish evening service with edible bakery surplus whose exact quantity is unknown until closing, while community kitchens need predictable portions without pressure to accept excess food, and volunteer drivers need reliable pickup windows without travelling early.

### Cross-Role Validation Since Round 1
- **Donor (Nuwan · Harbourline Hotel):** Needs early forecast visibility (`D1`) without committing uncounted stock, plus strict recipe/allergen gates (`D2`–`D2b`) so unverified items cannot be released.
- **Recipient (Mrs Kamala · Temple Community Kitchen):** Must be able to reserve up to the forecast ceiling (`R1`), reduce accepted quantity at final count (`R2`–`R2a`, e.g., 24 → 20 rolls), or decline privately (`R0`) without public scores or leaderboards.
- **Volunteer (Sanduni · Crew UoM):** Must hold a route tentatively (`V1`–`V2`), wait until donor release (`D3`/`V3`), and confirm custody via two distinct bag scans (`214-1`, `214-2` in `V4`) before pickup.
- **V5 Design Review Findings ([KNOWN_ISSUES.md](reference/KNOWN_ISSUES.md)):** Identified three P0 defects in the static V5 prototype—`P0-1` (unknown recipe hold bypassed via Back/Pause/Resume), `P0-2` (partial 49-item receipt showing 50/0 on donor impact), and `P0-3` (pre-receipt future outcomes visible in Impact/History/Guest notice)—alongside 10 high-value fixes. Automated tests verify these fixes in code; **observed human usability sessions** ([SESSION.md](qa/SESSION.md)) remain open and are not substituted by automated checks.

---

## 2. Solution & Design

### Core Workflow & State Machine
`estimate` (35–55 forecast & match) → `offered` (kitchen offer) → `reserved` (kitchen reserves up to 55) → `holdRoute` (volunteer holds route) → `count` (30 pastries, 24 rolls + 2/2 recipe declarations) → `review` (kitchen approves 50 or 54, or declines) → `ready` (donor checks guards & releases) → `released` (2 unique bag scans + pickup) → `carrying` → `received` (reconciled accepted vs unresolved) → `impact`.

### Design System, Accessibility, Language & Dignity
- **Visual System ([DESIGN.md](DESIGN.md)):** 390×844 reference canvas verified without horizontal overflow at **320 px**, **360 px**, **390 px**, and **200% text scaling**. Tokens: forest `#0B3D2E`, ink `#0F1A15`, ground `#F3F2EE`, mint `#E0EEE5`, amber `#FAF0DA`, peach `#FAE8DB`; 12 px grouping gap, 20 px panel padding, 22 px radius, ≥ 52 px button height, visible focus outlines (`#A8450F` / `#E26B22`), and explicit text status labels (no color-only indicators).
- **Dignity & Privacy:** Kitchen decline counts and capacity reductions are private; no recipient leaderboards or beneficiary names appear. Impact reports *estimated meal equivalents* (`accepted × 0.9` rounded) and *kg not binned* (`accepted × 0.08`), never "people fed." Optional recipient thanks are decoupled from service.
- **Language:** Unsupported language claims from the V5 cover were removed per [KNOWN_ISSUES.md](reference/KNOWN_ISSUES.md); the current pilot is English-only until fluent-reviewed Sinhala/Tamil paths are completed.

---

## 3. AI / Matching & Gamification

- **Deterministic Rule-Based Simulation (No Trained Model):**
  - *Forecast (`forecastSurplus` in [planning.ts](../src/domain/planning.ts)):* Uses six sample Tuesday counts `[36, 44, 38, 47, 35, 46]` (mean `41`), `+4` assumed banquet adjustment, and `±10` spread → `35–55` items. Staff count at 9:40 pm always overrides the estimate.
  - *Matching (`matchCandidates`):* Checks dietary fit, capacity at forecast high (`55`), receiving window (`opensAt`–`closesAt`), and transport availability, then ranks eligible kitchens by `fairTurn` and `detourMinutes`. Explicitly excludes **Seaside Kitchen** (`10:40 pm` arrival > `10:30 pm` close) and selects **Temple Community Kitchen** (`10:45 pm` arrival within `10:15–11:00 pm`). Past refusals and game scores are never used.
- **Gamification & Incentives:** Mission progress (`5/8` → `6/8`) advances once per confirmed delivery via [selectors.ts](../src/domain/selectors.ts). Speed, quantity, thanks, and problem reporting are excluded from incentives to avoid rushing pickups or hiding disputes.
- **Limitations & Risks:** Single-tab `sessionStorage` (`foodloop:v1:214`) with synthetic data; no server-side validation, authentication, or cross-device sync.

---

## 4. Prototype & Testing

- **Architecture ([CONTRACT.md](CONTRACT.md)):** React 19, strict TypeScript, Vite, and CSS Modules. One shared reducer ([transition.ts](../src/domain/transition.ts)) and [selectors.ts](../src/domain/selectors.ts) govern all three role views via `RoleProps`, preventing duplicate business state or invalid phase jumps.
- **Verified Fixes:**
  - `P0-1`: `unknown` recipe declarations block `submitCount` and `release` across Back, Pause/Resume, and reload.
  - `P0-2`: `missingRoll` outcome persists `49` accepted, `1` unresolved, `4` retained, `≈ 44` meal equivalents, and `3.92 kg` across all roles.
  - `P0-3`: Pre-receipt History (`D5`) and Impact (`D4`) never reveal future outcomes or unsolicited thanks.
- **Automated Checks:** `npm run check` (`check:docs` across docs & 62 V5 board mappings, Vitest unit suites, `tsc --noEmit`, `vite build`) and Playwright E2E (`e2e/` across 320, 360, 390 px, keyboard navigation, and 200% text scaling) pass on the candidate.
- **Limitations:** Pre-count shell routing still uses `PlanningStep` fallback in `App.tsx` for some phases; human participant sessions ([SESSION.md](qa/SESSION.md)) remain to be conducted on a physical phone.

---

## 5. Feasibility, Impact & KPIs

| KPI | Baseline | Target | Assumptions & Measurement |
|---|---|---|---|
| **Edible surplus recovery rate** | 0% tracked | ≥ 85% of counted surplus | Measured as `received / counted` (`49/54 = 90.7%` or `50/54 = 92.6%` in Batch #214), assuming `8:00 am` cold-chain cutoff. |
| **Safety & guard compliance** | 0% enforced | 100% verified before release | Enforced by `canSubmitCount` & `canRelease` (2/2 recipe records + valid transport + window fit). |
| **Cross-role reconciliation** | Manual / ad hoc | 100% state agreement | Single shared `Batch` ledger ensures donor, volunteer, and kitchen see identical accepted/unresolved counts. |

**Rollout Path:** (1) Single-hotel pilot with 2–3 nearby kitchens and university volunteer crew; (2) backend API, authentication, and multi-device sync; (3) fluent-reviewed Sinhala & Tamil localization.

---

## 6. Disclosures & References ([SOURCES.md](SOURCES.md))

- **Organizer & Team Inputs:** NEXUS 2026 UI/UX Round 1 problem statement & Round 2 brief; Intelli Coders Round 1 proposal, Round 2 draft, and handover; [FoodLoop-V5.zip](reference/FoodLoop-V5.zip) (SHA-256 `b0ff69735314775eebef2b89f030af8ffac5b9f93f6dd3283e1600e362ae0973`) and Revision 5 review.
- **Software & Libraries:** React 19.2, React DOM 19.2, Vite 7.3, TypeScript 5.9, Vitest 4.0, Playwright 1.57 (exact versions in [package.json](../package.json) and [package-lock.json](../package-lock.json)). Inline SVG icons and food/bag illustrations were ported from the project's V5 reference boards.
- **AI Tooling:** OpenAI ChatGPT / Codex assisted with starter architecture, tests, and documentation; Antigravity coding agent (Gemini) assisted with M2 donor implementation, V5 board verification, and report drafting, reviewed and verified by the team against repo tests.
- **Member Contributions ([PLAN.md](PLAN.md)):** M1 (shell, domain reducer, planning API, integration & root tests), M2 (donor `D1`–`D7` views, donor tests, V5 board comparison & report), M3 (recipient views & tests), M4 (volunteer views & tests).
- **Privacy:** All names, hotel/kitchen/crew profiles, counts, and timestamps in Batch #214 are fictional sample data. No participant identities, private keys, or raw study logs are included.
