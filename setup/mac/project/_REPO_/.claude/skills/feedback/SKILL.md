---
name: feedback
description: Take in feedback on the product (a bug report, a screenshot, a complaint, an idea from the owner or a user) and turn it into checked work. Records it as given, reproduces it, classifies it with the owner as defect, change or idea, writes the story with a "Done when" list, and for a defect fixes it with a test that fails without the fix. Use when the user reports that something is wrong, confusing or missing, or shares a screenshot of the product.
---

# Feedback: from a report to checked work

1. **Record it as it was given.** The owner's words, the screenshot, the device and the address. Do not rephrase it into what you think was meant.
2. **Reproduce it.** Find the exact case and an address that shows it. If the product cannot show a case by address, that is the first thing to add. If you cannot reproduce it, say so and say what you tried; do not guess a fix.
3. **Find the cause, not the symptom.** Say what happens, why, and since when. Check whether the same cause shows elsewhere.
4. **Classify it with the owner**, one question, named options:
   - A defect: the product does not do what the specification says. Fix now.
   - A change: the specification itself should change. Specify first.
   - An idea: goes to the backlog with a story.
5. **Write the story** with why, what, and "Done when". One report can become several stories; keep them small.
6. **For a defect**: write a test that fails, fix the cause, see the test pass, run all checks, look at the fixed case in a browser. If the report was about something visible, the check that proves the fix looks at the picture, not only at the data.
7. **Look for the class of the mistake.** If one answer was wrong, read a sample of the others. If one page broke, sweep the pages. A report is one sighting of something that may occur many times.
8. **Close the loop.** Tell the owner what was wrong, what was changed, how it was checked and what was not checked. Update the QA plan if the round would not have caught this.
