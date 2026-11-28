#!/usr/bin/env node
/**
 * verify-snippets.mjs — verifies every titled code block in a lesson appears
 * verbatim in the file at the lesson's checkpoint tag.
 * Usage (from the Forja repo root): node ../../scripts/verify-snippets.mjs <course-slug>
 */
import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const slug = process.argv[2];
if (!slug) {
  console.error("Usage: node ../../scripts/verify-snippets.mjs <course-slug>");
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

const lessonsDir = join(courseDir, "lessons");
const projectRepo = course.project?.repo;
if (!projectRepo) {
  console.error("course.json has no project.repo");
  process.exit(1);
}

function frontmatter(raw) {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(raw);
  if (!match) return {};
  const data = {};
  for (const line of match[1].split("\n")) {
    const field = /^([A-Za-z][A-Za-z0-9]*):\s*(.*)$/.exec(line);
    if (field) data[field[1]] = field[2].trim();
  }
  return data;
}

function fileAtTag(tag, path) {
  return execFileSync("git", ["show", `${tag}:${projectRepo}/${path}`], {
    cwd: root,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
  });
}

function normalize(lines) {
  return lines.map((line) => line.replace(/\s+$/, "")).filter((line) => line.trim() !== "");
}

const findings = [];
const counts = { verified: 0, skipped: 0, failed: 0 };

let files = [];
try {
  files = readdirSync(lessonsDir).filter((file) => file.endsWith(".mdx")).sort();
} catch {
  console.error(`No lessons directory for ${slug}.`);
  process.exit(1);
}

for (const file of files) {
  const label = `${slug}/${file}`;
  const raw = readFileSync(join(lessonsDir, file), "utf8");
  const meta = frontmatter(raw);
  const tag = meta.checkpoint;
  if (!tag) {
    findings.push(`${label}: no checkpoint in frontmatter`);
    counts.failed += 1;
    continue;
  }

  const blocks = [...raw.matchAll(/```[^\n]*\n([\s\S]*?)```/g)];
  for (const block of blocks) {
    const opening = block[0].slice(0, block[0].indexOf("\n"));
    const title = /title="([^"]+)"/.exec(opening)?.[1];
    if (!title) {
      counts.skipped += 1;
      continue;
    }

    let source;
    try {
      source = fileAtTag(tag, title);
    } catch {
      findings.push(`${label}: ${tag}:${title} not found`);
      counts.failed += 1;
      continue;
    }

    const snippet = normalize(block[1].split("\n"));
    const sourceLines = normalize(source.split("\n"));
    const snippetHasEllipsis = snippet.some((line) => line.trim() === "..." || line.trim() === "// ...");

    if (snippetHasEllipsis) {
      // Partial excerpts: verify every non-ellipsis line appears in order.
      let cursor = 0;
      let missing = null;
      for (const line of snippet) {
        if (line.trim() === "..." || line.trim() === "// ...") continue;
        const index = sourceLines.indexOf(line, cursor);
        if (index === -1) {
          missing = line;
          break;
        }
        cursor = index + 1;
      }
      if (missing) {
        findings.push(`${label}: line not found in ${tag}:${title} — ${missing.trim().slice(0, 60)}`);
        counts.failed += 1;
      } else {
        counts.verified += 1;
      }
      continue;
    }

    const joinedSource = `\n${sourceLines.join("\n")}\n`;
    const joinedSnippet = `\n${snippet.join("\n")}\n`;
    if (!joinedSource.includes(joinedSnippet)) {
      findings.push(`${label}: snippet is not an exact block in ${tag}:${title}`);
      counts.failed += 1;
    } else {
      counts.verified += 1;
    }
  }
}

if (findings.length === 0) {
  console.log(
    `Snippets OK — ${counts.verified} verified, ${counts.skipped} without file titles skipped.`,
  );
  process.exit(0);
}

console.error(`Snippets failed — ${counts.failed} problem(s):`);
for (const finding of findings) console.error(`  ✗ ${finding}`);
process.exit(1);
