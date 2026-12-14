# Integrated phone journey

Production-preview candidate `1010dd2bad936899083ea20063091cceaf99ea04`. Chromium emulated a 390 × 844 phone viewport with touch input. The shared role flow was used. This is browser emulation, not a physical-phone result.

| Check | Result |
|---|---|
| Estimate, listing, reservation and route hold | Passed |
| Unknown roll declaration blocks review after reload | Passed |
| Revised approval and release | Passed with 54 counted, 50 approved and four retained |
| Pickup | First simulated scan left pickup disabled. Two distinct scans enabled pickup. |
| Missing roll | 49 received, one unresolved and 44 estimated meal equivalents after reload |
| Mission progress | 5/8 before pickup and 6/8 after confirmed receipt, including reload and role switching |
| Layout | No horizontal clipping at count, release, scan and final donor status |

`npm run check` passed docs validation, 67 unit tests, type checking and production build. All 18 Chromium tests passed against the production preview. Physical-phone testing, participant testing and verification of the final role screens remain open in #16.

## Physical-phone run sheet

Run on the same reviewed build and record its SHA, device, browser, viewport/orientation, and whether the participant completed each action independently. Use the fictional sample data. Do not treat the browser emulation results above as physical observations.

| Step | Action | Expected result |
|---|---|---|
| 1 | Open the welcome screen, start the guide, then start the journey. | Estimate shows the simulated 35–55 range. No workflow action occurs from navigation alone. |
| 2 | List the Temple offer, reserve it as the recipient, and hold the route as the volunteer. | The selected offer and current assignment stay visible when switching roles or reloading. |
| 3 | Confirm 54 items with 30 pastries and 24 rolls; verify both recipes. | The batch enters review only after both declarations and the current route hold. Unknown status keeps submission blocked. |
| 4 | Approve 20 rolls at the kitchen. | 30 pastries plus 20 rolls make 50 approved items; four rolls stay at the hotel. Mission remains 5/8 before pickup. |
| 5 | Release the approved load and scan each distinct bag once. Try pickup after only one scan. | Pickup stays disabled after one scan and becomes available after both distinct scans. Mission remains 5/8 before receipt. |
| 6 | Complete pickup and record a clean receipt. Switch roles and reload. | One receipt is recorded, mission advances once to 6/8, and estimated impact is 45 meal equivalents. |
| 7 | Reset and repeat. Approve 20 rolls, then record one roll missing. Reload and check donor, recipient and volunteer views. | 30 pastries plus 19 rolls means 49 received, one unresolved and about 44 meal equivalents. No duplicate receipt or credit appears. |

### Physical observations

| Record | Result |
|---|---|
| Device, OS, browser, viewport and build SHA | Pending physical run |
| Text clipping, scroll, focus or tap-target problems | Pending physical run |
| Normal path completed independently or with help | Pending physical run |
| Missing-roll path completed independently or with help | Pending physical run |
| Fixes and retest build | Pending physical run |
