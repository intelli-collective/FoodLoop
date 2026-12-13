# Four-person development plan

**Goal** — Demonstrate one donation from the hotel's first estimate through kitchen approval, physical handover, receipt and impact. Each member can begin from the provided starter. Only the shared contract needs coordination.

## Ownership

Agree who takes each ID at kickoff. Each role owner has their own route, feature, tests, styles and handoff. The labels are assignments, with no assumed names.

| Owner | Exclusive edit paths | First deliverable | Reviewer |
|---|---|---|---|
| [M1 • integration](team/M1.md) | `src/app`, `src/domain`, `src/scenarios`, `src/ui`, `src/main.tsx`, root configs, dependencies, scripts, CI, shared docs and cross-role tests | Preserve the seeded flow. Add a planning scenario and match selectors | M3 checks approvals, M2 checks guards |
| [M2 • donor](team/M2.md) | `src/features/donor`, `tests/donor`, `e2e/donor` | D2 count and per-item declaration, D3 pause and release | M4 checks dispatch |
| [M3 • recipient](team/M3.md) | `src/features/recipient`, `tests/recipient`, `e2e/recipient` | R2 capacity change and R3 reconciliation | M2 checks donor totals |
| [M4 • volunteer](team/M4.md) | `src/features/volunteer`, `tests/volunteer`, `e2e/volunteer` | V2 waiting, V3 dispatch, V4 two unique scans | M3 checks pickup to receipt |

Additionally each member owns `docs/team/M#.md` and their own `src/assets/<scope>/` and `src/i18n/<scope>/`. M1 owns the shared namespace. M1 maintains root tests, including `e2e/flow.spec.ts`, and coordinates all changes to the lockfile, global styles and shared types. Never make a second copy of shared app logic in a feature.

## Work in parallel

These are proposed checkpoints from kickoff. Adjust to remaining time. Reserve the last two hours for evidence, recording, publishing and signed-out checks. The brief sets the deadline at 11:59 pm on 14 December 2026, planned here in Colombo time.

| Checkpoint | M1 | M2 | M3 | M4 | Exit test |
|---|---|---|---|---|---|
| First 15 min | Create one baseline and agree contract | Run donor route | Run kitchen route | Run driver route | Everyone reproduces the starter and creates one branch |
| By 90 min | Prepare additive planning API, guide and shared tokens | Port count and hold states | Port capacity and receipt choices | Port wait and pickup states | All role PRs work on current seed. Test reduced load on a phone |
| Next integration | Wire estimate, match, offer and active transport | Connect listing, declarations and release | Connect reservation, reduction and receipt | Connect hold, pickup and progress | Full listing through receipt works after role switches and refresh |
| Exception pass | Run joint suite and check reset, history and impact | Reproduce unknown recipe and invalid release | Test missing roll and damaged bag | Test repeated scan, withdrawal and offline recovery | Reduced receipt agrees everywhere. No forward jumps |
| Evidence and freeze | Prepare stable preview and release README | Gather donor evidence and source list | Coordinate two usability scenarios and retests | Record walkthrough and check reward consistency | Checks pass, findings fixed or disclosed, final assets agree |

## Priorities and dependencies

1. **P0** — protect a complete listing, explained simulated match, kitchen decision, valid transport, release, pickup and receipt. Keep the exception flow testable. Show inclusive controls and a working, explainable reward outcome. Recruit real testers immediately.
2. **P1** — add fallback collection, richer recognition, language coverage and remaining role-specific exceptions. Keep the brief's missions, points, badges, leaderboard and impact visible and tied to behavior. Disclose any partial coverage.
3. **P2** — profile editing, long histories, certificate and animation polish follow the full journey. Cut these first.

Use isolated fixtures for unpublished states. The role modules already mount in one shell. Ship small PRs after each checkpoint using [the integration plan](INTEGRATION.md). If the first phone checkpoint fails, keep the last working V5 version available privately, prioritize its critical fixes and protect usability testing time. Never promote a partial sandbox as the full entry.

## Coordination

Each owner appends a short note to their own handoff after each PR. Report the branch, behavior, test results, any requested contract and next action. At every checkpoint M1 reads only the four latest entries, posts the accepted contract in the repo and runs the shared journey. Pair the affected role owner with M1 on blockers. Avoid a shared edited status table.
