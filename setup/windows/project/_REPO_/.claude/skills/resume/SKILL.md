---
name: resume
description: Start a session on an existing project the right way. Reads the rules and the handover, compares them with the real state of the repository, the tracker and the live site, checks that the needed connectors work, and tells the owner in a few lines where the project stands and what comes next. Use at the beginning of every session, or when the user says "continue", "resume" or "where were we".
---

# Resume: the handshake at the start of a session

1. Read `AGENTS.md` (and `CLAUDE.md`), then `docs/HANDOVER.md`, then `docs/DEVELOPMENT.md`.
2. Compare with reality and note every difference:
   - Is the working tree clean? Which branch, which last commit?
   - Does the local branch match the remote?
   - Is the live version the one the handover names? Check the hosting's latest production deployment.
   - Are the stories the handover calls done really closed, and the open ones still open?
3. Check that the connectors the work needs answer: tracker, hosting, database. One harmless read call each. If one is missing or refuses, say so before starting; it is a blocker for the work that needs it, not for the rest.
4. Read the story that is to be worked on and its "Done when" list. If the owner named none, take the first one under "Next for a session" in the handover.
5. Tell the owner in a few lines: where the project stands, what differs from the handover, what will be done now, how it will be checked. Ask every open question now, each as a choice between named options.
6. If the handover is wrong about something, correct it in this session; a wrong handover is a defect.

Then start, normally with the `sprint` skill.
