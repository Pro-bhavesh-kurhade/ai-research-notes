# Uncensored GGUF Model Selection with MCDA

[Back to Use Cases](../README.md)

## Problem & Use Case

Pick a model for normal local coding tasks on a 16 GB machine when memory fit, tool calls, refusals and context size all matter.

## Architecture / Setup

The study used multi-criteria decision analysis (MCDA), a weighted scorecard for comparing options. It reviewed 10 abliterated or Heretic-tuned GGUF candidates from 4B to 35B-A3B, including community Qwen variants. A separate lineup review compared DeepSeek, Kimi, Qwen and Nemotron model families.

| Criterion | Weight |
|---|---:|
| Fit within 16 GB RAM | 35% |
| OpenCode tool-call reliability | 30% |
| Low refusal rate on benign tasks | 20% |
| Usable context length | 15% |

## Folder Tree

Illustrative layout for public notes and example assets.

```text
model-selection/
|-- criteria.md
|-- candidates.csv
|-- fixtures/
|   |-- coding-tasks.md
|   `-- tool-call-cases.md
`-- scorecard.csv
```

## Benchmarks / Results

The source records the candidate count and weights. Individual scores, repeat counts and a validated winner were unavailable. The saved llmfit checkout provided another way to estimate hardware fit, with no completed report in the reviewed history.

## Key Takeaways

Use the same benign tasks and a fixed scoring scale. Check that tool calls match the expected schema. For mixture-of-experts models, track both total parameters and active parameters because memory planning still depends on the weights the runtime must load.
