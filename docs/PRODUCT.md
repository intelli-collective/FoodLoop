# FoodLoop scope and scenario

A hotel expects surplus before the final count is known. A kitchen needs to plan without taking too much. A volunteer needs to know when to travel. The demo should let a reviewer change the plan, see the change reach the other roles and reconcile the actual delivery.

| Role | Decision | Failure to avoid |
|---|---|---|
| Nuwan at Harbourline Hotel | List an estimate, verify actual stock, release only what is approved | Sending food after a hold or overstating impact |
| Mrs Kamala at Temple Community Kitchen | Reserve, reduce or decline, then confirm what arrived | Pressure to accept excess food or hide a problem |
| Sanduni with Crew UoM | Hold a route, wait for release, verify both bags | Travelling too early or chasing points for speed |

## Illustrative timeline • synthetic inputs

| Time | Demonstration |
|---|---|
| 5:00 pm | Forecast 35–55. Explain the assumed adjustment and range. Show why the kitchen is suitable |
| 5:20 pm | Volunteer tentatively holds the route and waits |
| By 5:30 pm | Kitchen reserves up to 55 for the 10:15–11 pm window |
| 9:40 pm | Count 30 pastries and 24 rolls. Complete both declarations. The starter begins immediately afterwards |
| By 9:50 pm | Kitchen now has room for 20 rolls. Confirm 50 or retain full capacity and take 54 |
| 9:55 pm | Hotel rechecks eligibility and releases the agreed load. Four rolls stay at the hotel on the reduced branch |
| 10:12 pm | Volunteer verifies both bags and explicitly confirms pickup |
| 10:45 pm | Kitchen confirms the actual quantities. Reconcile accepted and unresolved items, then show estimated impact |

The starter models the sequence after counting without a running clock. All identities, values, deadlines and forecasts are demo data. A possible 7:30 am self-collection before an illustrative 8 am cutoff is a pending plan. Failed collection leaves custody at the hotel and earns zero volunteer credit.

## Proposed rules for the complete journey

- Show a simulated forecast using six sample counts (36, 44, 38, 47, 35, 46). Mean 41 plus assumed 4, then ±10, gives 35–55. Label assumptions on screen.
- Check diet, capacity, window and transport before ranking. Explain fair turn and detour. Exclude scores and past refusals. Show why 10:40 pm arrival fails a 10:30 pm close. Keep alternative candidates inspectable.
- Separate reservation, revised approval, release, pickup and receipt. Require a current declaration for each recipe. No release on unknown information. A changed load needs renewed approval.
- Show mission progress for a confirmed transport event once. Explain points, badge and team comparison. Exclude speed, quantity, thanks and reporting a problem from incentives.
- Label meals and weight as estimates. Use accepted items × 0.9 meal equivalents rounded to a whole number and × 0.08 kg. These are assumptions. Do not report people fed. Keep service and optional thanks separate.
- Use local simulations for scans, messages, route and connectivity. Keep data fictional. The intended reviewer uses one tab to switch roles. See [implemented behavior](CONTRACT.md) and [outstanding checks](QA.md).
