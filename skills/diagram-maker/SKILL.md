---
name: diagram-maker
description: Create course diagrams — Mermaid, D2, or hand-built SVG — and validate that they render before they are used in a lesson.
---

# diagram-maker

Produce diagrams that clarify mechanisms: tokenizer pipelines, AST shapes, memory layouts, state machines, evaluation order.

## Medium

- **Mermaid** for flow, pipelines, trees, and state. Write it inline in the lesson with `<Diagram code={...} caption="..." />`; the source is versioned in the MDX and rendered by the site.
- **SVG** for signature visuals or anything Mermaid cannot express. Save the file under `content/courses/<slug>/assets/` and reference it with `<Diagram type="svg" src="..." alt="..." caption="..." />`.
- **D2** is allowed for authoring, but export it to SVG before referencing; the site renders Mermaid and SVG natively.

## Steps

1. State the one idea the diagram must convey. If you need two ideas, make two diagrams.
2. Choose the lightest medium that conveys it.
3. Write the source; label every edge that carries meaning.
4. Render or preview it: for Mermaid, open the lesson route and confirm the SVG appears; for SVG, open the asset.
5. Check legibility at 390px and 1440px; simplify rather than shrink.
6. Add a caption that states the takeaway, and alt text for SVG.

## Rules

- Mermaid `style` directives may use the course accent hex and the paper/ink colors; never invent a palette.
- One diagram per idea; no decorative diagrams.
- Keep node labels short; move explanations into the caption or prose.
- A diagram that fails to parse or renders illegibly is not done.
- Do not use AI-generated images for technical mechanisms — that is this skill's job.

## Completion criterion

Every planned diagram exists in the lesson or assets, renders cleanly at both widths, has a caption, and (for SVG) alt text.
