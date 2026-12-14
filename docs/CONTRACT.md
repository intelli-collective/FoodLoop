# Architecture and shared interface

## What runs today

One Vite application shows one screen at a time. [App.tsx](../src/app/App.tsx) renders the start screens or one role feature from the hash and attaches the actor and current batch revision. [session.ts](../src/app/session.ts) sends each action to [transition.ts](../src/domain/transition.ts). Successful actions append to a session log. [selectors.ts](../src/domain/selectors.ts) derives the values for every role. The domain has no React or browser dependency.

Each `src/features/<role>/index.tsx` has a default component export that takes `RoleProps` and chooses the screen from the batch and the address. Features import domain types/selectors and shared UI. The shell alone imports features. Features never import sibling features, session persistence or the app shell.

```tsx
import type { RoleProps } from '../../domain/batch'
import { canRelease } from '../../domain/selectors'

export default function Donor({ batch, send }: RoleProps) {
  return <button disabled={!canRelease(batch)}
    onClick={() => send({ type: 'release' })}>Release batch</button>
}
```

Secondary screens use `#/role/view` through [useView](../src/ui/nav.ts), for example `#/recipient/sms` or `#/donor/history`. An address only chooses what to read. A view that depends on a batch state has to check that state. Each screen gives its main heading `id="screen-title"` and `tabIndex={-1}`; the shell focuses it when the screen changes. [Screen](../src/ui/kit.tsx) supplies the scrolling area, the action area and the role's bottom navigation.

This minimal example illustrates the boundary. Show users the blocking reason in the actual UI. [batch.ts](../src/domain/batch.ts) is the authoritative type definition. Keep unsubmitted form input local. Persist accepted quantities and workflow events only through the shared API.

A new visit starts a guided session at the 5 pm estimate. The reviewer guide's exception links ([guide.ts](../src/app/guide.ts)) replay legal commands from the start, so they replace the current session and cannot reach a state the guards forbid. **Start tonight over** on the test user screen resets it. **Try it yourself** uses the `unassisted` session: the same rules, with a user switcher instead of the DEMO handoffs. The shell passes mode, restart and exit through [shell.ts](../src/ui/shell.ts), never batch state. Back uses browser history ([nav.ts](../src/ui/nav.ts)) and each screen's address is only a fallback.

`receive` with outcome `missingRoll` may carry `accepted`, the kitchen's own count. It must be whole numbers, at least one item, no more than was sent and not the full load. SMS mode is a preview only; no text is sent.

The donor count screen sends the entered quantities with `confirmCount`, limited to the 30 pastries and 25 rolls the kitchen reserved. **Correct the count** (`#/donor/correct`) sends `reviseCount` for a planned batch before release.

## Planning commands

The guided and unassisted scenarios start at `estimate`. `batch.planning` carries the fictional inputs for `summarizePlanning`. Planning commands preserve revision 1 in the sample. The shell attaches the selected role and current revision to every deliberate command.

| Sender | Command | Guard and result |
|---|---|---|
| Donor | `listOffer` with `candidateId` | Eligible candidate in estimate. Moves to offered and creates `offerId`. |
| Recipient | `reserve` with `offerId` | Current offer in offered. Moves to reserved. |
| Volunteer | `holdRoute` with `offerId` | Current offer in reserved or count without a hold. Sets `assignmentId` for the current revision and preserves the phase. |
| Donor | `confirmCount` with `counted` | Reserved with a hold. Accepts safe integer quantities with at least one roll and a nonnegative pastry count. The combined quantity must also be a safe integer. Moves to count with both declarations pending. |
| Donor | `reviseCount` with `counted` | Planned batch in count, review or ready. A changed valid count starts a new revision, returns to count and clears approval, declarations and assignment. |
| Donor | `markAllergens` with `item`, `contains` and `may` | Estimate, offered, reserved or count, while not paused. Replaces the sample allergen record for that food and sets its declaration back to pending. Rejects unknown or repeated allergens. Read the result with `allergensOf` and `loadAllergens`. |
| Donor | `declare` with `item` and `status` | Count phase. Sets one declaration to verified or unknown. |
| Donor | `submitCount` | Count phase with both declarations verified and a current volunteer hold. Moves to review. |
| Recipient | `decline` | Offered, reserved or review. Moves to declined and clears an existing planning hold. |

Approval accepts any whole number of rolls from one through the confirmed roll count. For a planning batch, the approved total also has to fit the selected kitchen capacity. Role screens can use `canApprove(batch, rolls)` to validate a choice. Approval binds the held assignment to the new approval revision through `loadRevision`. The recipient screen offers all of the count or four rolls fewer.

## Command table for batch 214

The [seed](../src/scenarios/initial.ts) starts at `review`, revision 1, with 30 pastries and 24 rolls, verification, volunteer assignment and time fit set to true. These are scenario assumptions. Tests and older saved sessions use this seed. The app no longer starts from it.

| Sender | Command | Allowed when | Result |
|---|---|---|---|
| Recipient | `approve` with `rolls` | Review, verified, valid quantity and kitchen capacity for a planned batch | Ready, approved load recorded and revision increases by one |
| Recipient | `{type:'decline'}` | Review | Declined, no release |
| Donor | `{type:'pause'}` | Count, review or ready | Same phase, other commands blocked |
| Donor | `{type:'resume'}` | Paused | Same phase and checks restored |
| Donor | `{type:'release'}` | Ready, approved quantity fits, verified, assigned and window fits. Planning assignments must match the current revision. | Released |
| Volunteer | `{type:'scan', id:'214-1'}` or `214-2` | Released and bag ID unseen | Adds one unique scan |
| Volunteer | `{type:'pickup'}` | Released, both expected bags scanned | Carrying |
| Recipient | `{type:'receive', outcome:'all'}` or `missingRoll`, `damagedRolls` | Carrying with approval | Received, records accepted item counts once |

Wrong actor, stale revision, duplicate or out-of-order inputs leave the state unchanged. Revision denotes the approved load version, not an event counter. Reset is a shell action. There is currently no reopening a declined or received batch except Start tonight over.

## Delivery exceptions and communications

| Recipient command | Available when | Result |
|---|---|---|
| `refuseDelivery` | Carrying with an approved load | Records zero accepted and moves to refused. Custody remains with the volunteer. The night operator follows up with the donor. No mission credit is awarded. |
| `receive` with `damagedRolls` | Carrying with an approved load | Accepts pastries and records rolls as unresolved. The recipient sets the bag aside. The donor decides collection or disposal. The confirmed transport counts once. |
| `sendThanks` with `choice` | Received and no prior thanks | Records a deliberate choice. `receivedSafely` is for a clean receipt and addresses the donor and volunteer. `lateRun` addresses the volunteer. Skipping requires no command. |
| `prepareGuestNotice` with `channel` | Received with a positive accepted quantity | Records one selected channel, `print` or `sms`. This is a simulated notice ready for use. |
| `withdrawGuestNotice` | A notice is prepared | Clears the recipient's selected channel. |

Use `deliveryFollowUp(batch)` for the responsible role and custody. For a missing roll, the donor follows up and custody of the missing item is unconfirmed. Reports and role views can use `batch.receipt.outcome` to distinguish clean, partial, damaged and refused deliveries. Notice and thanks actions are replayable selections with no delivery service or guest data. Use the recipe declarations and the accepted items when rendering the notice.

## Transport recovery

| Command | Actor and guard | Effect |
|---|---|---|
| `withdrawRoute` | Volunteer with a held or assigned route before pickup | Clears assignment and scans, advances the revision and preserves the approved load. A released load returns to ready for dispatch. |
| `closeDeliveryWindow` | Recipient before pickup while the window is open | Closes the window and cancels volunteer dispatch. An existing backup decision remains in effect. |
| `holdRoute` | Volunteer with the current offer and an open window after withdrawal | Holds the current revision. An approved load requires explicit donor release again. |
| `requestBackupCollection` | Recipient with an approved load after withdrawal or window closure | Marks backup collection pending. The load stays at the hotel. |
| `finishBackupCollection` | Recipient with pending collection | Success records the approved load as received. Failure keeps the load at the hotel. Neither outcome earns volunteer credit. |
| `volunteerOffline` / `retryConnection` | Assigned volunteer before pickup can go offline. The volunteer can retry while offline. | Blocks dispatch, scanning and pickup while offline. Retry resumes the latest recorded state, including cancellation. |

These are deliberate simulated events. The receiving window and accepted quantities come from the existing batch. Each event is replayable in the existing log format. Revision changes reject stale pickup and release commands.

## Derived data and storage

- `total` sums items. `summary` returns approved, retained, received, unresolved, meals, kilograms and mission. Check `batch.approved` before showing an approved number. No receipt means unknown impact. Separate retained stock from disputed items.
- For 50 approved, outcomes yield 50/0, 49/1 or 30/20 accepted/unresolved. For 54 the corresponding results are 54/0, 53/1 and 30/24. One confirmed receipt changes demo mission progress from 5/8 to 6/8.
- `sessionStorage` key `foodloop:v1:214` contains the action log for one tab. Seeded sessions retain the original action-array format. Guided and unassisted sessions store the scenario and its action array. Replay uses the corresponding initial batch and resets invalid logs to that initial batch. A failed save displays a warning. No cross-device sync, account security or server validation is provided.
- Navigation, role changes, refresh and mount never send business commands. Only explicit decisions may advance a batch.

## Proposed extensions • M1 owns implementation

Keep the seeded scenario for regression tests. Revisit storage versioning when replay semantics change.

Request a contract change with current phase, sender, proposed input, guards, expected next phase, invalid example, impacted owners and tests. See [integration](INTEGRATION.md).
