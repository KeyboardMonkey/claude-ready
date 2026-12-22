// Keeps the copies in this repository identical to their one source.
//
// The sources are in plugins/vibe-ready (the plugin has to be complete on its own, because an installed plugin
// cannot read the rest of the repository). Everything under setup/<system>/ that mirrors a real path on disk
// is written from there, and so are docs/PLAYBOOK.md and this repository's own .claude/hooks.
//
//   node scripts/sync.mjs           write the copies
//   node scripts/sync.mjs --check   change nothing; exit 1 and list every copy that differs or is missing
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const check = process.argv.includes("--check");
const plugin = join(root, "plugins", "vibe-ready");
const read = (...parts) => readFileSync(join(...parts), "utf8");

function walk(dir, base = dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full, base) : [relative(base, full)];
  });
}

// target path (from the repository root) -> content
const out = new Map();

// 1. The project AGENTS.md is the project section followed by the working rules.
const rules = read(plugin, "templates", "global", "AGENTS.md");
const body = rules.slice(rules.indexOf("## 1. "));
const projectAgents = read(plugin, "templates", "parts", "AGENTS.project-head.md").trimEnd() + "\n\n" + body;
out.set("plugins/vibe-ready/templates/project/AGENTS.md", projectAgents);

// 2. The skills a project carries itself, so they work in sessions without the plugin.
const PROJECT_SKILLS = ["engineering-manager", "project-manager", "product-manager", "qa-analyst", "release-manager", "technical-writer", "security-architect"];
for (const skill of PROJECT_SKILLS) {
  out.set(`plugins/vibe-ready/templates/project/.claude/skills/${skill}/SKILL.md`, read(plugin, "skills", skill, "SKILL.md"));
}

// 3. The project template, mirrored once per system under setup/<system>/project/_REPO_/.
const SYSTEMS = { linux: "home/_USER_", mac: "Users/_USER_", windows: "Users/_USER_" };
const template = join(plugin, "templates", "project");
const projectFiles = new Map(walk(template).map((file) => [file.split("\\").join("/"), read(template, file)]));
for (const [target, text] of out) {
  const prefix = "plugins/vibe-ready/templates/project/";
  if (target.startsWith(prefix)) projectFiles.set(target.slice(prefix.length), text);
}
for (const system of Object.keys(SYSTEMS)) {
  for (const [file, text] of projectFiles) {
    // "gitignore" carries no dot inside the plugin, so that it does not act on the plugin's own folder.
    const name = file === "gitignore" ? ".gitignore" : file;
    out.set(`setup/${system}/project/_REPO_/${name}`, text);
  }
}

// 4. The user-level rules, for Claude Code and for Codex, once per system.
for (const [system, home] of Object.entries(SYSTEMS)) {
  out.set(`setup/${system}/global/${home}/.claude/AGENTS.md`, rules);
  out.set(`setup/${system}/global/${home}/.codex/AGENTS.md`, rules);
}

// 5. The playbook, readable from the top of the repository.
out.set("docs/PLAYBOOK.md", read(plugin, "references", "playbook.md"));

// 6. This repository uses the same hooks it gives to every project.
for (const [file, text] of projectFiles) {
  if (file.startsWith(".claude/hooks/")) out.set(file, text);
}

const stale = [];
for (const [target, text] of out) {
  const full = join(root, target);
  const same = existsSync(full) && readFileSync(full, "utf8") === text;
  if (same) continue;
  stale.push(target);
  if (!check) {
    mkdirSync(dirname(full), { recursive: true });
    writeFileSync(full, text);
  }
}

if (check) {
  if (stale.length) {
    console.error(`${stale.length} generated file(s) differ from their source. Run: node scripts/sync.mjs\n` + stale.map((f) => `  ${f}`).join("\n"));
    process.exit(1);
  }
  console.log(`${out.size} generated files match their sources.`);
} else {
  console.log(`${out.size} generated files, ${stale.length} written.`);
}
