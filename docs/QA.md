# Verification and acceptance

## Automated baseline

Run `npm run check` and `npm run test:e2e` from the root. Install Chromium first per [README](../README.md). Unit tests exercise the reducer, derived numbers and replay. Chromium tests use a 390 × 844 default and selected 320, 360 and 390 px width checks. Each V5 board is also loaded at 390, 360 and 320 px and at 320 px with a 200% root font size. That is not the same as browser zoom, a physical phone or assistive technology.

| Scenario | Expected behavior | Automated coverage |
|---|---|---|
| Reduced capacity | 54 counted, 50 approved, four retained. Wait until release | Unit and cross-role browser |
| Missing roll | 49 received, one unresolved, about 44 equivalents. Reload and reset work | Unit and cross-role browser |
| Decline, pause, wait | Decline closes dispatch. Resume cannot bypass review. Waiting driver cannot scan | Role browser tests |
| Two distinct scans | Duplicates cannot substitute for the second bag | Unit and pickup gate in browser |
| Full 54, clean receipt, damage | Full approval, clean 50, or 30 accepted with 20 unresolved in reduced branch | Unit and browser paths |
| Restore | Legal actions replay, corrupt events restart | Unit and normal browser reload |
| Pre-count, transport alternatives, declarations, recognition views | See below | Unit and browser paths |
| Language and inclusion on a real device | See below | Not automated |

## Full prototype release gates

| Check | Pass condition |
|---|---|
| Normal journey | 54 counted → 50 agreed → 4 retained → two unique scans → 50 accepted → 45 estimated meal equivalents. Mission advances once from 5/8 to 6/8. |
| Alternative capacity | Keeping 54 does not display the 50-item record. Decline and closure prevent dispatch. |
| Hold bypass | Unknown declaration, Back, Pause, Resume and direct Release URL all leave Go blocked. |
| Partial receipt | 49 plus 1 unresolved survives role changes, refresh, rewards and impact. Approximately 44 meal equivalents. |
| Damaged bag | Bag 2 open produces 30 accepted and 20 disputed, a named follow-up and no clean success. |
| Duplicate action | Repeated scan, receipt, reward view and double tap do not duplicate custody or credit. |
| Fallback | Pending collection remains with hotel. Failure is zero. An old volunteer offer cannot become a second pickup. |
| Navigation | Donor Impact, volunteer reward rules and recipient Guest notice cannot expose future outcomes. Late withdrawal does not rewind time. |
| Inclusion | At 320, 360 and 390 px, action labels and content remain reachable. Check keyboard, increased text size, actual phone, language continuity and explicit warnings. |
| Delivery | Build from the lockfile, type-check, run tests and production build. Open the public link in a fresh signed-out browser and a phone. Confirm reset, deep links, reload, no missing assets and no required login. |



Use the [human session form](qa/SESSION.md) for observed usability evidence. Automated tests and team walkthroughs cannot count as human study results. Record the exact build used and retest the main correction.
