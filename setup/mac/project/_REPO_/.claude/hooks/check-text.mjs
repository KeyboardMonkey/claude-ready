// After a file is written or edited: report a house-style violation in that file, with the lines,
// so it is corrected straight away. Add or remove entries in BANNED to change the house style.
import { readFileSync } from "node:fs";
import { relative, resolve } from "node:path";

const BANNED = [{ char: String.fromCharCode(0x2014), name: "an em dash", fix: "Rewrite the sentence with a comma, a colon or a full stop." }];
// Files written by tools are left as they come. Add generated files here.
const SKIP = /node_modules|[\\/]\.next[\\/]|[\\/]dist[\\/]|[\\/]build[\\/]/;
const CHECKED = /\.(ts|tsx|js|jsx|cjs|mjs|css|scss|md|mdx|json|sql|sh|ps1|py|txt|html|yml|yaml|toml)$/;

let input = "";
for await (const chunk of process.stdin) input += chunk;
let file = "";
try {
  const data = JSON.parse(input);
  file = data.tool_input?.file_path ?? data.tool_response?.filePath ?? "";
} catch {}

const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
const inside = file && !relative(root, resolve(file)).startsWith("..");

if (inside && CHECKED.test(file) && !SKIP.test(file)) {
  let text = "";
  try {
    text = readFileSync(file, "utf8");
  } catch {}
  const rows = text.split("\n");
  for (const rule of BANNED) {
    const lines = rows.flatMap((line, i) => (line.includes(rule.char) ? [i + 1] : []));
    if (lines.length) {
      console.log(
        JSON.stringify({
          decision: "block",
          reason: `${relative(root, resolve(file))} contains ${rule.name} on line ${lines.slice(0, 8).join(", ")}. This repository uses none (AGENTS.md, hard rules). ${rule.fix}`,
        }),
      );
      break;
    }
  }
}
