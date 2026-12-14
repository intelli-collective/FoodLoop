# Design implementation

Use [the V5 screen index](reference/SCREENS.md) for visual references. Apply [known corrections](reference/KNOWN_ISSUES.md) before recreating an interaction. The app is the V5 design built as a full-screen mobile web app.

## Shared rules

- Design for the reference 390 × 844 canvas and keep everything reachable at 320 and 360 px. Use normal scrolling, safe-area padding and flexible content. Never crop the last action to match a screenshot.
- M1 maintains [global tokens](../src/ui/base.css), the [shared screen kit](../src/ui/kit.tsx) and [icons](../src/ui/icons.tsx). Build screens from these before adding role styles. Use forest #0B3D2E for primary actions, ink #0F1A15, ground #F3F2EE, mint for positive states, amber or peach for caution. Signal orange needs a contrast check before use for text. Always include an explicit status label.
- Geist and Geist Mono (OFL-1.1) are bundled from Fontsource with system fallbacks. Other scripts fall back to system fonts, so check script support before adding translations. Use relative type sizes and check 200% zoom.
- Follow the V5 spacing: 20 px screen padding, 14 px grouping gap, 20 px card radius, 24 px banner radius and 54 px primary buttons. Rows must wrap, not widen the screen, at 200% text. Keep one clear next action. Include visible Back, decline, help or reporting where appropriate.
- Use native controls, logical headings and focus order, visible focus, accessible names, status announcements and no color-only indicators. Label the affected item and recovery action. Preserve translated strings across role changes where supported.
- Present kitchen choices privately. No public decline count, leaderboard for recipients or names of people receiving meals. Clearly mark simulations, estimates and pending states. Offer a neutral exit from every exception.
- Compare a screenshot with the target board and add differences to the PR. Check hierarchy, wording, totals, timestamps, icons, hit areas, loading, empty, paused, unavailable and completed states.

## View families

These IDs come from the uploaded V5 filenames. The separate Main cover is a style reference. Reuse layout, tokens, food illustrations and map assets. Remove the design viewer’s support scripts, fixed clipped containers and hard-coded navigation when porting to application components. Build components for the following families.

| View family | V5 reference boards | Delivery |
|---|---|---|
| Guide, welcome, role selection | S0 S1 S2 | Core. Include reset and a separate unassisted start without revealing the answer. |
| Donor planning, forecast and alternatives | D1 D1b D1c D1n D1q D1r | Core forecast and match. Review and no-surplus variants follow. |
| Count and recipe declarations | D2 D2b D2c D2d D2v | Core. Use one item review with two records and an unknown-state hold. |
| Release, pause, queue and fallback | D3 D3b D3c D3e D3t | Core release and pause. Preserve the alternate transport outcome. |
| Impact, history, record and donor profile | D4 D5 D6 D7 | Core record and impact. History and profile can be compact. |
| Offer, decline and receiving plan | R0 R1 R1c | Core. Give each backup a working choice. |
| Capacity, alternatives and incoming delivery | R2 R2a R2k R2t | Core. Revised acceptance must visibly update the other roles. |
| Self-collection and failed backup | R2b R2w R2x | Exception. Clear pending or undonated state. |
| Receipt, thanks, incident, mismatch and refusal | R3 R3b R3c R3d R3m R3n R3t R3z | Core. Derive variations from one receipt model. |
| Basic phone, guest communication and recipient profile | R4 R5 R5s R6 R7 | Keep readable SMS and guest dignity. Defer nonessential profile actions. |
| Volunteer offer and updates | V1 V1b | Core hold and decline. Show finish time and carrying assumptions before commitment. |
| Waiting, revision, offline and cancelled | V2 V2b V2c V2r | Core. Use phase-specific text in a shared status view. |
| Directions, scan, help and transport | V3 V4 V4b V4c V4h | Core. Use local route artwork and an explicit simulated second scan. |
| Rewards, rule explanations, crew and profile | V5 V5b V6 V7 V8 | Core reward, mission, badges and crew comparison. Defer certificate and profile editing. |
