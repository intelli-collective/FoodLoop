# Production candidate check

The verified interim source candidate is `fd3a69a5979cbb26ca216b7ab77ad92205469745` on main. The design-freeze decision remains open.

| Check | Result |
|---|---|
| Documentation and build | `npm run check` passed, including 84 unit tests, type checking and production output. |
| Production browser suite | All 19 Chromium tests passed against Vite preview on port 4197, including the touch journey, donor and recipient boards, two scans, partial receipt, refusal, failed backup and 5/8-to-6/8 mission progress. |
| Rollback archive | The archive contains only `dist/`. `sha256sum -c SHA256SUMS` passed. |
| Archive SHA-256 | `507a969a5c4859a0f81429933b7e1ad3951753f2c830a1bb01391fbbd64af73d` |
| Start and role comparisons | M1 start and M2 donor comparisons are recorded. M3 recipient comparison and M4 pickup/custody flow are integrated. Full M4 volunteer board comparison remains open. |
| SMS entry | M3’s R4 content is integrated. M1 shell entry from S0/S2 is pending PR #73. |
| Remaining release evidence | Physical-phone review, participant sessions, volunteer comparison, design freeze and hosted URL remain pending. |

The private rollback archive is stored at `/tmp/foodloop-candidate-fd3a69a/foodloop-fd3a69a5979c.DmVrb6lm/`. Its `COMMIT` file matches the tested source SHA. See [the rollback procedure](rollback-build.md) before extracting or serving the static build.

See the [release gates](../QA.md), [start comparison](start-boards/README.md) and [delivery tracker](https://github.com/intelli-collective/FoodLoop/issues/40).
