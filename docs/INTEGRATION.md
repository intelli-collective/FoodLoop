# Connect four branches safely

## Baseline

1. M1 creates one shared Git history from this starter. Commit the lockfile and original design ZIP once. All contributors start on the same commit. Follow [contribution rules](../CONTRIBUTING.md).
2. Each member runs `npm ci`, `npm run check` and their role route. Keep the app shell, default feature exports and `RoleProps` stable. The current code already connects all three roles.
3. Test future views against sample props in role-local tests. Import `initialBatch` and copy it for a fixture. Use a spy for `send` and check the intended command. Never enable an invented domain command in the real app.

## Merge sequence

| Step | Merge | Required evidence |
|---|---|---|
| A | M1 additive shared changes | New types, selectors, seed defaults and rejection tests. Existing route behavior stays green |
| B | Independent M2, M3, M4 UI PRs, in any order while backwards compatible | Owner tests, role handoff and screenshots. Rebase or merge latest main before rerunning checks |
| C | M1 activates the full path when consumers are ready | Walk estimate → reserve → hold → count → accept → release → scan → receive → impact. Keep seeded path repeatable |
| D | Role fixes and then cleanup | Remove obsolete API only after all callers migrate. Check old sessions reset or migrate safely |

M1 runs the full suite on each merged state. Merge sequentially. Use the reviewer pairs in [PLAN.md](PLAN.md). No last-minute merge of four disconnected applications.

## Example dependency

M2 needs an action for an unknown recipe. M2 records the guard and visual state in the donor handoff. M1 adds typed per-item declarations and a failing test for Resume bypass, then implements the guard. M2 can build a standalone hold panel during this change. Once the shared PR lands, M2 updates from main, connects the real action and proves the block survives reload. M4 confirms Go stays unavailable.

## Smoke test after each merge

Run `npm run check` then `npm run test:e2e`. Reset, choose 20 rolls as recipient, switch to volunteer and check wait, pause and resume as donor, release 50, scan both bags as volunteer, collect, then report a missing roll as recipient. Switch to donor and refresh. Expect 49 received, one unresolved, four retained, about 44 meal equivalents. Reset and repeat with full capacity. See [QA](QA.md).

If a guard, count or screen regresses, stop promoting builds. Record the failing branch, SHA and reproduction. The owner adds a regression test. If a quick fix is unsafe, revert the isolated PR through review, restore the last tested preview and rerun the crossing paths. Keep contract changes additive so reverting a role PR cannot break another role.
