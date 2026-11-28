// A status line for Claude Code: the model, the folder, the git branch, what this session has cost, and how full
// the context is. Claude Code sends the session's facts to this script as JSON and shows what it prints.
// See SETUP.md for how to turn it on.

import { execSync } from "node:child_process";
import path from "node:path";

let input = "";
for await (const chunk of process.stdin) input += chunk;

let facts = {};
try {
  facts = JSON.parse(input);
} catch {
  // No facts arrived: the line still prints, with what is missing left out.
}

const model = facts.model?.display_name ?? "?";
const folder = facts.workspace?.current_dir ?? facts.cwd ?? process.cwd();
const cost = facts.cost?.total_cost_usd;
const used = facts.context_window?.used_percentage;

let branch = "";
try {
  branch = execSync("git symbolic-ref --short HEAD", { cwd: folder, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch {
  // Not a git repository, or no branch yet.
}

const color = (code, text) => `\u001b[${code}m${text}\u001b[0m`;
const parts = [color(36, model), color(34, path.basename(folder))];
if (branch) parts.push(color(32, branch));
if (typeof cost === "number") parts.push(`session $${cost.toFixed(2)}`);
if (typeof used === "number") parts.push(color(used >= 80 ? 31 : 33, `context ${Math.round(used)}% used`));

process.stdout.write(parts.join(" | "));
