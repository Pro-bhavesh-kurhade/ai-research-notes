# AI Complete OneShot Course — Study Notes

> **Source Video:** [Apna College — AI Complete OneShot Course](https://www.youtube.com/watch?v=bZxAKA69xqg)
>
> **PDF Copy:** [Apna_College_AI_OneShot_Study_Notes-v2.pdf](./Apna_College_AI_OneShot_Study_Notes-v2.pdf) · **Back to Hub:** [All AI Research Notes](../../README.md)

A beginner-friendly, 6-page structured study reference covering **23 core AI, Deep Learning, LLM, and Agentic concepts** across **10 modules**—with analogies, comparison tables, and deep-dive boxes.

---

## Table of Contents (PDF)

### Part I: Foundations & Core LLM Mechanics
1. **How AI Learns & AI vs. ML vs. Deep Learning** — Training vs. inference, pattern recognition, and core domain relationships
2. **Neural Networks & Deep Learning Mechanics** — Input/hidden/output layers, weights & biases, forward/backpropagation, and loss
3. **Large Language Models (LLMs)** — Next-token prediction and probability distributions
4. **Tokens, Tokenization & Context Window** — Token IDs, context limits (512 → ~1M tokens), and context best practices
5. **Vectors & Vector Embeddings** — Representing meaning numerically and semantic clustering

### Part II: Architectures, Engineering & Modern AI
6. **Attention Mechanism & Transformer Architecture** — Query/Key attention scores, *Attention Is All You Need*, layers, $O(n^2)$ cost, and SSMs
7. **Fine-Tuning, Self-Supervised Learning & RLHF** — Adapting base models, reinforcement learning, and human feedback alignment
8. **RAG, Vector Databases & Few-Shot Prompting** — Retrieval-augmented generation, Pinecone/Chroma/HNSW, and zero/few/many-shot prompting
9. **MCP, Context Engineering & Multimodal Models** — Model Context Protocol clients/servers and the 7 ingredients around every query
10. **AI Agents, Reasoning Models, SLMs, Distillation & Quantization** — Agentic AI, CoT/ToT/GoT, SLMs (<10B params), teacher-student distillation, and PTQ vs. QAT

---

## Quick Highlights
- **Avoid the 80–85% context window zone:** Break long tasks into fresh chats or summarize older history.
- **Why RAG still matters with 1M-token windows:** Keeps private data out of prompts and retrieves only relevant chunks.
- **Quantization memory savings:** 32-bit → 8-bit saves ~75% memory; 32-bit → 4-bit saves >87% memory.
