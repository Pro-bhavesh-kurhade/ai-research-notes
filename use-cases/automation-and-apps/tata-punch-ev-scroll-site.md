# Tata Punch EV Scroll-Driven 3D Site

[Back to Use Cases](../README.md)

## Problem & Use Case

Use a browser-based 3D concept to explain how an electric vehicle is assembled and where its battery and motor sit.

## Architecture / Setup

The design used the scroll-craft plugin in Claude Desktop or Claude Code to outline five scenes. A scroll-linked playhead would drive a procedural Three.js particle assembly and an exploded battery/motor view. The plan favored generated geometry and a low-cost static prototype, with Playwright for browser checks.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
ev-scroll-concept/
|-- scene-outline.md
|-- asset-plan.md
|-- interactions/
|   `-- scroll-playhead.md
`-- validation/
    `-- browser-checks.md
```

## Benchmarks / Results

A five-beat interactive specification was authored. The record has no deployed prototype, device frame-rate measurements or completed accessibility audit.

## Key Takeaways

Keep narrative text readable if WebGL fails or the visitor uses reduced motion. Measure rendering on mobile hardware before setting the size of the particle scene.
