---
name: course-codebuilder
description: Build and test the complete course project first — scaffold, implement chapter by chapter, run the build and tests at every checkpoint, and tag each one.
---

# course-codebuilder

Build the finished project **before** lessons exist.

## Inputs

- `docs/courses/<slug>/interview.md` and `docs/courses/<slug>/blueprint.md`.
- The checkpoint table: tag, lesson, test command, public surface.

## Steps

1. **Scaffold** `projects/<slug>/` with the language's standard tooling (`cargo init`, `go mod init`, …). Add a `README.md` with the exact build/test/demo commands and a `.gitignore` appropriate to the language.
2. **Implement one checkpoint at a time**, in blueprint order:
   - Write the smallest working increment for the checkpoint.
   - Write tests that prove the capability (red first when practical).
   - Run format, build, and tests. Fix until green.
   - Commit: `checkpoint(<slug>): <tag> — <capability>`.
   - Tag: `git tag -a <tag> -m "<capability>"`.
   - Append the manifest row (below).
3. **Finish** with the full test suite and the demo command. Paste the real output into the manifest.

## Checkpoint manifest

Write `docs/courses/<slug>/checkpoints.md`:

```md
# Checkpoints — <course title>

| Tag | Commit | Test command | Result | Teaches | Public surface |
|---|---|---|---|---|---|
| interp-ch-01-scanner | abc1234 | cargo test | 12 passed | source → tokens | `src/scanner.rs`, `Token`, `scan` |
```

`Public surface` is what lessons may reference: files, types, functions. Keep it exact.

## Language commands

| Language | Format | Build | Test |
|---|---|---|---|
| Rust | `cargo fmt` | `cargo build` | `cargo test` |
| Go | `gofmt -w .` | `go build ./...` | `go test ./...` |
| TypeScript | project formatter | `npm run build` | `npm test` |
| C/C++ | project formatter | `make` | `make test` |

Use the project's own tooling when one exists; record the actual commands in the manifest.

## Hard rules

- A checkpoint that does not compile or fails tests is not a checkpoint.
- Tests are deterministic and offline: no network, no sleep-based races, no clock dependence.
- At least one test per checkpoint proves the new capability, not just old behaviour.
- Do not write lesson prose. Do not touch the website. Do not add a dependency the interview did not allow.
- Keep the default branch green: every commit that creates a tag must pass its test command at that commit.

## Completion criterion

Every blueprint checkpoint exists as an annotated tag, every manifest row records a green run, `git status` is clean, and the demo command output is recorded.
