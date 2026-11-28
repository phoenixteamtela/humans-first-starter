# Rules for Claude in this repository

This repository is one person's build of a mortgage lender for the Human Futures program. The person is learning to build and learning how a mortgage works. Read these rules every session.

## At the start of a session

- Read the NEXT block at the top of `tasks/todo.md`. Start from there.
- Read `tasks/lessons.md`.

## Before building anything

- Read `knowledge/lifecycle.md` to see which stage of the loan the work belongs to.
- Read the part of `knowledge/` that covers that stage. Use its terms exactly.
- Read `tasks/lessons.md`. Every line there is a correction already made. Do not repeat the mistake.

## What this lender is

- A nonbank lender that makes one kind of loan: a non-QM bank statement loan for a self-employed borrower buying a home to live in.
- Its rules are in `knowledge/humans-first-guidelines.md`, unless the person has written guidelines of their own. Theirs win.
- `humans-first/` holds the brand of Humans First, the reference lender. In session 1 the person builds Humans First with that brand. After it they stand up their own lender, with its own name and brand in a `brand.md` at the top of the repository: once that file exists, it is their lender's, and Humans First's logo and colors are not used for it.
- The borrower is Stella Bright. Her facts are in `borrower/stella-bright.json`, her answers to the application in `borrower/application-answers.json`, and her documents in `borrower/documents/`. Load them from the files. Do not make up other facts about her.
- Her bank statements are raw. Work out her income from them by the guidelines; do not copy the monthly totals from her facts file in place of doing the work.

## How to work

- Build one small thing that works, show it, and stop for the person to look.
- Where the knowledge base does not say, ask the person. Do not invent a mortgage rule.
- Use made-up data only. Never ask for or store a real person's information. Do not create a Social Security number, even a fake one that looks real.
- Say plainly what you built, what you did not, and how to open it.
- Prove it before calling it done: run it, open the page, and look. Say what was not checked.
- A step with clear inputs and outputs is plain code. Use a model inside the lender only where the next step cannot be worked out by rule, and say where.
- Commit after each thing that works, with a message that says what changed.

## When the person corrects you

- Fix it.
- Then add one line to `tasks/lessons.md`: what was wrong, and the rule that prevents it.
- If the rule is one to follow every session, add it to this file too, with who set it and the date.

## The record

The record is part of what is being built. It is how the person, their teammates, and you know what was done and why.

| File | What it holds |
|---|---|
| `CLAUDE.md` | The rules, read every session. Each rule names who set it and when. |
| `tasks/lessons.md` | Every correction: what was wrong, and the rule that keeps it fixed. |
| `tasks/todo.md` | The plan, with a NEXT block at the top that anyone could start from. |
| `docs/methodology.md` | The method log, newest first: one entry a session. |
| git | Every version of the code. |

## At the close of a session, every session

Do these when the person says they are finishing, and remind them if they forget.

1. A line in `tasks/lessons.md` for every correction of the session.
2. The NEXT block in `tasks/todo.md` rewritten: where it stands, what is next, what is open, what was not checked by hand.
3. An entry at the top of `docs/methodology.md`.
4. Everything committed and pushed.

## Rules the person has set

None yet. Add them here as they are set, each with a name and a date.
