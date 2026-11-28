# Humans First starter

The starting point for the Human Futures build: over six sessions you build a working mortgage lender and take one borrower, Stella Bright, through the whole life of her loan.

Humans First is Tela's lender and the reference. It is a nonbank lender that makes one kind of loan: a non-QM bank statement loan for self-employed borrowers.

In session 1 everyone builds on Humans First, with the brand in this repository. Before session 2 you stand up your own lender, with your own name and brand, that makes the same kind of loan.

Everything here is for teaching. Humans First is not a real lender, Stella Bright is not a real person, and the guidelines are not a real lender's guidelines.

## First steps

1. Press **Use this template** at the top of this page, then **Create a new repository**. That gives you your own copy.
2. Clone your copy to your computer.
3. Open the folder in Claude Code.
4. Do `SETUP.md`: Opus as your model, and the status line.
5. Read `sessions/session-1.md`.

## What is in here

| Where | What |
|---|---|
| `SETUP.md` | How to set up Claude Code for the build: the model and the status line. |
| `setup/statusline.mjs` | The status line's script. |
| `.claude/settings.json` | Sets the model to Opus for this repository. |
| `CLAUDE.md` | The rules Claude reads every time it works in your repository. You add to it. |
| `knowledge/lifecycle.md` | The life of a loan, stage by stage, with the real terms. |
| `knowledge/glossary.md` | The words, in plain English. |
| `knowledge/federal-rules.md` | The federal rules a home loan answers to, in plain words. |
| `knowledge/humans-first-guidelines.md` | The reference lender's guidelines for its one loan. |
| `humans-first/` | The reference lender's brand, as an example: its logo, colors, promise, and voice. |
| `borrower/stella-bright.md` | Stella's story. |
| `borrower/stella-bright.json` | Stella's facts, for your lender to load. |
| `borrower/application-answers.json` | What Stella would put on her application. |
| `borrower/documents/` | What she hands over: 12 months of bank statements, her accountant's letter, her business license. |
| `sessions/` | What to do in each session, and what to bring back. |
| `tasks/lessons.md` | Every correction you make, written down so it stays fixed. |
| `tasks/todo.md` | Your plan. Its NEXT block is where every session starts. |
| `docs/methodology.md` | Your method log: one entry a session, on how you built it. |

The knowledge base is plain files on purpose. Claude reads them directly. You do not need to find, download, or index any guide.

## The rules of the build

- Made-up data only. No real person's information goes into anything you build.
- You build the lender. Claude builds the software. You decide what is right.
- When Claude gets something wrong, correct it, then write the correction in `tasks/lessons.md` or `CLAUDE.md` so it does not happen again.
- Close every session: lessons written, the NEXT block rewritten, a log entry, everything pushed. Tell Claude "close the session" and it will do it with you.
