# Submission handoff

Use the same reviewed build in the live prototype, evaluator guide, video and report. Keep this completion record with the team.

| Record | Verified value |
|---|---|
| Reviewed source SHA and GitHub CI run | Pending |
| Tested HTTPS URL and phone/browser used | Pending |
| Drive folder URL and signed-out verifier | Pending |
| Submission confirmation reference and Colombo time | Pending |

## Check the three files

- [ ] Report PDF opens and has at most five pages excluding references.
- [ ] Evaluator README contains the tested HTTPS link and explains roles, reset and simulated features.
- [ ] Narrated video opens signed out, has clear audio and runs for at most five minutes.
- [ ] All three files describe the same build and the same sample journey.
- [ ] The folder contains only those three files. Keep the source archive, raw participant notes and internal materials elsewhere.

Run the local preflight with the staging folder and tested URL:

```sh
node scripts/check-submission.mjs /path/to/staging-folder https://tested-prototype.example/
```

The command checks file count, file types, empty files and the evaluator README link. Open the PDF and video yourself to check page count, duration and readability.

## Verify access and record submission

1. With the team’s publication authorization, give link holders view access to the folder. Open the folder and each file from a signed-out browser. Check the prototype URL, loading, role links and reload on a second device.
2. Record the person who verified access, the time and the reviewed SHA in the team’s handoff.
3. With submission authorization, send the folder link through the official portal. The release brief records the deadline as 11:59 pm Colombo time on 14 December 2026. Record the confirmation and verify the submitted URL matches the signed-out check.

If access fails or a file describes a different build, reopen the affected gate. Use the last verified build and repeat the signed-out check before sending the link.
