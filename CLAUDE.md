# Claude Code entry point

@AGENTS.md

If your client does not expand imports, read [AGENTS.md](AGENTS.md) first. That file owns the common instructions. Keep this entry point short to avoid duplicated guidance.

## Choose one assignment

- [M1 • application shell and shared logic](docs/team/M1.md)
- [M2 • hotel donor](docs/team/M2.md)
- [M3 • kitchen recipient](docs/team/M3.md)
- [M4 • volunteer and recognition](docs/team/M4.md)

Read the selected handoff and [contract](docs/CONTRACT.md). Use [SCREENS.md](docs/reference/SCREENS.md) to map the task to V5. Use the current project files over assumptions from earlier chats.

Example task to give a Claude session in its own checkout:

> Work as M3 on the first recipient milestone. Read the shared instructions and your handoff. Implement only your owned paths using the current RoleProps contract. Use fixtures for future actions and document the requested interface. Run focused tests and the shared checks. Update your handoff. Return the results and a conventional PR title. Leave publishing and merging to the team.
