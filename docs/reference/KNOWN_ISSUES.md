# V5 regression checklist

The earlier Revision 5 review identified these risks in the exported design. Use them as acceptance tests when porting screens. This list describes the source design. See [QA](../QA.md) for starter coverage.

| Priority | Reproduction | Failure | Change and acceptance test |
|---|---|---|---|
| P0-1 | Missing allergen record → Back → Pause this batch → Resume release → Release 50 → Switch to Sanduni. D2b → D2 → D3c → D3 → D3t → V3. Source. | Go becomes available without reviewing the declarations or obtaining the revised kitchen approval. Back from the paused screen also opens Release. | Resume and Back must return to the exact previous step. Use a distinct count-pause board if necessary. Re-evaluate declarations, current kitchen acceptance, active transport and timing on every release. Try the path again and confirm it stays blocked. |
| P0-2 | One roll missing → Record 49 → Done → Donor sees the record. R3m → R3n → V5 → D6 → D4. Public walkthrough through D6, then source. | The kitchen reports 49 received and one unresolved. The donor sees 50 and zero disputed. Impact then assumes 50. | Persist 49 accepted and one unresolved through every role. Show approximately 44 meal equivalents. As a short-term prototype fix, end this branch at the accurate partial receipt or add a matching donor record. |
| P0-3 | Before reserving, D1 → Impact. Before holding, V1 → Rewards → How points work → Back. Before receipt, R1 → Profile → Guest notice → Deliveries. Source. | The same batch appears completed before any work. The volunteer can reach a future reward. A guest notice can produce a completed delivery. | Keep prior samples separate by date and ID. Return to the origin screen. Disable guest sharing and show upcoming or empty states until there is a real receipt. |

## Remaining high-value fixes

| Area | Evidence | Correction |
|---|---|---|
| Recipient deadline | R1 says “Reply by 9:50 pm” and “Reply by 5:30 pm” on the same screen. | Use “Reserve by 5:30 pm” in the offer. Use “Confirm final quantity by 9:50 pm” in the later review. |
| Capacity | The profile shows room for about 20 rolls while the match relies on 25. | Explain how the provisional capacity changes. For example, the kitchen expected another shelf to be available. Make the cause a labelled scenario assumption. |
| Backup choice | R1c says choose one. Only the preset morning choice can be confirmed. | Implement the choices, including no transport, or present one clearly labelled preset and remove the false choice. |
| Volunteer withdrawal | V2r or V3 sends a late withdrawal to D3b’s 5:15 pm sequence. | Start reassignment from the current time and check remaining feasibility. Maintain the revised 50-item load. |
| Offline recovery | V2b saves a 9:52 pm state. Retry leads to the 5:20 hold before the count. | Retry must restore the latest valid revision, remain offline or show a later cancellation. |
| Rewards | V5 shows 6/8. Crew shows 5/8. Returning to Rewards shows nothing earned. | Use one progress value per period and batch. Keep it at 6/8 across tabs after receipt. Never increment twice. |
| Thanks and notice | Done without thanks still produces an Impact card claiming thanks were sent. Print-only and SMS share the same confirmation. | Show thanks only when sent. Reflect only the chosen channel, and distinguish ready from sent. |
| Language | The cover advertises Sinhala and Tamil. The earlier Sinhala offer is gone. SMS and guest content are English only. | Prioritize a fluent-reader-reviewed Sinhala path through offer, decision, receipt and reporting. State exact available coverage. Remove unsupported language claims immediately. |
| Guest details | The guest notice simplifies tree nuts and peanuts to “nuts”. V3’s contact buttons have no working actions. | Reuse the complete per-item declaration. Make a simulated operator contact screen available or clearly mark it as a preview. |
| Design consistency | The cover’s sample title size and token descriptions lag some screens. Several original boards retain hidden content overflow. | Update the cover last. Recheck R1, V1 and V3 at actual phone size with large text. Preserve room for the primary and secondary actions. |
