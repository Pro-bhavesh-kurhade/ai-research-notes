# OpenCode Startup Token Audit

[Back to Use Cases](../README.md)

## Problem & Use Case

Find why a fresh session consumes thousands of input tokens before the first useful task, especially when routing small requests to a local model.

## Architecture / Setup

Measure the first request in a clean session. Keep the prompt and model fixed while changing one part of startup context at a time. The audit reduced the set of loaded skills, disabled unused MCP servers and omitted tool schemas for local 4B runs that only needed chat. It also reviewed a six-thread llama-server profile with Flash Attention. The hybrid plan routed heavier coding work to a cloud model.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
startup-audit/
|-- baseline.md
|-- profiles/
|   |-- local-chat.md
|   `-- cloud-coding.md
`-- results/
    `-- token-counts.csv
```

## Benchmarks / Results

- Startup context went from about 15,800 to 6,500–7,500 input tokens in the logged configurations, a roughly 53–59% reduction.
- A separate usage snapshot logged over 739,000 input tokens across 21 requests and over 368,000 in a VS Code/OpenCode view. These were usage counters from the session.
- Cloud Nemotron research cited about 98 tokens/s. The notes do not provide a controlled comparison with the local profile.

## Key Takeaways

Measure the cost of tool schemas and instructions before tuning the model runtime. Keep a tool-enabled profile for tasks that actually need to call tools.
