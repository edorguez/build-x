# Lesson style guide

Voice, depth, and the mandatory anatomy for every Forja lesson.

## Audience

Intermediate developers escaping tutorial hell: they know a language's syntax but lack project experience. Calibrate to "advanced concepts, step by step" — never condescending, never assuming the project-specific knowledge.

## Voice

- Direct, warm, technical. Second person ("you").
- Explain **why** before **how** at every design fork.
- Short paragraphs; one idea each. Prefer concrete nouns over abstractions.
- No filler ("simply", "just", "obviously").

## Anatomy (mandatory order)

1. **Intro** — context, link to what the previous lesson produced. **Never repeat the lesson title as a heading in the body** — the page renders `frontmatter.title` as the page's single `h1`.
2. **Objectives** — rendered from frontmatter by the site; do not duplicate them in the body.
3. **Why this approach** — the design rationale before code.
4. **Explained code** — incremental; annotate the lines that matter; explain what the block does and why it is shaped that way.
5. **Diagrams** — mechanism visuals where prose is weak.
6. **Hints** — collapsible; for the mini-challenge and common stuck points.
7. **Gotchas / worth knowing** — language traps and uncommon idioms, placed *before* the code that would trip the reader.
8. **Mini-challenge** — predict-then-explain: change something, predict the outcome, then run it.
9. **Summary** — what was learned, why the design works, link to the green checkpoint, teaser of the next lesson.

## Depth rules

- Every significant line of new code gets an explanation, but group boilerplate.
- Define a term on first use with a `definition` callout.
- A lesson never introduces more than one new major concept.
- End every lesson functional: the checkpoint compiles and passes tests.

## Pedagogical principles (learnharness-derived)

- Measure → plan → teach → practice: prerequisites are explicit, modules form a dependency chain.
- Predict before running; repair confusion before building on it.
- Make the design feel obviously true, not merely familiar.
