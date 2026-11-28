# Rules for Claude in this repository

This repository is one person's build of a mortgage lender for the Human Futures program. The person is learning to build and learning how a mortgage works. Read these rules every session.

## Before building anything

- Read `knowledge/lifecycle.md` to see which stage of the loan the work belongs to.
- Read the part of `knowledge/` that covers that stage. Use its terms exactly.
- Read `lessons.md`. Every line there is a correction already made. Do not repeat the mistake.

## What this lender is

- A nonbank lender that makes one kind of loan: a non-QM bank statement loan for a self-employed borrower buying a home to live in.
- Its rules are in `knowledge/humans-first-guidelines.md`, unless the person has written guidelines of their own. Theirs win.
- The borrower is Stella Bright. Her facts are in `borrower/stella-bright.json`. Load them from the file. Do not make up other facts about her.

## How to work

- Build one small thing that works, show it, and stop for the person to look.
- Where the knowledge base does not say, ask the person. Do not invent a mortgage rule.
- Use made-up data only. Never ask for or store a real person's information. Do not create a Social Security number, even a fake one that looks real.
- Say plainly what you built, what you did not, and how to open it.

## When the person corrects you

- Fix it.
- Then add one line to `lessons.md`: what was wrong, and the rule that prevents it.
