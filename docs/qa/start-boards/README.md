# M1 start-board comparison

The side-by-side captures compare the ZIP reference with app baseline `6062bb9`, at 390 × 844. The app column includes additional vertical content when users can scroll. ZIP artwork was rendered with scripts and external resources disabled. At candidate `1010dd2bad936899083ea20063091cceaf99ea04`, the routes and responsive behavior were rechecked in Chromium. The screenshots still show the earlier baseline; refresh them after the remaining SMS provider is integrated. All walkthrough data is fictional.

| Board | Entry | Evidence | Verdict and differences |
|---|---|---|---|
| Main | ZIP cover and shared frontend style reference | S1 and S2 captures below | The app uses the forest, mint, amber, peach and ground palette and the Geist-first system font stack. Main serves as the visual reference. |
| S0 | `/#/guide` | [Guide comparison](s0.webp) | Matches the guide hierarchy and exception list. Supported entries explain how to reach the exception in the guided journey. Future cases show pending status. The seeded handover shortcut remains reachable below the guide. |
| S1 | `/` | [Welcome comparison](s1.webp) | Matches the background, welcome copy, route illustration and sample receipt. English is the only available language and appears as a status without a language-menu chevron. |
| S2 | `/#/roles` | [Role picker comparison](s2.webp) | Matches the role cards, order and guide navigation. The optional SMS entry stays disabled until M3 supplies R4 in [#24](https://github.com/intelli-collective/FoodLoop/issues/24). The shell route is covered for the unavailable state; its enabled state still needs a follow-up review. |

Pending SMS and unsupported exception actions are functional gaps, not successful demo paths. On candidate `1010dd2`, `npm run check` passed docs validation, 67 unit tests, type checking and production build. All 18 production-preview Chromium tests passed, including SMS fallback, keyboard navigation, and 320/360 px layouts with 200% text. Physical phone review and refreshed screenshots are still pending. Remaining corrections are listed in [KNOWN_ISSUES.md](../../reference/KNOWN_ISSUES.md).
