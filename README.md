# FoodLoop

**Intelli Coders · NEXUS 2026 UI/UX · Round 2**

A mobile web app prototype for coordinating bakery donations between a hotel, a community kitchen and a volunteer, built screen for screen from the V5 design.

## Run locally

Use Node 24 and npm. From the folder containing `package.json`, run the following.

```sh
npm ci
npm run dev
```

Open the URL Vite prints. No API keys or account setup required. Choose **Get started** and a role. Use **one browser tab**; the dark **DEMO** buttons stand in for the other people.

1. Donor sends the estimate. Recipient reserves. Volunteer holds the run.
2. Donor counts, records both declarations and sends the count. Recipient takes 20 rolls.
3. Donor releases 50. Volunteer scans both bags and confirms pickup.
4. Recipient reports one missing roll. Donor shows 49 received and one unresolved.

The reviewer guide at `/#/guide` opens each exception directly. **Start tonight over** on the role screen resets the sample.

**Current scope.** Local, fictional data in one browser tab. No backend, accounts, live messages, calls or localisation. Geist and Geist Mono are bundled from Fontsource, so no font service is called. See [the acceptance list](docs/QA.md).

## Pick a workstream

| Owner | First branch | Starting point |
|---|---|---|
| M1 • lead and integration | `feat/core-01-planning` | [Core](docs/team/M1.md) |
| M2 • donor | `feat/donor-01-count` | [Donor](docs/team/M2.md) |
| M3 • recipient | `feat/recipient-01-capacity` | [Recipient](docs/team/M3.md) |
| M4 • volunteer | `feat/volunteer-01-pickup` | [Volunteer](docs/team/M4.md) |

All four members start from the same baseline. Keep the archive and internal docs out of the hosted site. Publish only the contents of `dist/` after review.

- [Team plan](docs/PLAN.md) · [Integration contract](docs/CONTRACT.md) · [All docs](docs/README.md)
- [Contribution rules](CONTRIBUTING.md) · [Agent instructions](AGENTS.md) · [Claude entry point](CLAUDE.md)
- [V5 screen index](docs/reference/SCREENS.md) · [Original V5 archive](docs/reference/FoodLoop-V5.zip)

## Developer commands

| Command | Purpose |
|---|---|
| `npm run dev` | Start Vite |
| `npm run check` | Verify docs and design checksum, run unit tests, type-check and build |
| `npm test -- tests/donor` | Run one owner's tests, substituting recipient or volunteer |
| `npx playwright install chromium` | Install a browser once. On Linux runners use `npx playwright install --with-deps chromium` |
| `npm run test:e2e` | Start an isolated dev server on port 4173 and run Chromium tests. Set `FOODLOOP_TEST_PORT` if the port is busy |
| `npm run preview` | Preview a built site locally. Stop preview before running browser tests |
| `python3 scripts/design.py R2` | Optionally inspect one V5 board without unpacking the archive |
| `python3 scripts/design.py --extract` | Optionally extract the verified reference into ignored `.reference/v5/` |

The project uses a single npm package, Vite, React, TypeScript, CSS Modules, Vitest and Playwright. Use `npm ci` in each clone or worktree. Only the lead changes shared package versions.

## Starting from the ZIP

The lead should extract the project once, initialize a repository on `main` if one does not already exist, review the staged files, commit the baseline as `chore(repo): bootstrap FoodLoop team workspace`, then share one team remote. Start private while the team reviews internal material and asset permissions. Each member clones that remote into their own checkout. Do not create four unrelated repository histories. No remote is preconfigured.
