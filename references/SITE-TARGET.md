# Site target — where build-x output lands in Forja

All paths are relative to the Forja repo root.

```
content/courses/<course-slug>/
├── course.json                 schema-conformant metadata (see SCHEMA.md)
├── intro.mdx                   course introduction: what you build, why, how the course works
├── conclusion.mdx              recap, interesting points, and a "Next steps" section
├── lessons/<order>-<slug>.mdx  one lesson per file, frontmatter + anatomy
└── assets/                     diagrams (.mmd/.d2/.svg), images, generated art

projects/<course-slug>/         complete finished project, buildable + tested
                                checkpoint tags: ch-01-…, ch-02-…

public/icons/<language>.svg     vendored devicons language logo
schema/course.schema.json       the versioned contract (shared with build-x)
```

## Integration rules

- Dropping a new `content/courses/<slug>/` folder in is the **only** step needed to publish a course; the site discovers it and validates it with Zod.
- **Every course includes `intro.mdx` and `conclusion.mdx`.** The intro explains what the reader is building, why it matters, and how the course works (checkpoints, progress, local project). The conclusion recaps what was learned, calls out the interesting design decisions, and ends with an actionable **Next steps** section.
- Lesson **frontmatter** is exposed by a small Vite plugin (`vite-plugins/lesson-meta.ts`) as `virtual:lesson-meta`. This keeps navigation metadata tiny while each lesson **body** is dynamically imported as its own chunk. A dev server restart picks up new lesson files.
- Never edit site code to accommodate a single course. If the schema cannot express something, bump the schema version first.
- The project directory uses the language's own tooling and standard commands (`cargo test`, `go test ./...`); CI runs them for every checkpoint tag.
- Assets are referenced relatively from the lesson file; no absolute paths, no hotlinks.
- Per-lesson share cards are generated from the lesson title/order and the course accent; the prerender step injects `og:image` for each route.

## Verification commands (from the Forja repo)

```sh
npm run validate:content                 # schema + bundle invariants
npm run check                            # lint + tests + site build
node ../../scripts/verify-anatomy.mjs <slug>
node ../../scripts/verify-snippets.mjs <slug>
node ../../scripts/checkpoint-status.mjs <slug>
npx impeccable detect http://localhost:5173   # with the dev server running
```

## Pipeline artifacts

```
docs/courses/<slug>/interview.md      confirmed interview record
docs/courses/<slug>/blueprint.md      approved module/lesson/checkpoint plan
docs/courses/<slug>/checkpoints.md    tag manifest with green test runs
docs/courses/<slug>/qa.md             final QA report
```

## Workspace detection

Run build-x from inside the Forja repo. If `schema/course.schema.json`,
`content/courses/`, or `projects/` is missing, stop and ask for the repo path
instead of creating a second site.
