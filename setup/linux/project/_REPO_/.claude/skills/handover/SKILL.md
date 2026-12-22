---
name: handover
description: End a session so that the next one, on any computer, can continue. Makes sure the checks pass and everything is committed and pushed, updates the stories and the overview page, rewrites docs/HANDOVER.md and writes the closing report with what was and was not checked. Use at the end of every session that changed something, or when the user says "wrap up", "hand over" or "end the session".
---

# Handover: the handshake at the end of a session

1. **The checks pass.** Run them. If one fails and cannot be fixed now, say so at the top of the handover.
2. **Everything is committed and pushed.** The working branch always; the production branch only with the owner's agreement. `git status` is clean and the local branch matches the remote.
3. **Stories are current.** Finished ones are closed with a comment on what was done and how each line of "Done when" was shown. A story is never closed for the owner: work only the owner can do stays open. Work that was found is a new story.
4. **The overview page is current** if something was released or decided: version, date, what was checked and what was not, the decision in the decision log.
5. **`docs/HANDOVER.md` is rewritten**, not appended to:
   - State: live version, branches, checks with numbers, open work.
   - What this session did.
   - What waits for the owner, in the order they will need it, each with the exact steps and the story.
   - What is next for a session: stories that can start at once, and stories that need a decision first.
   - Things a new session trips over.
6. **The report to the owner**: the result first; what was verified, with numbers; what was not verified and why; what waits for them, in order; assumptions in their own section at the bottom. No softening: if something failed, was refused or was skipped, say so plainly.

## The test

Could a session on a computer that has never seen this project continue from the repository and the tracker alone? If a step needs something that is in neither, write it down now.
