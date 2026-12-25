// Tests for the Bash installers (setup/linux and setup/mac, global and project).
// Each case runs an installer against a temporary home folder or a temporary repository and checks
// what it wrote, what it kept and what it printed. The folders are kept for inspection; nothing is deleted.
// The PowerShell installers are not covered: there is no PowerShell on the machine these tests run on.
// Run: node --test setup/tests/installers.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const setup = join(dirname(fileURLToPath(import.meta.url)), "..");
const SYSTEMS = { linux: "home/_USER_", mac: "Users/_USER_" };
const NAME = "tester";
const EMAIL = "1+tester@users.noreply.github.com";
const SIGNATURE = "Test & Sons | site.example";
const MARKER = "added by the claude-ready installer";

// Every document a new project gets, as paths under docs/.
const DOCUMENTS = [
  "DEVELOPMENT.md",
  "HANDOVER.md",
  "LAUNCH.md",
  "PERFORMANCE.md",
  "PRIVACY_AUDIT.md",
  "PROCESS.md",
  "QA.md",
  "SECURITY.md",
  "SECURITY_TESTS.md",
  "security/entry-points.json",
  "security/last-round.json",
  "spec/build-plan.md",
  "spec/design.md",
  "spec/spec.md",
];

const temp = (label) => mkdtempSync(join(tmpdir(), `ready-${label}-`));
const read = (...parts) => readFileSync(join(...parts), "utf8");
const count = (text, part) => text.split(part).length - 1;

function tree(dir, base = dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? tree(full, base) : [relative(base, full)];
  }).sort();
}

// Runs an installer with a home folder of its own. Standard input is empty, so it asks nothing.
function run(script, args, home) {
  const out = spawnSync("bash", [script, ...args], { input: "", encoding: "utf8", env: { ...process.env, HOME: home } });
  return { status: out.status, text: out.stdout + out.stderr };
}

for (const [system, mirror] of Object.entries(SYSTEMS)) {
  const installer = join(setup, system, "global", "install.sh");
  const source = join(setup, system, "global", mirror);
  const global = (args, home) => run(installer, args, home);
  const identity = ["--name", NAME, "--email", EMAIL, "--signature", SIGNATURE];

  test(`${system} global: a dry run changes nothing`, () => {
    const home = temp("home");
    const out = global(["--dry-run", ...identity], home);
    assert.equal(out.status, 0, out.text);
    assert.deepEqual(tree(home), []);
    assert.equal(count(out.text, "would install: "), 7, out.text);
    assert.match(out.text, /dry run: nothing was changed/);
  });

  test(`${system} global: a fresh install writes the files and fills in the identity`, () => {
    const home = temp("home");
    const out = global(identity, home);
    assert.equal(out.status, 0, out.text);
    assert.deepEqual(tree(home), [
      ".claude/AGENTS.md", ".claude/CLAUDE.md",
      ".claude/hooks/block-attribution.sh", ".claude/hooks/block-em-dash.sh", ".claude/hooks/build-workflow-reminder.sh",
      ".claude/settings.json", ".codex/AGENTS.md",
    ]);
    for (const file of [".claude/AGENTS.md", ".codex/AGENTS.md"]) {
      const rules = read(home, file);
      assert.ok(!rules.includes("{{"), `${file} still holds a placeholder`);
      assert.ok(rules.includes(`Commit only as \`${NAME} <${EMAIL}>\``), file);
      assert.ok(rules.includes(`<!-- ${SIGNATURE} -->`), file);
      assert.ok(rules.includes(`sig: ${Buffer.from(SIGNATURE).toString("base64")}`), file);
    }
    assert.equal(read(home, ".claude/settings.json"), read(source, ".claude/settings.json"));
    assert.equal(read(home, ".claude/CLAUDE.md"), read(source, ".claude/CLAUDE.md"));
    assert.ok(statSync(join(home, ".claude/hooks/block-em-dash.sh")).mode & 0o100, "hook is executable");

    const again = global(identity, home);
    assert.equal(count(again.text, "unchanged:  "), 7, again.text);
    assert.deepEqual(tree(home).filter((file) => file.includes(".bak.")), []);
  });

  test(`${system} global: an identity that was not given stays a placeholder`, () => {
    const home = temp("home");
    const out = global([], home);
    assert.equal(out.status, 0, out.text);
    const rules = read(home, ".claude/AGENTS.md");
    for (const placeholder of ["{{GIT_NAME}}", "{{GIT_EMAIL}}", "{{SIGNATURE}}", "{{SIGNATURE_B64}}"]) assert.ok(rules.includes(placeholder), placeholder);
    assert.match(out.text, /some identity values were not given/);
  });

  test(`${system} global: an empty signature is recorded as "no signature"`, () => {
    const home = temp("home");
    const out = global(["--name", NAME, "--email", EMAIL, "--signature", ""], home);
    assert.equal(out.status, 0, out.text);
    const rules = read(home, ".claude/AGENTS.md");
    assert.ok(rules.includes("### Signature\n\nNo signature is set: do not sign files and do not ask again.\n\n## 6. "), "sentence in place of the signature rules");
    assert.ok(!rules.includes("{{"), "no placeholder left");
    assert.ok(rules.includes("## 5. Code and artifacts") && rules.includes("### Light/dark toggle"), "the rest of section 5 stays");
  });

  test(`${system} global: an existing settings.json is kept byte for byte and the side file is written`, () => {
    const home = temp("home");
    const mine = JSON.stringify({ enabledPlugins: { "vibe-ready@claude-ready": true }, extraKnownMarketplaces: { "claude-ready": { source: { source: "github", repo: "owner/name" } } } }, null, 2) + "\n";
    mkdirSync(join(home, ".claude"));
    writeFileSync(join(home, ".claude", "settings.json"), mine);

    const dry = global(["--dry-run", ...identity], home);
    assert.match(dry.text, /would keep yours and write settings\.claude-ready\.json: .*settings\.json/);
    assert.deepEqual(tree(home), [".claude/settings.json"]);

    const out = global(identity, home);
    assert.equal(out.status, 0, out.text);
    assert.equal(read(home, ".claude/settings.json"), mine);
    assert.equal(read(home, ".claude/settings.claude-ready.json"), read(source, ".claude/settings.json"));
    assert.match(out.text, /kept: .*settings\.json is your own file and was not changed/);
    assert.match(out.text, /merge: .*attribution, the permission entries, the three hooks.*Never remove a key you already have/);
    assert.deepEqual(tree(home).filter((file) => file.includes(".bak.")), []);

    global(identity, home);
    assert.equal(read(home, ".claude/settings.json"), mine, "kept on a second run as well");
  });

  test(`${system} global: --replace-settings replaces settings.json and leaves a backup`, () => {
    const home = temp("home");
    const mine = '{ "enabledPlugins": { "vibe-ready@claude-ready": true } }\n';
    mkdirSync(join(home, ".claude"));
    writeFileSync(join(home, ".claude", "settings.json"), mine);

    const dry = global(["--dry-run", "--replace-settings"], home);
    assert.match(dry.text, /would replace \(backup kept\): .*settings\.json/);
    assert.equal(read(home, ".claude/settings.json"), mine);

    const out = global([...identity, "--replace-settings"], home);
    assert.equal(out.status, 0, out.text);
    assert.equal(read(home, ".claude/settings.json"), read(source, ".claude/settings.json"));
    const backups = tree(home).filter((file) => file.startsWith(".claude/settings.json.bak."));
    assert.equal(backups.length, 1, out.text);
    assert.equal(read(home, backups[0]), mine);
    assert.ok(!existsSync(join(home, ".claude", "settings.claude-ready.json")), "no side file when the file is replaced");
  });

  test(`${system} global: an existing CLAUDE.md keeps its text, and a second run does not append twice`, () => {
    const home = temp("home");
    const mine = "# My own notes\n\n- Always answer in short sentences.";
    mkdirSync(join(home, ".claude"));
    writeFileSync(join(home, ".claude", "CLAUDE.md"), mine);

    const dry = global(["--dry-run"], home);
    assert.match(dry.text, /would append to yours \(backup kept\): .*CLAUDE\.md/);
    assert.equal(read(home, ".claude/CLAUDE.md"), mine);

    const out = global(identity, home);
    assert.equal(out.status, 0, out.text);
    const first = read(home, ".claude/CLAUDE.md");
    assert.ok(first.startsWith(mine + "\n"), "the user's text comes first, unchanged");
    assert.equal(count(first, MARKER), 1);
    assert.ok(first.endsWith(read(source, ".claude/CLAUDE.md")), "the kit's text follows");
    assert.equal(count(first, "@AGENTS.md"), 1);
    const backups = tree(home).filter((file) => file.startsWith(".claude/CLAUDE.md.bak."));
    assert.equal(backups.length, 1);
    assert.equal(read(home, backups[0]), mine);

    const again = global(identity, home);
    assert.match(again.text, /unchanged: .*CLAUDE\.md/);
    assert.equal(read(home, ".claude/CLAUDE.md"), first);
    assert.equal(tree(home).filter((file) => file.startsWith(".claude/CLAUDE.md.bak.")).length, 1);
  });

  test(`${system} global: an earlier copy of the kit's CLAUDE.md is replaced, with a backup`, () => {
    const home = temp("home");
    const kit = read(source, ".claude/CLAUDE.md");
    const earlier = kit.split("\n").slice(0, 6).join("\n") + "\n\n- A line from an earlier version of the kit.\n";
    mkdirSync(join(home, ".claude"));
    writeFileSync(join(home, ".claude", "CLAUDE.md"), earlier);
    const out = global(identity, home);
    assert.equal(out.status, 0, out.text);
    assert.equal(read(home, ".claude/CLAUDE.md"), kit);
    const backups = tree(home).filter((file) => file.startsWith(".claude/CLAUDE.md.bak."));
    assert.equal(backups.length, 1);
    assert.equal(read(home, backups[0]), earlier);
  });

  test(`${system} global: an unknown option exits with 2 and changes nothing`, () => {
    for (const args of [["--dryrun"], ["--name", NAME, "-n"], ["somewhere"], ["--name"], [...identity, "--force"]]) {
      const home = temp("home");
      const out = global(args, home);
      assert.equal(out.status, 2, `${args.join(" ")}: ${out.text}`);
      assert.match(out.text, /usage: install\.sh/);
      assert.deepEqual(tree(home), [], args.join(" "));
    }
  });

  const projectInstaller = join(setup, system, "project", "install.sh");
  const template = join(setup, system, "project", "_REPO_");
  const project = (args) => run(projectInstaller, args, temp("home"));

  test(`${system} project: --dry-run changes nothing, before or after the path`, () => {
    for (const order of ["before", "after"]) {
      const repo = temp("repo");
      const out = project(order === "before" ? ["--dry-run", repo] : [repo, "--dry-run"]);
      assert.equal(out.status, 0, out.text);
      assert.deepEqual(tree(repo), [], order);
      assert.equal(count(out.text, "would install: "), tree(template).length, order);
    }
  });

  test(`${system} project: an install copies every file and never overwrites one that exists`, () => {
    const repo = temp("repo");
    writeFileSync(join(repo, "AGENTS.md"), "# Our own rules\n");
    const out = project([repo]);
    assert.equal(out.status, 0, out.text);
    assert.deepEqual(tree(repo), tree(template));
    assert.equal(read(repo, "AGENTS.md"), "# Our own rules\n");
    assert.match(out.text, /kept: .*AGENTS\.md exists and differs/);
    assert.equal(read(repo, "CLAUDE.md"), read(template, "CLAUDE.md"));
    assert.equal(read(repo, ".gitignore"), read(template, ".gitignore"));
  });

  test(`${system} project: an install delivers every document template, and the two records are valid JSON`, () => {
    const repo = temp("repo");
    const out = project([repo]);
    assert.equal(out.status, 0, out.text);
    // The list the READMEs, the playbook and the guide name. A template that is added or removed changes all of them.
    assert.deepEqual(tree(join(repo, "docs")), [...DOCUMENTS].sort());
    for (const file of DOCUMENTS.filter((name) => name.endsWith(".json"))) {
      const data = JSON.parse(read(repo, "docs", file));
      assert.equal(typeof data.about, "string", `${file} says what it is`);
      assert.ok(data.form, `${file} explains its fields`);
    }
    const round = JSON.parse(read(repo, "docs", "security", "last-round.json"));
    assert.equal(round.commit, "", "the skeleton names no commit, so it stands for no round");
    assert.deepEqual(JSON.parse(read(repo, "docs", "security", "entry-points.json")).entries, []);
  });

  test(`${system} project: an unknown option or a missing path exits with 2 and changes nothing`, () => {
    const repo = temp("repo");
    for (const args of [[repo, "--force"], ["--dryrun", repo], ["-n", repo], ["--dry-run"], [], [repo, repo]]) {
      const out = project(args);
      assert.equal(out.status, 2, `${args.join(" ")}: ${out.text}`);
      assert.match(out.text, /usage: install\.sh/);
    }
    assert.deepEqual(tree(repo), []);
  });
}
