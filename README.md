# build-x

> **Give it `{language, project, level}` — it forges a complete, verified course.**

build-x is a harness-agnostic suite of agent skills that generates project-based courses for **Forja** (and any future product that honors the course schema). It works in OpenCode (primary), Claude Code, Cursor, and any harness that supports the `SKILL.md` format.

## The pipeline

```
/interview → /blueprint (approval gate) → /codebuilder (build + test every chapter)
           → /lesson-writer (one lesson per run) → /diagram-maker + /course-illustrator
           → /course-qa (final gate)
```

The invariant that makes this different from "AI writes a tutorial": **code comes first**. The complete project is scaffolded, implemented, and tested at every chapter checkpoint *before* a single lesson is written. Lessons may only reference code that exists, compiles, and passes tests.

## Repo layout

```
skills/
├── build-x/              orchestrator (user-invoked: disable-model-invocation: true)
├── course-interview/     grill-style interview; output: interview record
├── course-blueprint/     course.json + outline + checkpoint plan; APPROVAL GATE
├── course-codebuilder/   builds & tests the finished project, tags every checkpoint
├── lesson-writer/        one lesson per run, strict anatomy, verified code only
├── diagram-maker/        Mermaid/D2/SVG, render-validated
├── course-illustrator/   course-relevant AI images + devicon language logos
└── course-qa/            schema, links, snippet↔checkpoint diff, site build
references/
├── SCHEMA.md             the course schema contract
├── LESSON-STYLE.md       lesson anatomy, voice, level calibration
└── SITE-TARGET.md        where output lands inside the Forja repo
```

## Install (OpenCode)

Global:

```sh
ln -s "$PWD/skills"/* ~/.config/opencode/skills/
```

Project-local (per course workspace):

```sh
mkdir -p .opencode && ln -s "$PWD/skills"/* .opencode/skills/
```

OpenCode also discovers `.claude/skills` and `.agents/skills`, so the same folders work unchanged in Claude Code and most other harnesses.

## Usage

```
use build-x to create a course: Build an Interpreter in Rust, intermediate level
```

The orchestrator runs the interview first. You approve the blueprint before generation starts.

## Status

- [x] Phase 0 — skeleton, invocation model, references
- [ ] Phase 3 — full workflows for all seven skills
- [ ] Phase 4 — validated end-to-end on the Interpreter in Rust course

Authoring follows mattpocock's `writing-for-agents` + `SKILL-MECHANICS` discipline: progressive disclosure, checkable-and-exhaustive completion criteria, leading words, single source of truth.

## License

MIT.
