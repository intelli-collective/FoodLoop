# V5 board index

The [original archive](FoodLoop-V5.zip) contains one visual cover and 62 interactive boards. It is an internal design input. The archive stays outside the application bundle. Read [corrections](KNOWN_ISSUES.md) before porting behavior.

SHA-256 — b0ff69735314775eebef2b89f030af8ffac5b9f93f6dd3283e1600e362ae0973

Use Python 3.9 or later from the project root. Run `python3 scripts/design.py R2` to print one board, or `python3 scripts/design.py --extract` to unpack a local copy under `.reference/v5/`. Inspect HTML as reference data. No Python is required to run the app.

| ID | Owner | Title | File inside ZIP |
|---|---|---|---|
| Main | M1 | Cover and visual language | `Main.dc.html` |
| S0 | M1 | Prototype guide · start here | `Start-0-Guide.dc.html` |
| S1 | M1 | Start · Welcome | `Start-1-Welcome.dc.html` |
| S2 | M1 | Start · Choose role | `Start-2-Role.dc.html` |
| D1 | M2 | Donor · Tonight | `Donor-1-Tonight.dc.html` |
| D1c | M2 | Donor · Why this estimate | `Donor-1c-Forecast.dc.html` |
| D1b | M2 | Donor · Why this match | `Donor-1b-WhyMatch.dc.html` |
| D1r | M2 | Donor · Review | `Donor-1r-Review.dc.html` |
| D1q | M2 | Donor · Review | `Donor-1q-Review.dc.html` |
| D1n | M2 | Donor · NoSurplus | `Donor-1n-NoSurplus.dc.html` |
| D2 | M2 | Donor · Final count | `Donor-2-Count.dc.html` |
| D2c | M2 | Donor · Allergens | `Donor-2c-Allergens.dc.html` |
| D2d | M2 | Donor · Rolls | `Donor-2d-Rolls.dc.html` |
| D2v | M2 | Donor · Verified | `Donor-2v-Verified.dc.html` |
| D2b | M2 | Donor · On hold | `Donor-2b-OnHold.dc.html` |
| D3 | M2 | Donor · Release | `Donor-3-Release.dc.html` |
| D3t | M2 | Donor · Released | `Donor-3t-Released.dc.html` |
| D3c | M2 | Donor · Paused | `Donor-3c-Paused.dc.html` |
| D3b | M2 | Donor · No volunteer yet | `Donor-3b-NoVolunteer.dc.html` |
| D3e | M2 | Donor · Expired | `Donor-3e-Expired.dc.html` |
| D6 | M2 | Donor · Handover record | `Donor-6-Record.dc.html` |
| D4 | M2 | Donor · Impact | `Donor-4-Impact.dc.html` |
| D5 | M2 | Donor · History | `Donor-5-History.dc.html` |
| D7 | M2 | Donor · Profile | `Donor-7-Profile.dc.html` |
| V1 | M4 | Volunteer · New run | `Volunteer-1-Offer.dc.html` |
| V1b | M4 | Volunteer · Updates | `Volunteer-1b-Updates.dc.html` |
| V2 | M4 | Volunteer · Wait | `Volunteer-2-Wait.dc.html` |
| V2r | M4 | Volunteer · WaitRelease | `Volunteer-2r-WaitRelease.dc.html` |
| V2b | M4 | Volunteer · Offline | `Volunteer-2b-Offline.dc.html` |
| V2c | M4 | Volunteer · Cancelled | `Volunteer-2c-Cancelled.dc.html` |
| V3 | M4 | Volunteer · Go | `Volunteer-3-Go.dc.html` |
| V4 | M4 | Volunteer · Scan bags | `Volunteer-4-Scan.dc.html` |
| V4b | M4 | Volunteer · Scanned | `Volunteer-4b-Scanned.dc.html` |
| V4h | M4 | Volunteer · Help | `Volunteer-4h-Help.dc.html` |
| V4c | M4 | Volunteer · Carrying | `Volunteer-4c-Carrying.dc.html` |
| V5 | M4 | Volunteer · Reward | `Volunteer-5-Reward.dc.html` |
| V5b | M4 | Volunteer · How points work | `Volunteer-5b-Points.dc.html` |
| V6 | M4 | Volunteer · Crew | `Volunteer-6-Crew.dc.html` |
| V7 | M4 | Volunteer · NoRewards | `Volunteer-7-NoRewards.dc.html` |
| V8 | M4 | Volunteer · Profile | `Volunteer-8-Profile.dc.html` |
| R1 | M3 | Recipient · New offer | `Recipient-1-Offer.dc.html` |
| R1c | M3 | Recipient · Delivery plan | `Recipient-1c-Plan.dc.html` |
| R0 | M3 | Recipient · Declined | `Recipient-0-Declined.dc.html` |
| R2 | M3 | Recipient · Take less | `Recipient-2-TakeLess.dc.html` |
| R2a | M3 | Recipient · Take50 | `Recipient-2a-Take50.dc.html` |
| R2k | M3 | Recipient · Kept54 | `Recipient-2k-Kept54.dc.html` |
| R2b | M3 | Recipient · Can you collect? | `Recipient-2b-Collect.dc.html` |
| R2w | M3 | Recipient · Awaiting | `Recipient-2w-Awaiting.dc.html` |
| R2x | M3 | Recipient · NotDonated | `Recipient-2x-NotDonated.dc.html` |
| R2t | M3 | Recipient · Incoming | `Recipient-2t-Incoming.dc.html` |
| R3 | M3 | Recipient · Receive | `Recipient-3-Receive.dc.html` |
| R3m | M3 | Recipient · Mismatch | `Recipient-3m-Mismatch.dc.html` |
| R3n | M3 | Recipient · Partial | `Recipient-3n-Partial.dc.html` |
| R3c | M3 | Recipient · Report a problem | `Recipient-3c-Problem.dc.html` |
| R3d | M3 | Recipient · Incident | `Recipient-3d-Incident.dc.html` |
| R3z | M3 | Recipient · Refused | `Recipient-3z-Refused.dc.html` |
| R3b | M3 | Recipient · Received | `Recipient-3b-Done.dc.html` |
| R3t | M3 | Recipient · Thanks | `Recipient-3t-Thanks.dc.html` |
| R4 | M3 | Recipient · SMS | `Recipient-4-SMS.dc.html` |
| R5 | M3 | Recipient · Tonight for guests | `Recipient-5-Guests.dc.html` |
| R5s | M3 | Recipient · Shared | `Recipient-5s-Shared.dc.html` |
| R6 | M3 | Recipient · NoDeliveries | `Recipient-6-NoDeliveries.dc.html` |
| R7 | M3 | Recipient · Kitchen | `Recipient-7-Profile.dc.html` |
