# M1 start-board comparison

Reviewed the ZIP and app from baseline `6062bb9` plus this review’s guide reflow fix in Chromium. M1 reviewer walkthrough used only the fictional sample data. Each pair was captured at 390 × 844. The app column includes additional vertical content when users can scroll. The ZIP artwork was rendered with scripts and external resources disabled.

| Board | Entry | Evidence | Verdict and differences |
|---|---|---|---|
| Main | ZIP cover and shared frontend style reference | S1 and S2 captures below | The app uses the forest, mint, amber, peach and ground palette and the Geist-first system font stack. Main serves as the visual reference. |
| S0 | `/#/guide` | [Guide comparison](s0.webp) | Matches the guide hierarchy and exception list. Supported entries explain how to reach the exception in the guided journey. Future cases show pending status. The seeded handover shortcut remains reachable below the guide. |
| S1 | `/` | [Welcome comparison](s1.webp) | Matches the background, welcome copy, route illustration and sample receipt. English is the only available language and appears as a status without a language-menu chevron. |
| S2 | `/#/roles` | [Role picker comparison](s2.webp) | Matches the role cards, order and guide navigation. The SMS entry is disabled until the R4 flow in [#24](https://github.com/intelli-collective/FoodLoop/issues/24) ships. |

The captures are live app entry routes. Pending SMS and unsupported exception actions are functional gaps, not successful demo paths. The guide remains scrollable at short viewport heights and large text sizes. Keyboard and overflow checks at 320 and 360 px with 200% text are in [the browser suite](../../../e2e/start-boards.spec.ts). Physical phone review is tracked separately.
