# Verify and preserve a release build

In a fresh checkout of the release candidate, run `npm ci` and `npm run check`. Run the browser suite against the built frontend with `FOODLOOP_TEST_PREVIEW=1 npm run test:e2e`. Set `FOODLOOP_TEST_PORT` to an unused local port if needed. Record the candidate SHA, test results and physical-phone checks before release.

Keep a private copy of the last verified build:

```sh
bash scripts/archive-release.sh /absolute/path/to/private-release-archives
```

The output directory must already exist outside the checkout. Run the script on the clean commit that passed verification. It rebuilds that commit and saves `dist.tar.gz`, its `SHA256SUMS` file and the full source SHA in `COMMIT`. The output directory identifies that specific run. The script packages only built frontend files.

For rollback, verify the checksum with `sha256sum -c SHA256SUMS` in the artifact directory. Extract in a new directory and serve the resulting `dist/` as a static site. Recheck entry, reload and the core journey before switching the preview URL. Keep the prior working preview available until the replacement has passed a signed-out phone check.
