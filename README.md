# AI Research & Study Notes

**Live Website:** **https://pro-bhavesh-kurhade.github.io/ai-research-notes/**

A curated, shareable knowledge base for my AI study notes, video breakdowns, research findings, PDFs, and practical AI workflows. The use-case library covers local LLMs, AI agents, automation, Android, and Wi-Fi sensing.

> Feel free to browse, download PDFs, or share any individual folder directly.

---

## Video Study Notes

| # | Topic | Creator / Source | Notes | PDF | Video |
|---|---|---|---|---|---|
| 1 | **All AI Concepts in One Video** *(Zero to Transformers & LLMs)* | CodeWithHarry | [Quick Intro](./video-notes/codewithharry-all-ai-concepts/README.md) | [Download PDF](./video-notes/codewithharry-all-ai-concepts/AI_Concepts_Study_Notes.pdf) | [Watch on YouTube](https://www.youtube.com/watch?v=CLn76c8ESq4) |
| 2 | **AI Complete OneShot Course** *(23 Core AI, LLM & Agentic Concepts)* | Apna College | [Quick Intro](./video-notes/apna-college-ai-oneshot/README.md) | [Download PDF](./video-notes/apna-college-ai-oneshot/Apna_College_AI_OneShot_Study_Notes-v2.pdf) | [Watch on YouTube](https://www.youtube.com/watch?v=bZxAKA69xqg) |

---

## Reusable AI Prompts

- **[Open Prompts Library →](./prompts/README.md)**: 20 copy-paste prompts ordered by everyday usage (*First-Principles Thinking, Anti-Yes-Man, refined 80/20 Rule, Explain Like Dhruv Rathee, Human Writing Mode, ICAI study & research templates*), complete with use cases and a quick how-to guide.

---

## Python Data & Visualization Guides

- **[Open Python Guide →](./python/README.md)** - Ready-to-run `matplotlib` scripts (diverging bar charts, clean legend pie charts), reusable chart prompts, honest Indian food-label audits, plus INR budget, SIP, and GST helpers.

---

## Practical AI Use Cases

- **[Open the Use-Case Library →](./use-cases/README.md)** - Project write-ups with setups, illustrative folder trees, and benchmark notes.
- **[Master Build & Learning Timeline →](./use-cases/README.md#master-build--learning-timeline)** - A chronological log of experiments, prototypes, and research.

---

## Repository Structure

```text
ai-research-notes/
├── prompts/                # Reusable AI prompts ordered by everyday usage
│   └── README.md
├── python/                 # Matplotlib chart guides, food audits & INR/GST helpers
│   └── README.md
├── video-notes/            # Structured notes & PDFs from AI videos/courses
│   ├── codewithharry-all-ai-concepts/
│   └── apna-college-ai-oneshot/
├── use-cases/              # Practical experiments and master timeline
│   ├── local-llms/
│   ├── ai-agents/
│   ├── automation-and-apps/
│   ├── mobile-and-sensing/
│   └── README.md
├── site/                   # Static website (GitHub Pages & Vercel ready)
│   ├── index.html
│   ├── assets/
│   ├── use-cases/          # Static project and timeline pages
│   └── LICENSE             # The Unlicense (Public Domain)
└── README.md               # Master index (this page)
```

---

## How to Share or Add New Notes
- **Share everything:** Share `https://github.com/Pro-bhavesh-kurhade/ai-research-notes`
- **Share one topic:** Open that folder (e.g., `video-notes/apna-college-ai-oneshot/`) and copy its URL or PDF link.
- **Add a new entry:** Add a subfolder in `video-notes/` (or create a new top-level folder once you have real content) with a `README.md` and optional PDFs/assets, then link it from this page. For new prompts, append them to `prompts/README.md`; for Python guides, append them to `python/README.md`.

---

## Update the Use-Case Website

Edit the project Markdown and index in `use-cases/`, then regenerate and commit the HTML in `site/use-cases/`.

```bash
python -m pip install markdown-it-py==4.2.0
python .github/scripts/build_use_cases.py
```

---

## License

Shared under [The Unlicense](./site/LICENSE) (public domain: free to copy, modify, share, and use for anything). Third-party video sources belong to their respective creators.
