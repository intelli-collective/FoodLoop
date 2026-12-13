# Round 2 release checklist

Source — NEXUS 2026 UI/UX Round 2 brief, sections 2–8. Deadline 14 December 2026, 11:59 pm. Plan using Colombo time. M1 owns the final build. Shared team review comes before release.

## Prototype and evidence

- [ ] Record the tested commit. Run `npm ci`, `npm run check`, `npm run test:e2e` and `npm run preview`. Check [release gates](QA.md) with a phone.
- [ ] Complete a listing through impact, including simulated matching and meaningful recognition. Recheck the exception and return path. Use real participant evidence for both scenarios.
- [ ] Review the [disclosure register](SOURCES.md) and privacy. Check that no raw study data, source archive or internal instructions are in the output.
- [ ] With publication authorization, host only `dist/` at a stable HTTPS URL. Test signed out on a second device, including deep links, reload, reset and assets. Check the actual production URL after publishing. Preserve a last-known working build.
- [ ] Prepare a separate short evaluator README with the one tested URL, start instructions, role controls, reset, login requirements and simulated features. The internal developer README serves a different audience.

## Report • one PDF up to five pages excluding references

1. Problem and validation with evidence across the roles since Round 1.
2. Solution and design with core flow diagram, design system, accessibility, language and dignity.
3. AI and gamification with data, user-visible decisions, limitations and risks.
4. Prototype and testing with access, actual observations, fixes, retest and limitations.
5. Feasibility and impact with 2–4 KPIs, baselines, targets, assumptions and a rollout path.
6. Disclosures and references including sources, assets, tools, member contributions and privacy.

## Video and submission

- [ ] Record a narrated screen walkthrough of at most five minutes. Cover the problem, solution, matching and rewards, actual end-to-end use, testing and changes, limitations and next steps. Check audio, duration and readability.
- [ ] Put the report PDF, short README with the prototype link and video file in one Google Drive folder. Set it to anyone with the link can view. Reopen every item signed out.
- [ ] Submit the folder link through the official portal before the deadline. Preserve the confirmation. Keep the source-code ZIP and raw notes separate from the submission folder.
