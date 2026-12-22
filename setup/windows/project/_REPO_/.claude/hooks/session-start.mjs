// Runs when a Claude Code session starts, resumes or is compacted.
// In a cloud session it installs the dependencies, because the container starts from a fresh clone,
// and only when a file that decides what gets installed has changed since the last successful install.
// Everywhere it prints where the project stands, so the session begins with the handover in view.
import { execFileSync, execSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const at = (...parts) => join(root, ...parts);
// git is started without a shell, so the arguments mean the same on Windows, macOS and Linux.
const git = (...args) => {
  try {
    return execFileSync("git", args, { cwd: root, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
};

// The lockfile decides the package manager. Add a line for another one.
const MANAGERS = [
  ["pnpm-lock.yaml", "pnpm install"],
  ["yarn.lock", "yarn install"],
  ["bun.lockb", "bun install"],
  ["package-lock.json", "npm install --no-audit --no-fund"],
];
const manager = MANAGERS.find(([lock]) => existsSync(at(lock)));

if (process.env.CLAUDE_CODE_REMOTE === "true" && manager && existsSync(at("package.json"))) {
  const stamp = at("node_modules", ".session-start.sha256");
  const hash = createHash("sha256");
  for (const file of [".claude/hooks/session-start.mjs", "package.json", manager[0]]) {
    try {
      hash.update(readFileSync(at(file)));
    } catch {}
  }
  const now = hash.digest("hex");
  let last = "";
  try {
    last = readFileSync(stamp, "utf8");
  } catch {}
  if (last !== now) {
    // Remove the old stamp first, so a failed install runs again next time.
    rmSync(stamp, { force: true });
    execSync(manager[1], { cwd: root, stdio: ["ignore", process.stderr, process.stderr] });
    // An install without dependencies creates no folder.
    mkdirSync(at("node_modules"), { recursive: true });
    writeFileSync(stamp, now);
  }
}

const branch = git("rev-parse", "--abbrev-ref", "HEAD") ?? "?";
const lastCommit = git("log", "-1", "--format=%h %s") ?? "none";
console.log(`${basename(root)}: on branch ${branch}, last commit: ${lastCommit}.`);
const changes = (git("status", "--porcelain") ?? "").split("\n").filter(Boolean).length;
if (changes) console.log(`There are ${changes} uncommitted changes in the working tree.`);
if (existsSync(at("package.json")) && !existsSync(at("node_modules"))) console.log("Dependencies are not installed: install them before running the checks.");
if (existsSync(at("docs", "HANDOVER.md"))) console.log("Read docs/HANDOVER.md first: it says what was done last, what is next and what waits for the owner.");
