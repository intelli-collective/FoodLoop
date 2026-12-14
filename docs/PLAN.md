# Four-person development plan

[Live checklist for all four workstreams](https://github.com/intelli-collective/FoodLoop/issues/40) · [Issue index](#github-issue-index)

**Goal** — Demonstrate one donation from the hotel's first estimate through kitchen approval, physical handover, receipt and impact. Each member can begin from the provided starter. Only the shared contract needs coordination.

## Ownership

Agree who takes each ID at kickoff. Each role owner has their own route, feature, tests, styles and handoff. The labels are assignments, with no assumed names.

| Owner | Exclusive edit paths | Initial milestone | Reviewer |
|---|---|---|---|
| [M1 • integration](team/M1.md) | `src/app`, `src/domain`, `src/scenarios`, `src/ui`, `src/main.tsx`, root configs, dependencies, scripts, CI, shared docs and cross-role tests | Preserve the seeded flow. Add a planning scenario and match selectors | M3 checks approvals, M2 checks guards |
| [M2 • donor](team/M2.md) | `src/features/donor`, `tests/donor`, `e2e/donor` | D2 count and per-item declaration, D3 pause and release | M4 checks dispatch |
| [M3 • recipient](team/M3.md) | `src/features/recipient`, `tests/recipient`, `e2e/recipient` | R2 capacity change and R3 reconciliation | M2 checks donor totals |
| [M4 • volunteer](team/M4.md) | `src/features/volunteer`, `tests/volunteer`, `e2e/volunteer` | V2 waiting, V3 dispatch, V4 two unique scans | M3 checks pickup to receipt |

Additionally each member owns `docs/team/M#.md` and their own `src/assets/<scope>/` and `src/i18n/<scope>/`. M1 owns the shared namespace. M1 maintains root tests, including `e2e/flow.spec.ts`, and coordinates all changes to the lockfile, global styles and shared types. Never make a second copy of shared app logic in a feature.

## Delivery plan for Monday 14 December 2026

**Target a 6 pm Colombo design freeze.** The final product for this round is the integrated, phone-ready frontend with simulated services and the [release materials](RELEASE.md). The official submission deadline recorded in the brief is 11:59 pm. Times below are targets. A missed check stays open.

Main at `f9694a4` includes the planning journey from PR #1. The S0–S2 implementation and shared workspace at `9d9cd65` need review and integration. The current shell still intercepts planning phases in `PlanningStep`. M1 must let each feature render its own boards as they land. The typed [commands](../src/domain/batch.ts) already include planning despite the older proposed-extension text in [the contract](CONTRACT.md).

| Colombo time | M1 · shared | M2 · hotel | M3 · kitchen | M4 · transport |
|---|---|---|---|---|
| Now–1 pm | Review shell, publish route and component boundaries, verify start screens | D1 layout and sample listing | R1 offer and R2 capacity fixtures, recruit testers | V1 offer and V2 waiting fixtures |
| 1–3 pm | Expose role entry points and shared guards, integrate first passes | Count, declarations, pause and release | Reservation, revised capacity and receipts | Hold, Go, scans, pickup and mission |
| 3–4:30 pm | Connect exception commands, check replay and first phone journey | Match variants, expired loads, record and impact | Disputes, backup collection, thanks and guest paths | Withdrawal, offline recovery, problems and rewards |
| 4:30–5:30 pm | Review accessible controls, compare Main and S0–S2 | History, profile and donor comparisons | SMS, empty states, profile and kitchen comparisons | Crew, profile and volunteer comparisons |
| 5:30–6 pm | Collect the four visual reviews and record the candidate SHA | Correct D board differences | Correct R board differences | Correct V board differences |
| 6–8 pm | Integrate fixes and rerun all release gates | Verify totals and assemble report evidence | Run both participant scenarios and retest fixes | Check rewards and rehearse narration |
| 8–9:30 pm | Verify authorized hosted build and evaluator README | Finish report and disclosures | Confirm evidence and limitations | Record and check final video |
| 9:30–11 pm | Verify folder and coordinate authorized submission | Review PDF | Check signed-out access | Check playback and timing |

Reserve 11–11:59 pm for access or submission recovery. Start recruitment, report outlines and rehearsal while engineering proceeds. Use the last tested build if a late regression threatens delivery. Log each outstanding difference and its issue before the freeze. Completing all variants by 6 pm is a stretch with three role interfaces still at starter level.

### Parallel work and handoffs

- Start from current main. Each role builds in its own feature with isolated sample props and a send spy. Use the existing reducer and selectors for production. M1 owns shared integration and keeps the seeded route usable throughout.
- Merge reviewed shared changes first, then compatible role PRs one at a time. Follow [integration](INTEGRATION.md). After each merge rerun the crossing path. M2 checks release guards, M3 checks quantities, M4 checks custody and M1 checks replay.
- At 3 pm prove listing → reserve → hold → count → approval → release → two distinct scans → receipt → impact on a phone. If this fails, pair on the first broken transition and defer P2 polish until the crossing path passes. Keep every board on the visual checklist.

### Visual sign-off

The [indexed ZIP](reference/SCREENS.md) defines the visual target. Main is the style reference. Reproduce each of the 62 interactive boards in its assigned role, including empty, failure and success variants. Match the actual layout, typography, icons, illustrations, color, spacing, hierarchy, copy, navigation and actions. Avoid extra workspace panels around a board. Use the [V5 corrections](reference/KNOWN_ISSUES.md) for contradictory data and unsafe navigation. Keep the archive and viewer runtime out of the bundle.

For each board record its ID, entry action or fixture, reference and app screenshots at 390 × 844, reviewer, build SHA and verdict. Document any justified variation for responsive reflow, truthfully labeled simulations or corrected logic. Check 320 and 360 px, short heights, 200% text, keyboard focus and a physical phone. Record visual approval and connected workflow results independently. A fixture can support visual review. Only a working user path passes integration.

## Priorities and dependencies

1. **P0** — protect a complete listing, explained simulated match, kitchen decision, valid transport, release, pickup and receipt. Keep the exception flow testable. Show inclusive controls and a working, explainable reward outcome. Recruit real testers immediately.
2. **P1** — add fallback collection, richer recognition, language coverage and remaining role-specific exceptions. Keep the brief's missions, points, badges, leaderboard and impact visible and tied to behavior. Disclose any partial coverage.
3. **P2** — profile editing, long histories, certificate and animation polish follow the full journey. Cut these first.

Use isolated fixtures for unpublished states. The role modules already mount in one shell. Ship small PRs after each checkpoint using [the integration plan](INTEGRATION.md). If the first phone checkpoint fails, keep the last working V5 version available privately, prioritize its critical fixes and protect usability testing time. Never promote a partial sandbox as the full entry.

## Coordination

Each owner appends a short note to their own handoff after each PR. Report the branch, behavior, test results, any requested contract and next action. At every checkpoint M1 reads only the four latest entries, posts the accepted contract in the repo and runs the shared journey. Pair the affected role owner with M1 on blockers. Avoid a shared edited status table.

## GitHub issue index

Workstream IDs describe scope. All tickets were opened unassigned. The last column lists prerequisites for completing each issue. Start visual work immediately against the indexed board and isolated fixtures. Times are Colombo targets for 14 December.

### M1 · Shared frontend and release

| GitHub | Target | Priority | Deliverable | V5 boards | Depends on |
|---|---|---|---|---|---|
| [#2](https://github.com/intelli-collective/FoodLoop/issues/2) | 1 pm | P0 | Review the product shell and match the V5 start boards | Main S0 S1 S2 | — |
| [#3](https://github.com/intelli-collective/FoodLoop/issues/3) | 1 pm | P0 | Let each role render its own planning screens | — | — |
| [#8](https://github.com/intelli-collective/FoodLoop/issues/8) | 3 pm | P0 | Protect revised loads and blocked declarations | — | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#16](https://github.com/intelli-collective/FoodLoop/issues/16) | 3 pm | P0 | Run the first integrated phone journey | — | [#2](https://github.com/intelli-collective/FoodLoop/issues/2), [#3](https://github.com/intelli-collective/FoodLoop/issues/3), [#4](https://github.com/intelli-collective/FoodLoop/issues/4), [#5](https://github.com/intelli-collective/FoodLoop/issues/5), [#6](https://github.com/intelli-collective/FoodLoop/issues/6), [#9](https://github.com/intelli-collective/FoodLoop/issues/9), [#10](https://github.com/intelli-collective/FoodLoop/issues/10), [#11](https://github.com/intelli-collective/FoodLoop/issues/11), [#12](https://github.com/intelli-collective/FoodLoop/issues/12), [#13](https://github.com/intelli-collective/FoodLoop/issues/13), [#14](https://github.com/intelli-collective/FoodLoop/issues/14), [#15](https://github.com/intelli-collective/FoodLoop/issues/15) |
| [#17](https://github.com/intelli-collective/FoodLoop/issues/17) | 4:30 pm | P1 | Add transport fallback, cancellation and retry rules | — | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#18](https://github.com/intelli-collective/FoodLoop/issues/18) | 4:30 pm | P0 | Support refusal, dispute follow-up and optional communication | — | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#28](https://github.com/intelli-collective/FoodLoop/issues/28) | 5:30 pm | P1 | Check shared language, accessibility and navigation | — | [#2](https://github.com/intelli-collective/FoodLoop/issues/2), [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#29](https://github.com/intelli-collective/FoodLoop/issues/29) | 5:30 pm | P0 | Compare all start boards with the ZIP | — | [#2](https://github.com/intelli-collective/FoodLoop/issues/2) |
| [#33](https://github.com/intelli-collective/FoodLoop/issues/33) | 6 pm | P0 | Freeze the reviewed V5 design candidate | — | [#16](https://github.com/intelli-collective/FoodLoop/issues/16), [#28](https://github.com/intelli-collective/FoodLoop/issues/28), [#29](https://github.com/intelli-collective/FoodLoop/issues/29), [#30](https://github.com/intelli-collective/FoodLoop/issues/30), [#31](https://github.com/intelli-collective/FoodLoop/issues/31), [#32](https://github.com/intelli-collective/FoodLoop/issues/32) |
| [#35](https://github.com/intelli-collective/FoodLoop/issues/35) | 8 pm | P0 | Verify the integrated release and preserve a rollback build | — | [#33](https://github.com/intelli-collective/FoodLoop/issues/33), [#34](https://github.com/intelli-collective/FoodLoop/issues/34) |
| [#37](https://github.com/intelli-collective/FoodLoop/issues/37) | 9:30 pm | P0 | Verify the hosted frontend and evaluator README | — | [#35](https://github.com/intelli-collective/FoodLoop/issues/35) |
| [#39](https://github.com/intelli-collective/FoodLoop/issues/39) | 11 pm | P0 | Validate the submission folder and record confirmation | — | [#36](https://github.com/intelli-collective/FoodLoop/issues/36), [#37](https://github.com/intelli-collective/FoodLoop/issues/37), [#38](https://github.com/intelli-collective/FoodLoop/issues/38) |

### M2 · Hotel and donor

| GitHub | Target | Priority | Deliverable | V5 boards | Depends on |
|---|---|---|---|---|---|
| [#4](https://github.com/intelli-collective/FoodLoop/issues/4) | 1 pm | P0 | Build Tonight, forecast and match explanations | D1 D1c D1b | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#9](https://github.com/intelli-collective/FoodLoop/issues/9) | 3 pm | P0 | Implement final count and both recipe records | D2 D2c D2d D2v D2b | [#3](https://github.com/intelli-collective/FoodLoop/issues/3), [#8](https://github.com/intelli-collective/FoodLoop/issues/8) |
| [#11](https://github.com/intelli-collective/FoodLoop/issues/11) | 3 pm | P0 | Build release, pause and dispatch confirmation | D3 D3c D3t | [#3](https://github.com/intelli-collective/FoodLoop/issues/3), [#8](https://github.com/intelli-collective/FoodLoop/issues/8) |
| [#14](https://github.com/intelli-collective/FoodLoop/issues/14) | 3 pm | P0 | Build donor record and estimated impact | D6 D4 | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#19](https://github.com/intelli-collective/FoodLoop/issues/19) | 4:30 pm | P1 | Complete both review variants and no-surplus path | D1r D1q D1n | [#4](https://github.com/intelli-collective/FoodLoop/issues/4) |
| [#20](https://github.com/intelli-collective/FoodLoop/issues/20) | 4:30 pm | P1 | Handle missing transport and expired handovers | D3b D3e | [#17](https://github.com/intelli-collective/FoodLoop/issues/17) |
| [#25](https://github.com/intelli-collective/FoodLoop/issues/25) | 5:30 pm | P2 | Complete hotel history and profile navigation | D5 D7 | [#14](https://github.com/intelli-collective/FoodLoop/issues/14) |
| [#30](https://github.com/intelli-collective/FoodLoop/issues/30) | 5:30 pm | P0 | Compare all donor boards with the ZIP | — | [#4](https://github.com/intelli-collective/FoodLoop/issues/4), [#9](https://github.com/intelli-collective/FoodLoop/issues/9), [#11](https://github.com/intelli-collective/FoodLoop/issues/11), [#14](https://github.com/intelli-collective/FoodLoop/issues/14), [#19](https://github.com/intelli-collective/FoodLoop/issues/19), [#20](https://github.com/intelli-collective/FoodLoop/issues/20), [#25](https://github.com/intelli-collective/FoodLoop/issues/25) |
| [#36](https://github.com/intelli-collective/FoodLoop/issues/36) | 9:30 pm | P0 | Prepare the five-page report and source disclosures | — | [#33](https://github.com/intelli-collective/FoodLoop/issues/33), [#34](https://github.com/intelli-collective/FoodLoop/issues/34) |

### M3 · Community kitchen

| GitHub | Target | Priority | Deliverable | V5 boards | Depends on |
|---|---|---|---|---|---|
| [#5](https://github.com/intelli-collective/FoodLoop/issues/5) | 1 pm | P0 | Build kitchen offer, receiving plan and decline | R1 R1c R0 | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#7](https://github.com/intelli-collective/FoodLoop/issues/7) | 1 pm | P0 | Prepare two usability scenarios and recruit participants | — | — |
| [#10](https://github.com/intelli-collective/FoodLoop/issues/10) | 3 pm | P0 | Connect reduced capacity, full approval and incoming load | R2 R2a R2k R2t | [#3](https://github.com/intelli-collective/FoodLoop/issues/3), [#8](https://github.com/intelli-collective/FoodLoop/issues/8) |
| [#13](https://github.com/intelli-collective/FoodLoop/issues/13) | 3 pm | P0 | Build receipt, mismatch and partial confirmation | R3 R3m R3n R3b | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#21](https://github.com/intelli-collective/FoodLoop/issues/21) | 4:30 pm | P1 | Build self-collection, awaiting and failed backup states | R2b R2w R2x | [#17](https://github.com/intelli-collective/FoodLoop/issues/17) |
| [#22](https://github.com/intelli-collective/FoodLoop/issues/22) | 4:30 pm | P0 | Build incident reporting, damaged bag and refusal | R3c R3d R3z | [#18](https://github.com/intelli-collective/FoodLoop/issues/18) |
| [#24](https://github.com/intelli-collective/FoodLoop/issues/24) | 5:30 pm | P1 | Connect optional thanks, SMS and guest notices | R3t R4 R5 R5s | [#18](https://github.com/intelli-collective/FoodLoop/issues/18) |
| [#26](https://github.com/intelli-collective/FoodLoop/issues/26) | 5:30 pm | P2 | Finish kitchen empty and profile views | R6 R7 | [#5](https://github.com/intelli-collective/FoodLoop/issues/5) |
| [#31](https://github.com/intelli-collective/FoodLoop/issues/31) | 5:30 pm | P0 | Compare all recipient boards with the ZIP | — | [#5](https://github.com/intelli-collective/FoodLoop/issues/5), [#10](https://github.com/intelli-collective/FoodLoop/issues/10), [#13](https://github.com/intelli-collective/FoodLoop/issues/13), [#21](https://github.com/intelli-collective/FoodLoop/issues/21), [#22](https://github.com/intelli-collective/FoodLoop/issues/22), [#24](https://github.com/intelli-collective/FoodLoop/issues/24), [#26](https://github.com/intelli-collective/FoodLoop/issues/26) |
| [#34](https://github.com/intelli-collective/FoodLoop/issues/34) | 8 pm | P0 | Run participant sessions and retest fixes | — | [#7](https://github.com/intelli-collective/FoodLoop/issues/7), [#16](https://github.com/intelli-collective/FoodLoop/issues/16) |

### M4 · Volunteer and transport

| GitHub | Target | Priority | Deliverable | V5 boards | Depends on |
|---|---|---|---|---|---|
| [#6](https://github.com/intelli-collective/FoodLoop/issues/6) | 1 pm | P0 | Build the route offer, updates and release wait | V1 V1b V2 V2r | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#12](https://github.com/intelli-collective/FoodLoop/issues/12) | 3 pm | P0 | Connect Go, two bag scans and custody | V3 V4 V4b V4c | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#15](https://github.com/intelli-collective/FoodLoop/issues/15) | 3 pm | P0 | Implement confirmed run recognition and reward rules | V5 V5b V7 | [#3](https://github.com/intelli-collective/FoodLoop/issues/3) |
| [#23](https://github.com/intelli-collective/FoodLoop/issues/23) | 4:30 pm | P1 | Handle offline retry, cancellation and pickup help | V2b V2c V4h | [#17](https://github.com/intelli-collective/FoodLoop/issues/17) |
| [#27](https://github.com/intelli-collective/FoodLoop/issues/27) | 5:30 pm | P1 | Complete crew comparison and volunteer profile | V6 V8 | [#15](https://github.com/intelli-collective/FoodLoop/issues/15) |
| [#32](https://github.com/intelli-collective/FoodLoop/issues/32) | 5:30 pm | P0 | Compare all volunteer boards with the ZIP | — | [#6](https://github.com/intelli-collective/FoodLoop/issues/6), [#12](https://github.com/intelli-collective/FoodLoop/issues/12), [#15](https://github.com/intelli-collective/FoodLoop/issues/15), [#23](https://github.com/intelli-collective/FoodLoop/issues/23), [#27](https://github.com/intelli-collective/FoodLoop/issues/27) |
| [#38](https://github.com/intelli-collective/FoodLoop/issues/38) | 9:30 pm | P0 | Record the final narrated walkthrough | — | [#34](https://github.com/intelli-collective/FoodLoop/issues/34), [#35](https://github.com/intelli-collective/FoodLoop/issues/35) |
