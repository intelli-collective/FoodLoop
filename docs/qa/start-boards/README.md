# M1 start-board comparison

The side-by-side captures compare the ZIP reference with the app at baseline `6062bb9`, at 390 × 844. ZIP scripts and external resources were disabled. These captures show the disabled SMS fallback from that baseline; refresh them after PR #73 integrates the enabled R4 entry. The app column includes additional vertical content when users can scroll. All walkthrough data is fictional.

| Board | Entry | Evidence | Verdict and differences |
|---|---|---|---|
| Main | ZIP cover and shared frontend style reference | S1 and S2 captures below | The app uses the forest, mint, amber, peach and ground palette and the Geist-first system font stack. Main serves as the visual reference. |
| S0 | `/#/guide` | [Guide comparison](s0.webp) | Matches the guide hierarchy and exception list. Supported entries explain how to reach the exception in the guided journey. Future cases show pending status. The app adds a reachable seeded handover shortcut below the guide and a clearer pending state. |
| S1 | `/` | [Welcome comparison](s1.webp) | Matches the background, welcome copy, route illustration and sample receipt. English is the only available language and appears as a status without a language-menu chevron. |
| S2 | `/#/roles` | [Role picker comparison](s2.webp) | Matches the role cards, order and guide navigation. M3 supplied the simulated R4 board in [#24](https://github.com/intelli-collective/FoodLoop/issues/24). The current main still shows the disabled fallback while the shell entry integration in PR #73 is open. |

Unsupported exception actions remain functional gaps, not successful demo paths. On candidate `fd3a69a`, `npm run check` passed docs validation, 84 unit tests, type checking and production build. All 19 production-preview Chromium tests passed, including the SMS fallback, keyboard navigation, and 320/360 px layouts with 200% text. The enabled SMS route is covered on PR #73. Physical-phone review remains pending. Remaining corrections are listed in [KNOWN_ISSUES.md](../../reference/KNOWN_ISSUES.md).
