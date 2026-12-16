# Offline LLM Benchmarks on Moto G54

[Back to Use Cases](../README.md)

## Problem & Use Case

Check what an 8 GB Android phone can run offline and how long it takes to read a prompt and generate an answer.

## Architecture / Setup

The phone used MNN Chat for the CPU test and PocketPal for the GGUF shortlist. Prefill measures how fast the runtime processes the prompt. Decode measures how fast it produces the answer. Keep prompt and reply length fixed when comparing runs and record peak memory and device temperature alongside speed.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
phone-model-benchmarks/
|-- device.md
|-- prompts/
|   `-- sample-tasks.md
`-- results/
    |-- mnn-cpu.csv
    `-- pocketpal-shortlist.csv
```

## Benchmarks / Results

| Model or candidate | Evidence |
|---|---|
| Qwen3.5-2B MNN on CPU | 40.9 tokens/s prefill, 7.0 tokens/s decode, 1.6 GB peak RAM |
| Gemma | Run incomplete |
| Qwen3.5-4B Q4_K_M in PocketPal | 2.71 GB download shortlisted with vision support recorded. Speed and vision execution were unverified. |

## Key Takeaways

Check disk footprint and peak RAM separately. Prefill and decode answer different questions about responsiveness, so report both.
