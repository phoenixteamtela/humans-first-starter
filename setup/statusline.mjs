// A status line for Claude Code, on two lines. The first: the model, the folder, the git branch, what this session
// has cost, and what the whole project has cost across every session. The second: how full the context is, how much
// is left before 200K, and how much is left in the whole window. Claude Code sends the session's facts to this
// script as JSON and shows what it prints. See SETUP.md for how to turn it on.
//
// The project's total is kept in a small ledger on your own computer, one file a project, in the cost-ledger folder
// inside the .claude folder in your home folder. It holds each session's cost and nothing else.

import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, renameSync, writeFileSync } from "node:fs";
import os from "node:os";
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
const project = facts.workspace?.project_dir ?? folder;
const session = facts.session_id;
const cost = facts.cost?.total_cost_usd;
const used = facts.context_window?.used_percentage;
const tokens = facts.context_window?.total_input_tokens;
const size = facts.context_window?.context_window_size;

// The ledger: this session's cost is written beside the others (it only ever goes up), and the project's total is
// their sum. If the ledger cannot be read or written, the line still prints without the total.
let total = null;
try {
  const ledgers = path.join(os.homedir(), ".claude", "cost-ledger");
  mkdirSync(ledgers, { recursive: true });
  const file = path.join(ledgers, `${project.replace(/[^A-Za-z0-9]/g, "-")}.json`);
  let ledger = {};
  try {
    ledger = JSON.parse(readFileSync(file, "utf8"));
  } catch {
    // No ledger yet for this project.
  }
  if (session && typeof cost === "number") {
    ledger[session] = Math.max(Number(ledger[session]) || 0, cost);
    const draft = `${file}.${process.pid}`;
    writeFileSync(draft, JSON.stringify(ledger));
    renameSync(draft, file);
  }
  total = Object.values(ledger).reduce((sum, one) => sum + (Number(one) || 0), 0);
} catch {
  // The total is left out.
}

let branch = "";
try {
  branch = execSync("git symbolic-ref --short HEAD", { cwd: folder, stdio: ["ignore", "pipe", "ignore"] }).toString().trim();
} catch {
  // Not a git repository, or no branch yet.
}

const color = (code, text) => `\u001b[${code}m${text}\u001b[0m`;

// The first line: where you are and what it has cost.
const first = [color(36, model), color(34, path.basename(folder))];
if (branch) first.push(color(32, branch));
if (typeof cost === "number") first.push(`session $${cost.toFixed(2)}`);
if (typeof total === "number") first.push(color(33, `project $${total.toFixed(2)}`));

// The second line: the context. How much is used, how much is left before 200K, and how much is left in the whole
// window. 200K is the line to stay under: a session past it costs more a message and is harder for Claude to keep
// straight. The count left before it turns red when less than 20K remains.
const LINE = 200_000;
const thousands = (tokens) => `${Math.round(tokens / 1000).toLocaleString("en-US")}K`;
const second = [];
if (typeof used === "number") second.push(`context ${Math.round(used)}% used${typeof tokens === "number" && typeof size === "number" ? ` (${thousands(tokens)} of ${thousands(size)})` : ""}`);
if (typeof tokens === "number") {
  const toLine = Math.max(0, LINE - tokens);
  second.push(color(toLine < 20_000 ? 31 : 32, `${thousands(toLine)} left to 200K`));
  if (typeof size === "number") second.push(`${thousands(Math.max(0, size - tokens))} left in the window`);
}

process.stdout.write(second.length ? `${first.join(" | ")}\n${second.join(" | ")}` : first.join(" | "));
