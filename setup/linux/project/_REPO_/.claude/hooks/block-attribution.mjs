// Before a shell command runs: commits, tags, pull requests, issues and releases carry no reference to an AI tool
// as author or contributor. Looks at the command itself and at a message file passed to it, and denies the call
// when it finds one. Says nothing for everything else.
// Turn off for one shell session: CLAUDE_ALLOW_ATTRIBUTION=1
import { readFileSync } from "node:fs";
import { isAbsolute, join } from "node:path";

if (process.env.CLAUDE_ALLOW_ATTRIBUTION === "1") process.exit(0);

const TOOLS = "claude|anthropic|chatgpt|openai|codex|copilot|cursor|gemini|aider|devin|ai";
const PATTERNS = [
  [new RegExp(`co-authored-by:[^\\n]*\\b(${TOOLS})\\b`, "i"), "a Co-Authored-By trailer naming an AI tool"],
  [new RegExp(`generated (with|by) \\[?(${TOOLS})\\b`, "i"), 'a "Generated with" line'],
  [/noreply@anthropic\.com/i, "an AI tool's commit address"],
  [/claude-session:|claude\.ai\/code\/session/i, "a session trailer or session link"],
  [/\u{1F916}/u, "a robot emoji"],
];
// Commands that write something other people will read.
const WRITES = /\bgit\s+(-\S+\s+\S+\s+)*(commit|tag|merge|notes|revert|cherry-pick)\b|\bgh\s+(pr|issue|release|api)\b/;

let input = "";
for await (const chunk of process.stdin) input += chunk;
let command = "";
let cwd = process.cwd();
try {
  const data = JSON.parse(input);
  command = data.tool_input?.command ?? "";
  cwd = data.cwd || cwd;
} catch {}

if (WRITES.test(command)) {
  let text = command;
  // A message can come from a file: -F, --file, --body-file, --notes-file.
  for (const m of command.matchAll(/(?:\s-F|--file|--body-file|--notes-file)[=\s]+("([^"]+)"|'([^']+)'|(\S+))/g)) {
    const file = m[2] ?? m[3] ?? m[4];
    if (!file || file === "-") continue;
    try {
      text += "\n" + readFileSync(isAbsolute(file) ? file : join(cwd, file), "utf8");
    } catch {}
  }
  const hit = PATTERNS.find(([pattern]) => pattern.test(text));
  if (hit) {
    console.log(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: `This command carries ${hit[1]}. Rule of this repository: no reference to an AI tool as author or contributor in commits, pull requests, issues or releases. Remove it and run the command again.`,
        },
      }),
    );
  }
}
