# GGUF, MNN & llama.cpp on 16 GB

[Back to Use Cases](../README.md)

## Problem & Use Case

Run a local chat model on a 16 GB Windows laptop and understand which compression and runtime choices affect speed and memory on a laptop or phone.

## Architecture / Setup

GGUF is a model file format commonly used with llama.cpp. Labels such as Q2, Q4 and Q5 describe different weight compression choices. MNN is a separate inference runtime with its own model packages. The Windows setup used a launcher and local chat interface, with LM Studio or llama.cpp serving a model to Open WebUI.

Start with a small compatible model and a fixed prompt. Record prompt processing (prefill) and reply generation (decode) separately. Increase context from 4,096 toward 8,192 tokens only after checking memory. Test Flash Attention, Q8_0 for the key/value cache and GPU layer offload one at a time. The cache holds information the model reuses from earlier tokens. Network features such as search or voice have their own data paths.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
local-model-notes/
|-- model-inventory.md
|-- test-matrix.csv
|-- profiles/
|   |-- laptop.md
|   `-- mobile.md
`-- results/
    |-- memory.csv
    `-- throughput.csv
```

## Benchmarks / Results

- The laptop had 16 GB RAM and an Intel Core i3-1315U. The research compared models around 0.8B, 2B–3B, 4B and 9B parameters across laptop CPU/iGPU and cloud GPU setups.
- The consolidated log reports roughly 55–160+ tokens/s across the mixed setups. The notes do not map each value to a model, device and phase, so the range cannot serve as a laptop decode benchmark.
- The saved Windows collection covered several GGUF compression levels. Full comparable speed results were unavailable. The [Moto G54 test](../mobile-and-sensing/moto-g54-offline-llms.md) gives separate MNN prefill, decode and memory figures.

## Key Takeaways

Compare the same model, prompt length and output length before attributing a speed difference to a format or setting. Model disk size, cache size and available RAM each constrain what fits.
