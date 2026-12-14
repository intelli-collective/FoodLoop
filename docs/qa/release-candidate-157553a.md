# Production candidate check

The verified checkout was `157553a8428b19d6f0eb3a3c89098b89453fce50` on main. This is an interim rollback build. The design-freeze decision remains open.

| Check | Result |
|---|---|
| Documentation and build | `npm run check` passed, including 67 unit tests, type checking and production output. |
| Production browser suite | 18 Chromium tests passed against Vite preview on port 4193. Coverage includes the touch viewport, hold and corrected-load paths, both sample load sizes, partial and damaged receipts, refusal and backup failure. |
| Rollback archive | The archive contains only `dist/`. The checksum was verified against the archive. |
| Archive SHA-256 | `79d916022671abb917e425402ade4d9060ba13385396fba512d32b7e8111722d` |
| Start and donor comparisons | The start evidence and donor board review exist on main. Some donor and recipient planning phases still use shared shell screens. |
| Remaining role comparisons | Recipient and volunteer full board reviews remain open. The R4 SMS component is pending. |
| Release evidence | Physical-phone walkthrough, participant evidence and verified hosted URL remain pending. |

The private local archive was produced with [the rollback procedure](rollback-build.md). Its commit and checksum accompany the archive. Generate and verify a fresh archive for the final reviewed SHA.

See the [release gates](../QA.md), [start comparison](start-boards/README.md) and [delivery tracker](https://github.com/intelli-collective/FoodLoop/issues/40).
