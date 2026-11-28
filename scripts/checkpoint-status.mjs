#!/usr/bin/env node
/**
 * checkpoint-status.mjs — verifies checkpoint tags and lesson ordering.
 * Usage (from the Forja repo root): node ../../scripts/checkpoint-status.mjs <course-slug> [--run]
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const slug = process.argv[2];
const shouldRun = process.argv.includes("--run");
if (!slug) {
  console.error("Usage: node ../../scripts/checkpoint-status.mjs <course-slug> [--run]");
  process.exit(1);
}

const root = process.cwd();
const courseDir = join(root, "content/courses", slug);
let course;
try {
  course = JSON.parse(readFileSync(join(courseDir, "course.json"), "utf8"));
} catch {
  console.error(`Cannot read ${courseDir}/course.json. Run from the Forja repo root.`);
  process.exit(1);
}

const prefix = course.project?.checkpointPrefix ?? "";
const testCommand = course.project?.testCommand;

function frontmatter(file) {
  const raw = readFileSync(join(courseDir, "lessons", file), "utf8");
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split("\n")) {
    const field = /^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/.exec(line);
    if (field) data[field[1]] = field[2].trim();
  }
  return data;
}

let files = [];
try {
  files = readdirSync(join(courseDir, "lessons"))
    .filter((file) => file.endsWith(".mdx"))
    .sort();
} catch {
  console.error(`No lessons directory for ${slug}.`);
  process.exit(1);
}

let tags = [];
try {
  tags = execFileSync("git", ["tag", "--list"], { cwd: root, encoding: "utf8" })
    .split("\n")
    .map((tag) => tag.trim())
    .filter(Boolean);
} catch {
  console.error("git tag failed. Run from the Forja repo root (a git repository).");
  process.exit(1);
}

const problems = [];
const lessons = files.map((file) => ({ file, ...frontmatter(file) }));

const orders = lessons.map((lesson) => Number(lesson.order));
for (const [index, order] of orders.entries()) {
  if (order !== index + 1) {
    problems.push(`lesson order is not contiguous at ${lessons[index].file} (got ${order})`);
  }
}

for (const lesson of lessons) {
  if (!lesson.checkpoint) {
    problems.push(`${lesson.file}: no checkpoint`);
    continue;
  }
  if (prefix && !lesson.checkpoint.startsWith(prefix)) {
    problems.push(`${lesson.file}: checkpoint ${lesson.checkpoint} does not start with ${prefix}`);
  }
  if (!tags.includes(lesson.checkpoint)) {
    problems.push(`${lesson.file}: tag ${lesson.checkpoint} is missing`);
  }
}

let invocation = null;
if (shouldRun) {
  if (!testCommand) {
    problems.push("course.json has no project.testCommand; cannot --run");
  } else {
    try {
      const output = execFileSync("sh", ["-c", testCommand], {
        cwd: join(root, course.project.repo),
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"],
      });
      invocation = output.trim().split("\n").slice(-3).join(" | ");
    } catch (error) {
      problems.push(`HEAD test command failed: ${testCommand}`);
      invocation = String(error.stdout ?? error.message).slice(0, 300);
    }
  }
}

console.log(`Checkpoints — ${course.title}`);
for (const lesson of lessons) {
  const tag = lesson.checkpoint ?? "(missing)";
  const present = tags.includes(tag) ? "✓ tag" : "✗ tag";
  console.log(`  ${present}  ${String(lesson.order).padStart(2, "0")}  ${tag}  ${lesson.title ?? ""}`);
}
if (invocation) console.log(`HEAD tests: ${invocation}`);

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s):`);
  for (const problem of problems) console.error(`  ✗ ${problem}`);
  process.exit(1);
}

console.log(`\nAll ${lessons.length} checkpoint(s) present.`);
