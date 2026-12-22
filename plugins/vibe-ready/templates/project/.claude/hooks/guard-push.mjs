// Before a shell command runs: a push to a production branch releases to the live site, so the owner is asked first.
// Reads the hook input on stdin and answers "ask" for such a push; says nothing for everything else.
//
// The owner can give a standing approval that expires, for example for an unattended night:
// .claude/release-approval.json  {"until": "2030-01-31T12:00:00+01:00", "by": "owner", "note": "why"}
// While "until" lies in the future the guard stays silent. A session writes that file only after the owner
// said so in the chat, and removes nothing: the date ends the approval by itself.
import { execSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// Branches whose pushes the hosting deploys to production (docs/DEVELOPMENT.md, "Branches and releases").
const PRODUCTION = ["main", "master", "production"];

let input = "";
for await (const chunk of process.stdin) input += chunk;
let command = "";
try {
  command = JSON.parse(input).tool_input?.command ?? "";
} catch {}

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
let approvedUntil = 0;
try {
  const approval = JSON.parse(readFileSync(join(root, ".claude", "release-approval.json"), "utf8"));
  approvedUntil = Date.parse(approval.until) || 0;
} catch {}

const hits = new Set();
// Each simple command of the line is looked at on its own.
for (const part of command.split(/&&|\|\||[;|\n]/)) {
  const words = part.trim().split(/\s+/);
  const git = words.indexOf("git");
  const push = words.indexOf("push", git + 1);
  if (git < 0 || push < 0) continue;
  const args = words.slice(push + 1).filter((w) => !w.startsWith("-"));
  const targets = args.slice(1).map((ref) => ref.replace(/^\+/, "").split(":").pop().replace(/^refs\/heads\//, ""));
  if (targets.length === 0) {
    // A bare "git push" sends the current branch.
    try {
      targets.push(execSync("git rev-parse --abbrev-ref HEAD", { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim());
    } catch {}
  }
  for (const t of targets) if (PRODUCTION.includes(t)) hits.add(t);
}

if (hits.size && Date.now() >= approvedUntil) {
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: `This pushes to ${[...hits].join(" and ")}, which releases to the live site. Rule of this repository: the owner agrees to every release first.`,
      },
    }),
  );
}
