# Session 1: your lender

Mortgage stage: sales and marketing. A lender has to be found and trusted before it can lend.

## Before you build

Do `SETUP.md`: Opus as your model, and the status line.

## Round one: Humans First opens its front door

In class everyone builds the same lender, Humans First, with the brand in `humans-first/`.

1. Read `humans-first/brand.md`. Say, in your own words, what the front door has to do.
2. Ask Claude to build it, with Humans First's logo and colors.
3. Open it. It works when a borrower can arrive and see why to choose Humans First.

## Round two: Stella starts her application

1. Stella applies at Humans First. Decide what it asks her first: who she is, her income, the home, the loan.
2. Ask Claude to build it, using `borrower/application-answers.json`. Find one thing a loan officer would get wrong or leave out, and correct it.
3. Write the correction in `tasks/lessons.md`.

A real application asks for a Social Security number. Yours leaves it out: made-up data only.

## Before you stop

Tell Claude "close the session". It writes your lessons, rewrites the NEXT block in `tasks/todo.md`, adds an entry to `docs/methodology.md`, and pushes. Read what it wrote and correct it.

## Before session 2: your own lender

Humans First was for learning the loop. Now build your own.

1. Press **Use this template** again and make a new repository for your lender.
2. Write its `brand.md`: its name, who it serves, what it promises, its colors. `humans-first/brand.md` shows what a finished one looks like.
3. Build its front door, then the application part: Stella can apply, from her file, and your lender has what it needs to answer her.
4. Read Anthropic's report "Working with AI", of 23 November 2026: https://www.anthropic.com/research/working-with-ai. Come ready to say one thing in it that changes how you think about your own work.
5. Build on purpose: say what should exist before Claude builds it, correct what it builds, and write each correction down.

## Bring back to session 2

- Your own lender, running: a name, a brand, a front door, and the application part.
- Its `tasks/lessons.md`, with every correction you made.
- Its `docs/methodology.md`, with an entry for every time you sat down to build.
- One thing about how a mortgage works that you could not answer while you built.

Session 2 finishes the application and gives Stella her Loan Estimate.
