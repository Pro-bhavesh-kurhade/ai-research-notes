# GenUI Chat App

[Back to Use Cases](../README.md)

## Problem & Use Case

Explore a chat interface that can turn a structured model response into a card or other interface component when text alone is awkward.

## Architecture / Setup

The Next.js scaffold compared a Vercel AI SDK workflow with a LangGraph workflow. Both would validate a model response against a known schema and map an allowed component type to a local renderer. The gateway study traced which steps ran on disk and which requests could reach an upstream service.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
genui-design/
|-- architecture.md
|-- schemas/
|   `-- card-example.json
|-- screens/
|   `-- fallback.md
`-- tests/
    `-- invalid-response.md
```

## Benchmarks / Results

A scaffold and architecture comparison were recorded. The source does not establish a deployed system, renderer success rate or latency benchmark.

## Key Takeaways

Start with one component and a text fallback. Keep rendering bounded by a schema and make the remote data path explicit.
