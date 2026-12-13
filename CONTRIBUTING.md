# Contributing to FoodLoop

Use short-lived branches from `main`. Every member works in a separate clone or worktree. Merge frequently through reviewed pull requests. Keep `main` demonstrable. No long-lived member or integration branches.

## Naming

Commit subjects and PR titles use a project subset of Conventional Commits. Branch names follow our matching local convention. Conventional Commits itself does not prescribe branch names.

| Item | Pattern | Example |
|---|---|---|
| Branch | `<type>/<scope>-<two-digit-task>-<kebab-description>` | `feat/recipient-01-capacity-review` |
| Commit | `<type>(<scope>): <imperative summary>` | `feat(recipient): support reduced roll capacity` |
| PR title | Same syntax as a commit, matching branch type and scope | `feat(recipient): apply kitchen capacity changes` |
| Breaking change | Add `!` after scope and explain migration in the body | `refactor(core)!: replace the release command` |

Types: `feat`, `fix`, `docs`, `test`, `refactor`, `style`, `perf`, `build`, `ci`, `chore`, `revert`.

Scopes: `core`, `app`, `ui`, `donor`, `recipient`, `volunteer`, `qa`, `docs`, `repo`, `release`.

Use a meaningful summary, start with a verb, omit a trailing period and keep the whole title within 72 characters. The task number is local to the scope. A PR may contain related test and documentation commits with their own types. For a breaking change include a body line starting with `BREAKING CHANGE:` and link the decision and migration plan. Do not use names like `newbranch`, `final-final`, `updates` or `Trishan` as the task description.

## Daily workflow

From a clean working tree, using M3 as an example:

```sh
git switch main
git pull --ff-only origin main
git switch -c feat/recipient-01-capacity-review
npm ci
npm run dev
```

Work inside your paths in [the ownership table](docs/PLAN.md). Review the diff and add files intentionally.

```sh
npm test -- tests/recipient
npm run check
npm run test:e2e -- e2e/recipient
git status --short
git add src/features/recipient tests/recipient e2e/recipient docs/team/M3.md
git diff --cached --check
git commit -m "feat(recipient): support reduced roll capacity"
git push -u origin HEAD
```

Open a PR into `main` using [the template](.github/pull_request_template.md). CI checks the PR title and branch name, documentation, tests, type-check, build and browser suite. Validate an individual commit subject locally with `node scripts/naming.mjs "fix(donor): preserve pause state"`. Commit enforcement is by review and the final squash title. No hooks are installed.

## Review and integration

- M1 reviews shared changes. A role owner reviews M1's integration work. Review another role's PR when your workflow depends on it.
- Bring in the latest main with `git fetch origin` and `git merge origin/main` on the feature branch. Resolve conflicts with the owning contributor. Re-run the affected checks. Avoid destructive resets and force pushes.
- Prefer squash merge using the validated PR title. Delete the branch once merged. Start the next milestone from updated main.
- Recommend branch protection with one approval, required CI and no direct pushes or force pushes to main. These settings must be configured on the team remote.
- For an urgent regression, reproduce it, add a failing test and use a `fix/` branch. If necessary, revert the offending change through a reviewed PR. Retain the last accepted preview.
- Keep keys, participant identities, recordings, local logs and generated builds out of Git. Submit only authorized, anonymized evidence.

Reference: [Conventional Commits 1.0.0](https://www.conventionalcommits.org/en/v1.0.0/).
