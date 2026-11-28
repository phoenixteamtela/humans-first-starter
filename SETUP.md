# Set up Claude Code for the build

Do this once, in session 1, after you have cloned your copy of this repository. It takes about five minutes.

## 1. Use Opus

Everyone builds with Claude Opus, so everyone's Claude behaves the same way.

This repository already asks for it: `.claude/settings.json` sets the model to `opus`. To check, open Claude Code in this folder and type:

```
/model
```

It should say Opus. If it does not, choose Opus from the list.

## 2. Turn on the status line

The status line sits under the box you type in, on two lines. The first line is where you are and what it has cost. The second is the context: what Claude is holding in mind.

| It shows | Why you want it |
|---|---|
| The model | So you know you are on Opus |
| The folder | So you know which project Claude is working in |
| The git branch | So you know where your changes are going |
| What this session has cost | So you see what building costs |
| What the project has cost in all | Every session added up. This is the number that matters: what your lender has cost to build so far. |
| How much of the context is used | As a percent, and in thousands of tokens out of the whole window |
| How much is left to 200K | The line to stay under. Past it a session costs more a message and is harder for Claude to keep straight. It turns red when less than 20K is left. Close the session and start a new one. |
| How much is left in the whole window | When this runs out, Claude starts to forget the start of the conversation. |

The easy way: in Claude Code, in this folder, type:

```
/statusline use the script at setup/statusline.mjs in this repository, run with node
```

Claude copies the script and adds it to your own settings.

By hand: copy `setup/statusline.mjs` to the `.claude` folder in your home folder, then add this to the `settings.json` file in that same folder:

```json
{
  "statusLine": {
    "type": "command",
    "command": "node ~/.claude/statusline.mjs"
  }
}
```

The status line appears after your next message.

The project's total is kept in a small ledger on your own computer: one file a project, in the `cost-ledger` folder inside the `.claude` folder in your home folder. It holds each session's cost and nothing else.

## 3. Check it

Under the box you type in, you should see something like:

```
Opus | humans-first-starter | main | session $0.00 | project $0.00
context 3% used (26K of 1,000K) | 174K left to 200K | 974K left in the window
```

If you do, you are ready. Go to `sessions/session-1.md`.

## If something is wrong

- Nothing shows: type `node --version` in a terminal. The status line needs Node.
- The model is not Opus: type `/model` and choose it.
- Still stuck: ask Josh or Sandy.
