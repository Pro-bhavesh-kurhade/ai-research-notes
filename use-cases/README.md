# AI Research Use Cases

Practical notes on what I built, tested, designed and studied. Each write-up explains the problem, setup, project layout, results and lessons.

[Back to Repository Overview](../README.md) · [Jump to the Master Build & Learning Timeline](#master-build--learning-timeline)

## Local LLMs

Model formats, memory tuning, cloud inference and model selection.

- [GGUF, MNN & llama.cpp on 16 GB](./local-llms/gguf-mnn-and-llama-cpp.md)
- [Kaggle T4 & Vision-to-SVG Endpoints](./local-llms/kaggle-t4-endpoints.md)
- [Uncensored GGUF Model Selection with MCDA](./local-llms/model-selection-mcda.md)

## AI Agents

Coding tools, MCP, startup token costs and desktop computer use.

- [Coding Agents & MCP Setup](./ai-agents/coding-agents-and-mcp.md)
- [Desktop Computer Use with Freefall & Skydive](./ai-agents/desktop-computer-use.md)
- [OpenCode Startup Token Audit](./ai-agents/opencode-startup-tokens.md)

## Automation & Apps

Document workflows, Windows apps, web prototypes and Android TV.

- [Kotlin Drive Media Viewer for Android TV](./automation-and-apps/android-tv-drive-viewer.md)
- [Bank Statement Inventory with Python](./automation-and-apps/bank-statement-inventory.md)
- [GenUI Chat App](./automation-and-apps/generative-ui-app.md)
- [OCR Invoice Fixtures & Sector Charts](./automation-and-apps/ocr-invoices-and-sector-charts.md)
- [RustyFiles, RustDesk & Quill on Windows](./automation-and-apps/rust-desktop-apps.md)
- [Tata Punch EV Scroll-Driven 3D Site](./automation-and-apps/tata-punch-ev-scroll-site.md)

## Mobile & Sensing

Offline mobile models, Vulkan diagnostics and Wi-Fi sensing.

- [iDroid Vulkan Diagnostics on Android](./mobile-and-sensing/idroid-vulkan-diagnostics.md)
- [Offline LLM Benchmarks on Moto G54](./mobile-and-sensing/moto-g54-offline-llms.md)
- [Wi-Fi CSI & RSSI Sensing with RavenScope and RuView](./mobile-and-sensing/wifi-csi-rssi-sensing.md)

## Master Build & Learning Timeline

This table combines the consolidated Gemini and ChatGPT timeline with the more granular ChatGPT log and earlier milestones from the project history. Related entries use the most precise available time. Project history dates may come from chat records, Git or the appearance of a local copy. Dated ranges are ordered by their start, time ranges use their start time, and entries without a clock time follow timed entries for the same date. Undated sessions appear last.

| Date | Time | Source | Focus Area | What I Built & Learned | Tools & Tech Stack |
|---|---|---|---|---|---|
| 12 Dec 2025 | — | Project history | First website request | Requested a website in a saved Gemini session. A matching build was unverified. | Gemini |
| 27 Mar 2026 | — | Project history | [Early OCR study](./automation-and-apps/ocr-invoices-and-sector-charts.md) | Explored reading scanned text with Python. | Python, OCR |
| Apr–May 2026 | — | Project history | Early automation study | Discussed GitHub, spreadsheet automation and an expense tracker. | GitHub, VBA |
| Jun–Jul 2026 | — | Project history | Tracker and monitoring ideas | Explored an annual tracker, market monitoring and a video downloader. | Spreadsheets, media tooling |
| 6–28 Aug 2026 | — | Project history | Python and PDF experiments | Checked Python 3.14, explored bookmarks and chapter splitting, and received a racing game example. | Python, PDF |
| 29 Sep–1 Oct 2026 | — | Project history | Investment calculator and file sorting | Designed an example recurring-investment calculator and explored automatic file sorting. | Python, file automation |
| 12–21 Oct 2026 | — | Project history | [InvoiceDesk and early app files](./automation-and-apps/ocr-invoices-and-sector-charts.md) | InvoiceDesk appeared in Git. Copies of calculator, Drive scanner and early Tally project folders were recorded. | Git, Drive, Tally |
| 23–24 Oct 2026 | — | Project history | First portfolio and recruitment site history | Website histories began. A GitHub Pages error and Android TV setup were investigated. | GitHub Pages, Android TV |
| 1–5 Nov 2026 | — | Project history | Library and TV utilities | Collected tax chapters, saved CleanYourTV and prepared a document index. | PDF, Android TV, ADB |
| 7–9 Nov 2026 | — | Project history | Event and travel sites | Travel archive and competition sites appeared in Git. | Git, static sites |
| 18–30 Nov 2026 | — | Project history | Media and planning files | Saved media project material and a study planner. | Local project records |
| 07 Dec 2026 | 12:49–12:55 | Gemini | [Local gateways, privacy and GenUI](./automation-and-apps/generative-ui-app.md) | Mapped how a local gateway routes requests upstream, checked local versus remote data handling and cleaned up web and CLI dependencies and caches. | Claude Desktop, Free Claude Code, OpenUI, Next.js, PowerShell |
| 08 Dec 2026 | 11:57 | Gemini | [Windows local runtime cleanup](./local-llms/gguf-mnn-and-llama-cpp.md) | Stopped residual Ollama services and inventoried standalone GGUF weights before cleanup. | PowerShell, Ollama, GGUF |
| 09 Dec 2026 | 07:39–07:52 | Gemini | [Vision-to-SVG deployment and Kaggle debugging](./local-llms/kaggle-t4-endpoints.md) | Deployed Unlimited-SVG behind an OpenAI-compatible API. Resolved notebook, library and model-default issues. Recorded over 739k input tokens across 21 requests and over 368k in a VS Code/OpenCode view. | Kaggle GPU, Transformers, PyTorch, FastAPI, Cloudflare Tunnel, Google AI Studio |
| 9–11 Dec 2026 | — | Project history | [Windows local chat launcher](./local-llms/gguf-mnn-and-llama-cpp.md) | A launcher, local chat interface and compressed model collection were recorded. The lineup and statement planning sessions appear individually below. | llama.cpp, Python, HTML, GGUF |
| 10 Dec 2026 | 02:51–03:00 | Gemini | [Local LLM tuning and sizing](./local-llms/gguf-mnn-and-llama-cpp.md) | Compared 0.8B through 9B models across a 16 GB laptop and Kaggle T4. The mixed log reports roughly 55–160+ tokens/s. Studied Flash Attention, Q8_0 cache, GPU layers, 4,096–8,192 context, terse prompting, and search and voice in Open WebUI. | llama.cpp, LM Studio, Open WebUI, Qwen, Llama, Gemma |
| 10 Dec 2026 | 05:30–05:57 | Gemini | [Uncensored model MCDA](./local-llms/model-selection-mcda.md) | Compared ten 4B–35B-A3B GGUF variants with weights of 35% RAM fit, 30% tool calling, 20% benign-task refusal and 15% context. | HauhauCS Qwen3.5, Heretic GGUF, OpenCode |
| 11 Dec 2026 | Project Thread | ChatGPT | [AI model lineup research](./local-llms/model-selection-mcda.md) | Compared DeepSeek, Kimi, Qwen and Nemotron lineups, naming and suitability. | MCDA, local LLMs |
| 11 Dec 2026 | Project Thread | ChatGPT | [Bank statement automation](./automation-and-apps/bank-statement-inventory.md) | Designed a report-only scan across local drives and Google Drive, with a master inventory and an approval step for later changes. | Python, Google Drive Desktop, OpenCode, Ollama, OpenRouter |
| 12 Dec 2026 | — | Project history | Public web work and reference files | An event site appeared in Git. A study guide and employer research directory were prepared. | Git, research notes |
| 13 Dec 2026 | 11:31 IST | ChatGPT | [Mobile model selection](./mobile-and-sensing/moto-g54-offline-llms.md) | Confirmed the Moto G54 has 8 GB RAM and evaluated offline model size and memory requirements. | Android, MNN Chat |
| 13 Dec 2026 | 13:08 IST | ChatGPT | [Mobile CPU benchmark](./mobile-and-sensing/moto-g54-offline-llms.md) | Recorded Qwen3.5-2B-MNN at 40.9 tokens/s prefill, 7.0 tokens/s decode and 1.6 GB peak RAM. Gemma results were incomplete. | MNN, Qwen, Gemma |
| 13 Dec 2026 | 19:26 IST | ChatGPT | [PocketPal shortlist](./mobile-and-sensing/moto-g54-offline-llms.md) | Selected a 2.71 GB Qwen3.5-4B Q4_K_M candidate with vision support. | PocketPal, GGUF, Hugging Face |
| 13 Dec 2026 | — | Project history | [Router and network reports](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Saved router measurements and network reports. The individual phone benchmarks appear above. | PowerShell, Node.js, CSV, JSON |
| 13 Dec 2026 | Project Thread | ChatGPT | [Agent permissions](./ai-agents/desktop-computer-use.md) | Investigated device control and permission prompts. | Android, AI agents |
| 14 Dec 2026 | — | Project history | [Invoice and AI library updates](./automation-and-apps/ocr-invoices-and-sector-charts.md) | Updated invoice checks, saved a synthetic scan, worked on audit reading layouts and organized the AI study library. | Python, PDF, Git |
| 15 Dec 2026 | 13:35 IST | ChatGPT | [Wi-Fi sensing test plan](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Planned an empty-room baseline and a walking test with a laptop and router. | RavenScope, Windows |
| 15 Dec 2026 | 14:25 IST | ChatGPT | [Sensing repo comparison](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Compared calibration and Windows backend support across three repos. | RuView, SignalSense, RavenScope |
| 15 Dec 2026 | 14:30 IST | ChatGPT | [RuView guide](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Investigated Windows setup and how received signal strength can indicate movement. | RuView, RSSI |
| 15 Dec 2026 | 14:37 IST | ChatGPT | [Explaining Sam Altman's demo](./ai-agents/desktop-computer-use.md) | Explored live screen observation, desktop actions, streaming feedback and latency. | OpenAI Skydive, multimodal AI |
| 15 Dec 2026 | 14:44 IST | ChatGPT | [RavenScope test](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Observed one link, 2.8 Hz and a STILL reading. The run used ping proxy data, so human detection remained unverified. | RavenScope, Python |
| 15 Dec 2026 | 15:50 IST | ChatGPT | [Apple services on Android](./mobile-and-sensing/idroid-vulkan-diagnostics.md) | Reviewed hosted and self-hosted iMessage and FaceTime options. | OpenBubbles, BlueBubbles |
| 15 Dec 2026 | 16:52 IST | ChatGPT | [iDroid device check](./mobile-and-sensing/idroid-vulkan-diagnostics.md) | Checked 8 GB RAM, kernel 5.10.240 and 42.2 GB free space against a stated 50 GB requirement. | Moto G54, Android, iDroid |
| 15 Dec 2026 | 17:06 IST | ChatGPT | [iDroid graphics failure](./mobile-and-sensing/idroid-vulkan-diagnostics.md) | Traced the failed launch to the PowerVR driver reporting Vulkan 1.1.170 against a Vulkan 1.3 runtime requirement. | iDroid, Vulkan, PowerVR BXM-8-256 |
| 15 Dec 2026 | 17:11 IST | ChatGPT | [Android process limits](./mobile-and-sensing/idroid-vulkan-diagnostics.md) | Investigated child-process limits and checked battery optimisation. | Android |
| 15 Dec 2026 | 18:26 IST | ChatGPT | [Local computer-use agents](./ai-agents/desktop-computer-use.md) | Ranked candidates for an i3-1315U laptop with 16 GB RAM. Compared browser-specialised and desktop-control tools. | Fara, Agent S, UI-TARS, Open Interpreter |
| 15 Dec 2026 | 18:43 IST | ChatGPT | [AI ecosystem and adoption](./ai-agents/coding-agents-and-mcp.md) | Mapped model, assistant, coding and computer-use categories. Applied Pareto analysis to reported AI-chat traffic. | ChatGPT, Gemini, Claude, Grok |
| 15 Dec 2026 | — | Project history | [AI library and sector records](./automation-and-apps/ocr-invoices-and-sector-charts.md) | Saved sector data and added a twentieth prompt to the study library. The device, sensing and agent sessions appear above. | Git, CSV |
| 15 Dec 2026 | Project Thread | ChatGPT | [Agent architecture](./ai-agents/coding-agents-and-mcp.md) | Compared models, development environments, agent frameworks and execution tools. | Dots, Muse, Antigravity, Skydive, Open Interpreter |
| 15 Dec 2026 | Project Thread | ChatGPT | [Sensing UI](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Reviewed dashboard usability and automatic calibration options. | Impeccable, RavenScope |
| 15 Dec 2026 | Project Thread | ChatGPT | [Synthetic invoice workflow](./automation-and-apps/ocr-invoices-and-sector-charts.md) | Reviewed PDF generation and scan effects for OCR test data. | Python, ReportLab, PyMuPDF, NumPy, Pillow |
| 15 Dec 2026 | Project Thread | ChatGPT | [Sector performance visualisation](./automation-and-apps/ocr-invoices-and-sector-charts.md) | Specified six return periods, a heatmap, diverging bars, verified market data and PNG/PDF exports. | Python, Matplotlib, Pandas, NSE |
| 15 Dec 2026 | Project Thread | ChatGPT | [Through-wall sensing research](./mobile-and-sensing/wifi-csi-rssi-sensing.md) | Requested a plain-language article for an Indian audience. | Video research, technical writing |
| 15 Dec 2026 | Project Thread | ChatGPT | [Galaxy M32 custom ROMs](./mobile-and-sensing/idroid-vulkan-diagnostics.md) | Explored device compatibility and firmware choices. | Android, Samsung |
| 16 Dec 2026 | 00:42 IST | ChatGPT | [Rust fundamentals](./automation-and-apps/rust-desktop-apps.md) | Explored syntax, ownership, borrowing and Cargo from a Python background. | Rust, Cargo, Python |
| 16 Dec 2026 | 00:43 IST | ChatGPT | [RustyFiles research](./automation-and-apps/rust-desktop-apps.md) | Reviewed the developer's 237 ms versus 1,148 ms listing benchmark for 100,000 files. | RustyFiles, Windows Explorer, GitHub |
| 16 Dec 2026 | 00:51 IST | ChatGPT | [Freefall vs Skydive](./ai-agents/desktop-computer-use.md) | Compared operating system support and release availability. Later guidance reported a Windows preview for Freefall. | Freefall, Skydive |
| 16 Dec 2026 | 08:34 IST | ChatGPT | [RustPython architecture](./automation-and-apps/rust-desktop-apps.md) | Investigated embedding, portability and why RustPython was created. | RustPython, CPython, WebAssembly |
| 16 Dec 2026 | 08:35 IST | ChatGPT | [Interpreter comparison](./automation-and-apps/rust-desktop-apps.md) | Ranked five runtimes by suitability. The scores were judgment-based. | CPython, PyPy, GraalPy, RustPython, MicroPython |
| 16 Dec 2026 | 08:35 IST | ChatGPT | [Rust learning plan](./automation-and-apps/rust-desktop-apps.md) | Outlined 30 days of practice through a financial file-processing project. | Rust, Cargo, CSV, JSON |
| 16 Dec 2026 | 09:53 IST | ChatGPT | [Repo Tryout Roadmap](./automation-and-apps/rust-desktop-apps.md) | Sequenced repo trials across Rust, Windows apps, Python integration, local AI and Android. Proposed a reconciliation capstone. | GitHub, Rust, Python |
| 16 Dec 2026 | 09:59 IST | ChatGPT | [Install Freefall Guide](./ai-agents/desktop-computer-use.md) | Prepared an Antigravity prompt for installer verification and demo testing. Installation status remained unconfirmed. | Antigravity, Freefall, Windows MSI |
| 16 Dec 2026 | 10:19 IST | ChatGPT | [Freefall Overview](./ai-agents/desktop-computer-use.md) | Mapped screen capture, model decisions, approval, mouse and keyboard actions, and verification. Reviewed resource requirements. | Freefall, Windows |
| 16 Dec 2026 | 10:27 IST | ChatGPT | [AI shopping comparison](./ai-agents/desktop-computer-use.md) | Compared Freefall, Skydive and ChatGPT for product research. | Freefall, Skydive, ChatGPT |
| 16 Dec 2026 | 10:38 IST | ChatGPT | [Amazon shopping test](./ai-agents/desktop-computer-use.md) | Shortlisted five gym shoes at ₹568 to ₹999 through ChatGPT. Explored fit returns and outstanding seller checks. | ChatGPT, Amazon |
| 16 Dec 2026 | 10:55 IST | ChatGPT | [RustDesk installation](./automation-and-apps/rust-desktop-apps.md) | Reported installing RustDesk after comparing Android-to-PC remote control options. | RustDesk, Windows, Android |
| 16 Dec 2026 | 11:10 IST | ChatGPT | [Quill RAM comparison](./automation-and-apps/rust-desktop-apps.md) | Installed Quill and compared 129 MB with Telegram Desktop's 443.5 MB, a 70.9% reduction in that snapshot. | Quill, Telegram Desktop |
| 16 Dec 2026 | 11:34 IST | ChatGPT | [RustyFiles benchmark review](./automation-and-apps/rust-desktop-apps.md) | Reviewed published figures of 52 MB versus 87 MB RAM for Explorer and warm speedups of 11.4× to 23.5×. | RustyFiles, Windows Explorer |
| 16 Dec 2026 | 13:12 IST | ChatGPT | [RustyFiles keyboard debugging](./automation-and-apps/rust-desktop-apps.md) | Verified Ctrl+L opened two drive roots. Isolated arrow-key behaviour to the sidebar. | RustyFiles, Windows |
| 16 Dec 2026 | 13:17 IST | ChatGPT | [RustyFiles navigation workaround](./automation-and-apps/rust-desktop-apps.md) | Configured some folder and drive tabs. Tested Ctrl+Tab and Ctrl+Shift+Tab. | RustyFiles, Windows |
| 16 Dec 2026 | — | Project history | [Model compatibility and consolidation](./local-llms/model-selection-mcda.md) | Saved llmfit, recorded remote-desktop setup activity and consolidated the AI research timeline. | llmfit, RustDesk, project logs |
| 16 Dec 2026 | Project Thread | ChatGPT | [RustyFiles installation](./automation-and-apps/rust-desktop-apps.md) | Reported installing and opening the app. Explored its built-in speed test. | RustyFiles, Windows |
| 16 Dec 2026 | Project Thread | ChatGPT | [Desktop AI app comparison](./ai-agents/coding-agents-and-mcp.md) | Compared ChatGPT Desktop and Codex for AI assistance and coding. | ChatGPT Desktop, Codex |
| 16 Dec 2026 | Project Thread | ChatGPT | [Language adoption](./automation-and-apps/rust-desktop-apps.md) | Explored multiyear programming language trends and Rust app alternatives. | GitHub, developer surveys |
| Undated session | — | Gemini | [AI foundations and cloud architecture](./local-llms/gguf-mnn-and-llama-cpp.md) | Studied weights, layers, attention, backpropagation and RLHF. Reviewed Kaggle containers, session memory, persistent dataset inputs and KV prefix caching. | Kaggle T4, Docker, Jupyter, PyTorch, CUDA |
| Undated session | — | Gemini | [3D scroll design and local agents](./automation-and-apps/tata-punch-ev-scroll-site.md) | Configured scroll-craft and specified a five-beat Tata Punch EV site. Also mapped Claude Code uses for GST/CSV reconciliation, media batches and PDF extraction. | Claude Code, Three.js, Playwright, FFmpeg |
| Undated session | — | Gemini | [Native Android TV engineering](./automation-and-apps/android-tv-drive-viewer.md) | Studied the Android build and signing pipeline. Designed a Kotlin Drive viewer with proposed device authentication, protected local tokens, D-pad focus and Media3 playback. | Kotlin, Compose for TV, Media3, Drive, ADB |
| Undated session | — | Gemini | [OpenCode token audit and hybrid routing](./ai-agents/opencode-startup-tokens.md) | Reduced recorded startup context from about 15,800 to 6,500–7,500 tokens. Tuned the local server and reviewed a cloud Nemotron model with a reported rate near 98 tokens/s. | OpenCode, llama-server, MCP, NVIDIA Nemotron |
| Undated session | — | Gemini | [GenUI, knowledge systems and IndiaAI](./automation-and-apps/generative-ui-app.md) | Scaffolded a GenUI app, compared Vercel AI SDK and LangGraph, and explored instructions, skills, notebooks, self-hosted tools, MCP registries and the IndiaAI Mission. | Vercel AI SDK, LangGraph, Gemini Notebooks, MCP, IndiaAI |
