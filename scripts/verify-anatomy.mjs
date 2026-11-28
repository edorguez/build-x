#!/usr/bin/env node
/**
 * verify-anatomy.mjs — checks every lesson against the mandatory anatomy.
 * Usage (from the Forja repo root): node ../../scripts/verify-anatomy.mjs [course-slug]
 */
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const problems = [];
const coursesDir = join(process.cwd(), "content/courses");

function fail(file, message) {
  problems.push(`${file}: ${message}`);
}

function parseFrontmatter(raw) {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (!match) return { data: {}, body: raw, block: "" };
  const data = {};
  for (const line of match[1].split("\n")) {
    const field = /^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/.exec(line);
    if (field) data[field[1]] = field[2].trim();
  }
  return { data, body: raw.slice(match[0].length), block: match[1] };
}

const requested = process.argv[2];
let courseDirs;
try {
  courseDirs = readdirSync(coursesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((name) => (requested ? name === requested : true));
} catch {
  console.error(`Cannot read ${coursesDir}. Run from the Forja repo root.`);
  process.exit(1);
}

if (requested && courseDirs.length === 0) {
  console.error(`Course not found: ${requested}`);
  process.exit(1);
}

let lessonCount = 0;

for (const course of courseDirs) {
  const lessonsDir = join(coursesDir, course, "lessons");
  let files = [];
  try {
    files = readdirSync(lessonsDir).filter((file) => file.endsWith(".mdx")).sort();
  } catch {
    fail(course, "has no lessons directory");
    continue;
  }
  if (files.length === 0) fail(course, "has no lessons");

  for (const file of files) {
    lessonCount += 1;
    const path = join(lessonsDir, file);
    const raw = readFileSync(path, "utf8");
    const { data, body, block } = parseFrontmatter(raw);
    const label = `${course}/${file}`;

    for (const field of ["title", "module", "order", "estMinutes", "checkpoint"]) {
      if (!data[field]) fail(label, `missing frontmatter field "${field}"`);
    }
    if (!/^objectives:\s*(?:\n\s+- .+)+/m.test(block)) {
      fail(label, "frontmatter needs at least one objective");
    }
    if (/^\s*#\s+/m.test(body.split("\n").slice(0, 5).join("\n"))) {
      fail(label, "body starts with an h1; the page renders the title");
    }
    if (/<Objectives/.test(body)) {
      fail(label, "body includes <Objectives/>; objectives are rendered from frontmatter");
    }
    for (const component of ["<Why", "<Challenge", "<Summary"]) {
      if (!body.includes(component)) fail(label, `missing ${component}> section`);
    }
    if (!/<Callout/.test(body)) fail(label, "missing at least one <Callout>");
    if (/\b(TODO|TBD|lorem ipsum)\b/i.test(body)) fail(label, "contains a placeholder");
    if (!body.includes("<Checkpoint") && !data.checkpoint) {
      fail(label, "no checkpoint reference");
    }
  }
}

if (problems.length === 0) {
  console.log(`Anatomy OK — ${lessonCount} lesson(s) across ${courseDirs.length} course(s).`);
  process.exit(0);
}

console.error(`Anatomy failed — ${problems.length} problem(s):`);
for (const problem of problems) console.error(`  ✗ ${problem}`);
process.exit(1);
