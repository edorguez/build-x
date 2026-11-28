# build-x

> **Give it `{language, project, level}` — it forges a complete, verified course.**

build-x is a harness-agnostic suite of agent skills that generates project-based courses for **Forja** (and any future product that honors the course schema). It works in OpenCode (primary), Claude Code, Cursor, and any harness that supports the `SKILL.md` format.

## The pipeline

```
course-interview → course-blueprint (approval gate) → course-codebuilder (build + test every checkpoint)
→ lesson-writer (one lesson per run) → diagram-maker + course-illustrator
→ course-qa (final gate)
```

The invariant that makes this different from "AI writes a tutorial": **code comes first**. The complete project is scaffolded, implemented, and tested at every chapter checkpoint *before* a single lesson is written. Lessons may only reference code that exists, compiles, and passes tests.

## Repo layout

```
skills/
├── build-x/              orchestrator (user-invoked: disable-model-invocation: true)
├── course-interview/     grill-style interview; output: docs/courses/<slug>/interview.md
├── course-blueprint/     course.json + blueprint.md + checkpoint plan; APPROVAL GATE
├── course-codebuilder/   builds & tests the finished project, tags every checkpoint
├── lesson-writer/        one lesson per run, strict anatomy, verified code only
├── diagram-maker/        Mermaid inline / SVG assets, render-validated
├── course-illustrator/   course-relevant images + vendored devicon logos
└── course-qa/            schema, checkpoints, snippet diff, anatomy, build, detector
references/
├── SCHEMA.md             the course schema contract
├── LESSON-STYLE.md       lesson anatomy, voice, depth rules
├── LESSON-TEMPLATE.mdx   the mandatory lesson skeleton
└── SITE-TARGET.md        where output lands inside the Forja repo
scripts/
├── verify-anatomy.mjs    every lesson follows the anatomy
├── verify-snippets.mjs   every titled snippet exists at its checkpoint tag
└── checkpoint-status.mjs tags exist, lesson order is contiguous
```

## Install (OpenCode)

Point OpenCode at this repo's `skills/` directory in `~/.config/opencode/opencode.jsonc`:

```jsonc
{
  "skills": ["/absolute/path/to/build-x/skills"]
}
```

OpenCode also discovers `.claude/skills` and `.agents/skills`, so the same folders work unchanged in Claude Code and most other harnesses.

## Usage

Run your agent **inside the Forja website repo**, then:

```
use build-x to create a course: Build an Interpreter in Rust, intermediate level
```

The orchestrator verifies the workspace, runs the interview, stops for blueprint approval, builds and tests the project, writes lessons one at a time, and closes with QA.

## QA scripts (run from the Forja repo root)

```sh
node <build-x>/scripts/checkpoint-status.mjs <slug> --run
node <build-x>/scripts/verify-anatomy.mjs <slug>
node <build-x>/scripts/verify-snippets.mjs <slug>
```

Each script exits non-zero with a precise message on failure. They are dependency-free Node ESM.

## Status

- [x] Phase 0 — skeleton, invocation model, references
- [x] Phase 3 — full workflows for all seven skills + QA scripts
- [ ] Phase 4 — validated end-to-end on the Interpreter in Rust course

Authoring follows mattpocock's `writing-for-agents` + `SKILL-MECHANICS` discipline: progressive disclosure, checkable-and-exhaustive completion criteria, leading words, single source of truth.

## License

MIT.
