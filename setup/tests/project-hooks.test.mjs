// Tests for the project hooks (plugins/vibe-ready/templates/project/.claude/hooks).
// Each case pipes a sample hook input into the script, as Claude Code does, and checks the answer.
// Run: node --test setup/tests/project-hooks.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const hooks = join(here, "..", "..", "plugins", "vibe-ready", "templates", "project", ".claude", "hooks");
const DASH = String.fromCharCode(0x2014);

function repo() {
  // A working directory that is kept for inspection; nothing is deleted.
  const dir = mkdtempSync(join(tmpdir(), "ready-hooks-"));
  const git = (...args) => execFileSync("git", args, { cwd: dir, stdio: "pipe" });
  git("init", "-q", "-b", "work");
  git("config", "user.email", "1+tester@users.noreply.github.com");
  git("config", "user.name", "tester");
  writeFileSync(join(dir, "a.txt"), "one\n");
  git("add", "-A");
  git("commit", "-q", "-m", "first");
  return { dir, git };
}

function run(hook, input, dir, env = {}) {
  const out = spawnSync("node", [join(hooks, hook)], {
    input: JSON.stringify(input),
    cwd: dir,
    encoding: "utf8",
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir, CLAUDE_CODE_REMOTE: "", ...env },
  });
  assert.equal(out.status, 0, out.stderr);
  return out.stdout.trim() ? (out.stdout.trim().startsWith("{") ? JSON.parse(out.stdout) : out.stdout) : null;
}
const bash = (command, dir) => ({ tool_name: "Bash", tool_input: { command }, cwd: dir });
const decision = (answer) => answer?.hookSpecificOutput?.permissionDecision ?? null;

test("guard-push asks for a push to a production branch", () => {
  const { dir } = repo();
  for (const command of ["git push origin HEAD:main", "git push origin work:main", "git push -u origin main", "npm test && git push origin master", "git push origin +feature:refs/heads/production"]) {
    assert.equal(decision(run("guard-push.mjs", bash(command, dir), dir)), "ask", command);
  }
});

test("guard-push is silent for a working branch and for other commands", () => {
  const { dir } = repo();
  for (const command of ["git push -u origin work", "git push", "git status", "echo main", "git log main", "git push origin feature/main-menu"]) {
    assert.equal(run("guard-push.mjs", bash(command, dir), dir), null, command);
  }
});

test("guard-push asks for a bare push while on a production branch", () => {
  const { dir, git } = repo();
  git("checkout", "-q", "-b", "main");
  assert.equal(decision(run("guard-push.mjs", bash("git push", dir), dir)), "ask");
});

test("guard-push honours a standing approval until it expires", () => {
  const { dir } = repo();
  mkdirSync(join(dir, ".claude"));
  const file = join(dir, ".claude", "release-approval.json");
  writeFileSync(file, JSON.stringify({ until: new Date(Date.now() + 3600e3).toISOString(), by: "owner" }));
  assert.equal(run("guard-push.mjs", bash("git push origin HEAD:main", dir), dir), null, "approval in force");
  writeFileSync(file, JSON.stringify({ until: new Date(Date.now() - 1000).toISOString(), by: "owner" }));
  assert.equal(decision(run("guard-push.mjs", bash("git push origin HEAD:main", dir), dir)), "ask", "approval expired");
  writeFileSync(file, "not json");
  assert.equal(decision(run("guard-push.mjs", bash("git push origin HEAD:main", dir), dir)), "ask", "broken file");
});

const reason = (answer) => answer?.hookSpecificOutput?.permissionDecisionReason ?? "";
const head = (git) => git("rev-parse", "HEAD").toString().trim();
function record(dir, git, text) {
  mkdirSync(join(dir, "docs"), { recursive: true });
  writeFileSync(join(dir, "docs", "SECURITY_TESTS.md"), text);
  git("add", "-A");
  git("commit", "-q", "-m", "record");
}

test("guard-push says when no security test round covers the pushed commit", () => {
  const { dir, git } = repo();
  const push = () => run("guard-push.mjs", bash("git push origin HEAD:main", dir), dir);
  assert.doesNotMatch(reason(push()), /security test round/, "a project without the record is asked as before");
  record(dir, git, "# Security tests\n\n### Round <n>\n\nCommit: <full hash of the release candidate>\n");
  assert.equal(decision(push()), "ask");
  assert.match(reason(push()), /no security test round for commit [0-9a-f]{7}\./, "the unfilled template");
  record(dir, git, "### Round 1\n\nCommit: 0123456789abcdef0123456789abcdef01234567\n");
  assert.match(reason(push()), /no security test round/, "a round for another commit");
});

test("guard-push accepts a round for the pushed commit, and documents changed since", () => {
  const { dir, git } = repo();
  const push = (command = "git push origin HEAD:main") => run("guard-push.mjs", bash(command, dir), dir);
  const tested = head(git);
  record(dir, git, `### Round 1\n\nCommit: ${tested}\n`);
  assert.equal(decision(push()), "ask", "the owner is still asked");
  assert.doesNotMatch(reason(push()), /security test round/, "only the record changed since the round");
  writeFileSync(join(dir, "README.md"), "notes\n");
  git("add", "-A");
  git("commit", "-q", "-m", "docs");
  assert.doesNotMatch(reason(push("git push origin work:main")), /security test round/, "documents only, short hash of the round is enough");
  writeFileSync(join(dir, "a.txt"), "changed\n");
  git("add", "-A");
  git("commit", "-q", "-m", "code");
  assert.match(reason(push()), /no security test round/, "code changed after the round");
  record(dir, git, `### Round 1\n\nCommit: ${tested}\n\n### Round 2\n\nCommit: \`${head(git).slice(0, 12)}\`\n`);
  assert.doesNotMatch(reason(push()), /security test round/, "a second round, named by a short hash");
});

test("guard-push reads the record template as it ships: no round until its block is filled in", () => {
  const { dir, git } = repo();
  const push = () => run("guard-push.mjs", bash("git push origin HEAD:main", dir), dir);
  const template = readFileSync(join(hooks, "..", "..", "docs", "SECURITY_TESTS.md"), "utf8");
  const line = "Commit: <full hash of the release candidate>";
  assert.equal(template.split(line).length - 1, 1, "the block to copy has exactly one line for the commit");
  const tested = head(git);
  record(dir, git, template);
  assert.match(reason(push()), /no security test round for commit [0-9a-f]{7}\./, "the template holds no round");
  record(dir, git, template.replace(line, `Commit: ${tested}`));
  assert.doesNotMatch(reason(push()), /security test round/, "the same block with the tested commit filled in");
});

test("guard-push asks in spite of a standing approval when the round is missing", () => {
  const { dir, git } = repo();
  mkdirSync(join(dir, ".claude"));
  writeFileSync(join(dir, ".claude", "release-approval.json"), JSON.stringify({ until: new Date(Date.now() + 3600e3).toISOString(), by: "owner" }));
  git("add", "-A");
  git("commit", "-q", "-m", "approval");
  const push = () => run("guard-push.mjs", bash("git push origin HEAD:main", dir), dir);
  const tested = head(git);
  record(dir, git, "### Round 1\n\nCommit: <hash>\n");
  assert.equal(decision(push()), "ask");
  assert.match(reason(push()), /standing approval does not cover/);
  record(dir, git, `### Round 1\n\nCommit: ${tested}\n`);
  assert.equal(push(), null, "approval in force and the round recorded");
  assert.equal(run("guard-push.mjs", bash("git push -u origin work", dir), dir), null, "a working branch is never asked about");
});

test("block-attribution denies attribution in commits and pull requests", () => {
  const { dir } = repo();
  writeFileSync(join(dir, "msg.txt"), "Fix bug\n\nCo-Authored-By: Claude <noreply@anthropic.com>\n");
  writeFileSync(join(dir, "body.md"), "Summary\n\nGenerated with [Claude Code](https://claude.com/claude-code)\n");
  for (const command of [
    'git commit -m "Fix" -m "Co-Authored-By: Claude <noreply@anthropic.com>"',
    'git commit -m "Fix. Generated with Claude Code"',
    "git commit -F msg.txt",
    "git commit --file=msg.txt",
    'gh pr create --title "x" --body-file body.md',
    'gh pr create --title "x" --body "Claude-Session: https://claude.ai/code/session_1"',
    'git -c user.name=a commit -m "Co-authored-by: GitHub Copilot <c@example.com>"',
    'git commit -m "done \u{1F916}"',
  ]) {
    assert.equal(decision(run("block-attribution.mjs", bash(command, dir), dir)), "deny", command);
  }
});

test("block-attribution lets ordinary commands and people through", () => {
  const { dir } = repo();
  writeFileSync(join(dir, "clean.txt"), "Fix bug\n\nPlain message.\n");
  for (const command of [
    'git commit -m "Fix the claim form"',
    'git commit -m "Pair work" -m "Co-Authored-By: Hanai Sato <h@example.com>"',
    "git commit -F clean.txt",
    'gh pr create --title "Add AI summary feature" --body "Adds the summary"',
    'echo "Co-Authored-By: Claude"',
    "git status",
  ]) {
    assert.equal(run("block-attribution.mjs", bash(command, dir), dir), null, command);
  }
  assert.equal(run("block-attribution.mjs", bash('git commit -m "Co-Authored-By: Claude"', dir), dir, { CLAUDE_ALLOW_ATTRIBUTION: "1" }), null, "switch");
});

test("check-text reports a banned character with its line", () => {
  const { dir } = repo();
  const file = join(dir, "note.md");
  writeFileSync(file, `fine\nnot fine ${DASH} here\n`);
  const answer = run("check-text.mjs", { tool_name: "Write", tool_input: { file_path: file } }, dir);
  assert.equal(answer.decision, "block");
  assert.match(answer.reason, /note\.md .* line 2/);
});

test("check-text is silent for clean files, other types and files outside the project", () => {
  const { dir } = repo();
  const clean = join(dir, "clean.md");
  writeFileSync(clean, "fine\n");
  assert.equal(run("check-text.mjs", { tool_input: { file_path: clean } }, dir), null);
  const binary = join(dir, "x.png");
  writeFileSync(binary, DASH);
  assert.equal(run("check-text.mjs", { tool_input: { file_path: binary } }, dir), null);
  const other = repo();
  const outside = join(other.dir, "o.md");
  writeFileSync(outside, DASH);
  assert.equal(run("check-text.mjs", { tool_input: { file_path: outside } }, dir), null);
  assert.equal(run("check-text.mjs", { tool_input: {} }, dir), null);
});

test("stop-check speaks once about uncommitted and unpushed work", () => {
  const { dir } = repo();
  const first = run("stop-check.mjs", {}, dir);
  assert.equal(first.decision, "block");
  assert.match(first.reason, /never been pushed/);
  writeFileSync(join(dir, "b.txt"), "two\n");
  assert.match(run("stop-check.mjs", {}, dir).reason, /1 uncommitted change/);
  assert.equal(run("stop-check.mjs", { stop_hook_active: true }, dir), null);
});

test("stop-check is silent when everything is pushed, and outside a repository", () => {
  const { dir, git } = repo();
  const remote = mkdtempSync(join(tmpdir(), "ready-remote-"));
  execFileSync("git", ["init", "-q", "--bare"], { cwd: remote });
  git("remote", "add", "origin", remote);
  git("push", "-q", "-u", "origin", "work");
  assert.equal(run("stop-check.mjs", {}, dir), null);
  const plain = mkdtempSync(join(tmpdir(), "ready-plain-"));
  assert.equal(run("stop-check.mjs", {}, plain), null);
});

test("session-start prints the state and points to the handover", () => {
  const { dir } = repo();
  mkdirSync(join(dir, "docs"));
  writeFileSync(join(dir, "docs", "HANDOVER.md"), "# Handover\n");
  const out = run("session-start.mjs", {}, dir);
  assert.match(out, /on branch work, last commit: [0-9a-f]+ first/);
  assert.match(out, /1 uncommitted changes/);
  assert.match(out, /Read docs\/HANDOVER\.md first/);
});

test("session-start installs in a cloud session only when the lockfile changed", () => {
  const { dir } = repo();
  writeFileSync(join(dir, "package.json"), JSON.stringify({ name: "x", version: "1.0.0", private: true }));
  writeFileSync(join(dir, "package-lock.json"), JSON.stringify({ name: "x", version: "1.0.0", lockfileVersion: 3, requires: true, packages: { "": { name: "x", version: "1.0.0" } } }));
  mkdirSync(join(dir, ".claude", "hooks"), { recursive: true });
  run("session-start.mjs", {}, dir, { CLAUDE_CODE_REMOTE: "true" });
  const stamp = join(dir, "node_modules", ".session-start.sha256");
  const first = execFileSync("node", ["-e", `process.stdout.write(require("fs").readFileSync(${JSON.stringify(stamp)},"utf8"))`], { encoding: "utf8" });
  assert.match(first, /^[0-9a-f]{64}$/);
  run("session-start.mjs", {}, dir, { CLAUDE_CODE_REMOTE: "true" });
  writeFileSync(join(dir, "package.json"), JSON.stringify({ name: "x", version: "1.0.1", private: true }));
  run("session-start.mjs", {}, dir, { CLAUDE_CODE_REMOTE: "true" });
  const second = execFileSync("node", ["-e", `process.stdout.write(require("fs").readFileSync(${JSON.stringify(stamp)},"utf8"))`], { encoding: "utf8" });
  assert.notEqual(first, second);
});
