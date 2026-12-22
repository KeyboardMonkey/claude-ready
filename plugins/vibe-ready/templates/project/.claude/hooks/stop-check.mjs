// When Claude is about to finish a turn: work that exists only in this folder is lost with a cloud session
// and invisible from any other computer. If something is uncommitted or unpushed, say so once.
import { execSync } from "node:child_process";

let input = "";
for await (const chunk of process.stdin) input += chunk;
let again = false;
try {
  again = !!JSON.parse(input).stop_hook_active;
} catch {}
// Said once per stop. The second time Claude has either dealt with it or explained why not.
if (again) process.exit(0);

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const git = (args) => {
  try {
    return execSync(`git ${args}`, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
};

// Outside a git repository there is nothing to say.
if (git("rev-parse --is-inside-work-tree") !== "true") process.exit(0);

const found = [];
const dirty = git("status --porcelain");
if (dirty) found.push(`${dirty.split("\n").length} uncommitted change(s)`);
const branch = git("rev-parse --abbrev-ref HEAD");
const ahead = git("rev-list --count @{upstream}..HEAD");
if (ahead === null && branch && branch !== "HEAD") found.push(`branch ${branch} has never been pushed`);
else if (Number(ahead) > 0) found.push(`${ahead} commit(s) not pushed`);

if (found.length) {
  console.log(
    JSON.stringify({
      decision: "block",
      reason: `Before stopping: ${found.join(", ")}. Commit and push to the working branch (a push to a production branch needs the owner's agreement), and bring docs/HANDOVER.md up to date. If the work is deliberately left as it is, say so and why.`,
    }),
  );
}
