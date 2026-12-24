// Before a shell command runs: a push to a production branch releases to the live site, so the owner is asked first.
// Reads the hook input on stdin and answers "ask" for such a push; says nothing for everything else.
//
// The owner can give a standing approval that expires, for example for an unattended night:
// .claude/release-approval.json  {"until": "2030-01-31T12:00:00+01:00", "by": "owner", "note": "why"}
// While "until" lies in the future the guard stays silent. A session writes that file only after the owner
// said so in the chat, and removes nothing: the date ends the approval by itself.
//
// The security gate: docs/SECURITY_TESTS.md records every security test round with a line "Commit: <hash>".
// When that file exists and no round names the commit that is pushed, or a commit from which only documents
// changed since, the question to the owner says so. A standing approval does not cover such a push.
import { execFileSync, execSync } from "node:child_process";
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

// git without a shell, so that a ref name from the command line is never run as a command.
const gitOut = (...args) => {
  try {
    return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
};

const hits = new Set();
// The local refs whose commits would go to a production branch.
const sources = new Set();
// Each simple command of the line is looked at on its own.
for (const part of command.split(/&&|\|\||[;|\n]/)) {
  const words = part.trim().split(/\s+/);
  const git = words.indexOf("git");
  const push = words.indexOf("push", git + 1);
  if (git < 0 || push < 0) continue;
  const args = words.slice(push + 1).filter((w) => !w.startsWith("-"));
  const refspecs = args.slice(1).map((ref) => ref.replace(/^\+/, "").replace(/["']/g, ""));
  const pairs = refspecs.map((ref) => [ref.split(":")[0] || "HEAD", ref.split(":").pop().replace(/^refs\/heads\//, "")]);
  if (pairs.length === 0) {
    // A bare "git push" sends the current branch.
    try {
      pairs.push(["HEAD", execSync("git rev-parse --abbrev-ref HEAD", { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim()]);
    } catch {}
  }
  for (const [source, target] of pairs) {
    if (!PRODUCTION.includes(target)) continue;
    hits.add(target);
    sources.add(source);
  }
}

// Files that may change after a security test round without a new round: documents, and the approval file.
const DOCUMENT = /^docs\/|\.md$|^\.claude\/release-approval\.json$/i;
let untested = "";
let record = null;
try {
  record = readFileSync(join(root, "docs", "SECURITY_TESTS.md"), "utf8");
} catch {}
if (hits.size && record !== null) {
  const tested = [...record.matchAll(/^Commit:\s*`?([0-9a-f]{7,40})\b/gim)].map((m) => m[1].toLowerCase());
  for (const source of sources) {
    const pushed = /^[\w./@^~][\w./@^~-]*$/.test(source) ? gitOut("rev-parse", "--verify", "--quiet", `${source}^{commit}`) : null;
    // A ref that cannot be resolved here is left to the release manager's checklist.
    if (!pushed) continue;
    const covered = tested.some((hash) => {
      if (pushed.startsWith(hash)) return true;
      const round = gitOut("rev-parse", "--verify", "--quiet", `${hash}^{commit}`);
      if (!round || gitOut("merge-base", "--is-ancestor", round, pushed) === null) return false;
      const changed = gitOut("diff", "--name-only", round, pushed);
      return changed !== null && changed.split("\n").filter(Boolean).every((file) => DOCUMENT.test(file));
    });
    if (!covered) untested = pushed.slice(0, 7);
  }
}

const approved = Date.now() < approvedUntil;
if (hits.size && (!approved || untested)) {
  let reason = `This pushes to ${[...hits].join(" and ")}, which releases to the live site. Rule of this repository: the owner agrees to every release first.`;
  if (untested) {
    reason += ` docs/SECURITY_TESTS.md holds no security test round for commit ${untested}. Rule of this repository: no release without a round for its commit.`;
    if (approved) reason += " The standing approval does not cover a release without one.";
  }
  console.log(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "ask",
        permissionDecisionReason: reason,
      },
    }),
  );
}
