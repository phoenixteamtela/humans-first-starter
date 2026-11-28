# Session 1: your lender

Mortgage stage: sales and marketing. A lender has to be found and trusted before it can lend.

## Before you build

Do `SETUP.md`: Opus as your model, and the status line.

## Round one: who your lender is

1. Decide your lender's name, who it serves, and what it promises. Write it in a file called `brand.md`, in your own words. `humans-first/brand.md` shows what a finished one looks like.
2. Ask Claude to build your lender's front door: the first page a borrower sees.
3. Open it. It works when a borrower can arrive and see why to choose you.

## Round two: Stella starts her application

1. Stella applies at your lender. Decide what it asks her first: who she is, her income, the home, the loan.
2. Ask Claude to build it, using `borrower/application-answers.json`. Find one thing a loan officer would get wrong or leave out, and correct it.
3. Write the correction in `tasks/lessons.md`.

A real application asks for a Social Security number. Yours leaves it out: made-up data only.

## Before you stop

Tell Claude "close the session". It writes your lessons, rewrites the NEXT block in `tasks/todo.md`, adds an entry to `docs/methodology.md`, and pushes. Read what it wrote and correct it.

## Bring back to session 2

- Your lender, further on: a name, a front door, and the start of Stella's application.
- Your `tasks/lessons.md`, with every correction you made.
- Your `docs/methodology.md`, with an entry for every time you sat down to build.
- One thing about how a mortgage works that you could not answer while you built.

Session 2 finishes the application and gives Stella her Loan Estimate.
