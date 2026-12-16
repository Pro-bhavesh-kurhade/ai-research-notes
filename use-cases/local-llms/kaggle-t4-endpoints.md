# Kaggle T4 & Vision-to-SVG Endpoints

[Back to Use Cases](../README.md)

## Problem & Use Case

Run an experiment on a cloud GPU and make the model callable from a client using a familiar API shape.

## Architecture / Setup

The recorded vision-to-SVG test loaded Unlimited-SVG from a Kaggle notebook using PyTorch and Transformers in bfloat16. FastAPI exposed an OpenAI-compatible route and a Cloudflare Tunnel provided the client connection. T4 inference was studied across the Kaggle sessions. The exact accelerator for the bfloat16 SVG run is unrecorded.

Keep test assets in persistent notebook inputs and rerunnable setup notes outside the session. Runtime memory and temporary files are tied to the session. Use synthetic images when testing external routing and check access controls before exposing any endpoint.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
cloud-inference-notes/
|-- notebook-outline.md
|-- compatibility.md
|-- examples/
|   `-- sample-request.json
`-- results/
    `-- deployment-log.md
```

## Benchmarks / Results

The log records a working deployment after fixing a notebook cell type issue, a Transformers compatibility import and missing model configuration defaults. It contains no repeatable per-request latency, throughput or SVG quality measurements for that endpoint.

## Key Takeaways

Record the GPU, precision, library versions and cold-start time. A tunnel adds a separate network hop. Measure model runtime and end-to-end latency independently.
