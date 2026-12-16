# Coding Agents & MCP Setup

[Back to Use Cases](../README.md)

## Problem & Use Case

Understand where OpenCode, Claude Code, Codex and Antigravity fit when a model needs to read a project, call a tool or help with an installer.

## Architecture / Setup

A coding agent connects a model to an editor or terminal, project instructions and approved tools. Model Context Protocol (MCP) gives clients a common way to discover and call tools from separate servers. The research mapped that model-to-client-to-tool path, including a local gateway that forwarded some requests upstream.

Begin with a sample repository and one tool with read-only permissions. Check what the server exposes and where requests are processed before using project files. Review diffs and terminal actions alongside tool results. The sessions covered project instructions, custom skills, source-grounded notebooks and a draft Antigravity installer verification checklist.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
coding-agent-notes/
|-- client-comparison.md
|-- permissions.md
|-- examples/
|   `-- approved-tools.md
`-- checks/
    `-- dry-run.md
```

## Benchmarks / Results

The comparisons produced workflow and permission notes for Codex, ChatGPT Desktop and other coding tools. Installer verification was prepared as a checklist. The record does not establish a completed Freefall installation through Antigravity or a timed head-to-head agent benchmark.

## Key Takeaways

Document the model, client, tool and execution location separately. A locally running client can still send the prompt or tool output to a remote model.
