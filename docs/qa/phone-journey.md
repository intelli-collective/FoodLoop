# Integrated phone journey

Baseline `09e57cb`, with the touch regression in this change. Chromium emulated a 390 × 844 phone viewport with touch input. The shared role flow was used.

| Check | Result |
|---|---|
| Estimate, listing, reservation and route hold | Passed |
| Unknown roll declaration blocks review after reload | Passed |
| Revised approval and release | Passed with 54 counted, 50 approved and four retained |
| Pickup | First simulated scan left pickup disabled. Two distinct scans enabled pickup. |
| Missing roll | 49 received, one unresolved and 44 estimated meal equivalents after reload |
| Layout | No horizontal clipping at count, release, scan and final donor status |

The full unit/build check and all 17 Chromium tests passed. Physical-phone testing, participant testing and verification of the final role screens remain open in #16.
