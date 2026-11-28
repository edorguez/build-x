---
name: diagram-maker
description: Create course diagrams — Mermaid, D2, or hand-built SVG — and validate that they render before they are used in a lesson.
---

# diagram-maker

Produce diagrams that clarify mechanisms: tokenizer pipelines, AST shapes, memory layouts, state machines, evaluation order.

## Workflow

1. Choose the lightest medium that works: Mermaid/D2 for structure and flow, SVG for signature visuals and animation.
2. Generate the source into the lesson's `assets/` directory.
3. Render it and inspect the output. A diagram that fails to parse or renders illegibly is not done.
4. Reference it from the lesson with the `<Diagram />` component.

## Rules

- Text-based diagram sources are versioned in the repo, never only exported images.
- One idea per diagram; label every edge that carries meaning.
- Palette comes from the course's theme tokens — never hardcode colors.

## Completion criterion

Every diagram referenced by a lesson renders cleanly and is legible at lesson width.

_Status: Phase 0 skeleton; full workflow authored in Phase 3._
