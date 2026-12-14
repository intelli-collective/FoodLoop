# Architecture and shared interface

## What runs today

One Vite application mounts one role at a time. [App.tsx](../src/app/App.tsx) translates a hash into a feature and attaches the actor and current batch revision. [session.ts](../src/app/session.ts) sends each action to [transition.ts](../src/domain/transition.ts). Successful actions append to a session log. [selectors.ts](../src/domain/selectors.ts) derives the values for every role. The domain has no React or browser dependency.

Each `src/features/<role>/index.tsx` has a default component export. Features import domain types/selectors and shared UI. The shell alone imports features. Features never import sibling features, session persistence or the app shell. Add role-specific components and *.module.css locally.

```tsx
import type { RoleProps } from '../../domain/batch'
import { canRelease } from '../../domain/selectors'

export default function Donor({ batch, send }: RoleProps) {
  return <button disabled={!canRelease(batch)}
    onClick={() => send({ type: 'release' })}>Release batch</button>
}
```

A role can export `ownedPhases` alongside its existing default component:

```tsx
import type { Phase } from '../../domain/batch'

export const ownedPhases = ['offered', 'review'] as const satisfies readonly Phase[]
```

List only the phases the role fully renders. The component receives the current `batch` and `send` through `RoleProps`. For an owned phase, the feature supplies the board heading, status and any board-specific navigation. Give its main heading `id="screen-title"` and `tabIndex={-1}` so the shell can focus it on role entry. The shell keeps the role switcher, guide, reset and optional guided links. Unclaimed planning phases use the shared planning screens. Other unclaimed phases use the existing default component and shared overview.

This minimal example illustrates the boundary. Show users the blocking reason in the actual UI. [batch.ts](../src/domain/batch.ts) is the authoritative type definition. Keep unsubmitted form input local. Persist accepted quantities and workflow events only through the shared API.

## Planning commands

The guided and unassisted scenarios start at `estimate`. `batch.planning` carries the fictional inputs for `summarizePlanning`. Planning commands preserve revision 1 in the sample. The shell attaches the selected role and current revision to every deliberate command.

| Sender | Command | Guard and result |
|---|---|---|
| Donor | `listOffer` with `candidateId` | Eligible candidate in estimate. Moves to offered and creates `offerId`. |
| Recipient | `reserve` with `offerId` | Current offer in offered. Moves to reserved. |
| Volunteer | `holdRoute` with `offerId` | Current offer in reserved without a hold. Sets `assignmentId` and keeps the reserved phase. |
| Donor | `confirmCount` with `counted` | Reserved with a hold. Accepts safe integer quantities with at least 24 rolls. Moves to count with both declarations pending. |
| Donor | `declare` with `item` and `status` | Count phase. Sets one declaration to verified or unknown. |
| Donor | `submitCount` | Count phase with both declarations verified. Moves to review. |
| Recipient | `decline` | Offered, reserved or review. Moves to declined and clears an existing planning hold. |

Approval still accepts only 20 or 24 rolls. For a planning batch it binds the held assignment to the new approval revision through `loadRevision`.

## Command table for batch 214

The [seed](../src/scenarios/initial.ts) starts at `review`, revision 1, with 30 pastries and 24 rolls, verification, volunteer assignment and time fit set to true. These are scenario assumptions. The seed omits the pre-count screens.

| Sender | Command | Allowed when | Result |
|---|---|---|---|
| Recipient | `{type:'approve', rolls:20}` or 24 | Review, verified, enough rolls | Ready, approved 50 or 54, revision increases by one |
| Recipient | `{type:'decline'}` | Review | Declined, no release |
| Donor | `{type:'pause'}` | Count, review or ready | Same phase, other commands blocked |
| Donor | `{type:'resume'}` | Paused | Same phase and checks restored |
| Donor | `{type:'release'}` | Ready, approved quantity fits, verified, assigned and window fits. Planning assignments must match the current revision. | Released |
| Volunteer | `{type:'scan', id:'214-1'}` or `214-2` | Released and bag ID unseen | Adds one unique scan |
| Volunteer | `{type:'pickup'}` | Released, both expected bags scanned | Carrying |
| Recipient | `{type:'receive', outcome:'all'}` or `missingRoll`, `damagedRolls` | Carrying with approval | Received, records accepted item counts once |

Wrong actor, stale revision, duplicate or out-of-order inputs leave the state unchanged. Revision denotes the approved load version, not an event counter. Reset is a shell action. There is currently no reopening a declined or received batch except Reset demo.

## Derived data and storage

- `total` sums items. `summary` returns approved, retained, received, unresolved, meals, kilograms and mission. Check `batch.approved` before showing an approved number. No receipt means unknown impact. Separate retained stock from disputed items.
- For 50 approved, outcomes yield 50/0, 49/1 or 30/20 accepted/unresolved. For 54 the corresponding results are 54/0, 53/1 and 30/24. One confirmed receipt changes demo mission progress from 5/8 to 6/8.
- `sessionStorage` key `foodloop:v1:214` contains the action log for one tab. Seeded sessions retain the original action-array format. Guided and unassisted sessions store the scenario and its action array. Replay uses the corresponding initial batch and resets invalid logs to that initial batch. A failed save displays a warning. No cross-device sync, account security or server validation is provided.
- Navigation, role changes, refresh and mount never send business commands. Only explicit decisions may advance a batch.

## Proposed extensions • M1 owns implementation

Keep the seeded scenario for regression tests. Support material count corrections that invalidate approval and release and invalidate obsolete transport. Handle loss of connectivity, backup collection, refusal, dispute follow-up and guest service as separate events. Revisit storage versioning when replay semantics change.

Request a contract change with current phase, sender, proposed input, guards, expected next phase, invalid example, impacted owners and tests. See [integration](INTEGRATION.md).
