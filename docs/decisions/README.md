# Decision log

Accepted for the starter on 14 December 2026. These are engineering choices that can change through review.

| ID | Decision | Reason and trade-off | Revisit when |
|---|---|---|---|
| 001 | Use the V5 export as a read-only reference and build React views | One workflow can drive all variants. Manual porting takes time | If the complete coded journey is unstable at the phone checkpoint, retain the tested fallback |
| 002 | Use Vite, strict TypeScript, npm lockfile and CSS Modules in one package | Small setup and isolated role styles. Shared versions need one owner | If independent deployable applications become necessary |
| 003 | Use one reducer and pass RoleProps to mounted roles | Guards and totals stay shared. Features cannot silently change the other roles | If deeply nested consumers justify context, keep domain actions intact |
| 004 | Use hash navigation and a replayable session log | Works in one reviewer tab and supports refresh. No server authority or cross-device updates | Before live user testing across devices or changes to event semantics |
| 005 | Use deterministic simulated inputs | Repeatable and explainable. Cannot establish real-world impact | Before any operational pilot |
| 006 | Use short feature branches, small reviewed PRs and one integration owner | Limits merge conflicts. Shared work can bottleneck, so add interfaces first | If shared changes repeatedly block owners |
| 007 | Compute impact from confirmed accepted quantities and count a confirmed transport once | Prevents inflated numbers and incentives to hide disputes. Credits are illustrative | When validating dispute and credit policy with stakeholders |
| 008 | Include the unchanged V5 ZIP once in internal docs | Agents can inspect exact source boards. Repo gains a binary file | If the repo becomes public, review permissions and move restricted assets out before sharing |

## Proposing another decision

M1 adds a numbered entry or separate Markdown file. Record date, owner, status, problem, options, choice, trade-offs, migration steps and affected tests. Mark a replaced decision as superseded and link its successor. Capture provisional requests in the requesting member's handoff.
