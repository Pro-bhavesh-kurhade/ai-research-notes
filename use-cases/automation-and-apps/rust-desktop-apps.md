# RustyFiles, RustDesk & Quill on Windows

[Back to Use Cases](../README.md)

## Problem & Use Case

Try lighter desktop apps for file browsing, messaging and Android-to-PC remote control, while learning how to read performance numbers.

## Architecture / Setup

The trial installed RustyFiles for file navigation, RustDesk for Android-to-PC remote control and Quill for messaging. It exercised drive navigation with Ctrl+L, sidebar arrow keys and tab navigation with Ctrl+Tab and Ctrl+Shift+Tab. Rust learning ran alongside the desktop trial, covering ownership, borrowing, Cargo, RustPython and a CSV/JSON reconciliation practice project.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
desktop-app-trials/
|-- setup-notes.md
|-- keyboard-checks.md
|-- learning-plan.md
`-- measurements/
    `-- app-comparison.csv
```

## Benchmarks / Results

| Evidence | Result |
|---|---|
| Local Quill memory snapshot | 129 MB vs. 443.5 MB for Telegram Desktop, about 70.9% lower in that snapshot |
| Published RustyFiles figure | 237 ms vs. 1,148 ms for a 100,000-file listing |
| Published RustyFiles comparisons | 52 MB vs. 87 MB RAM and 11.4×–23.5× warm speedups in the cited scenarios |
| Local keyboard check | Ctrl+L worked for drive paths. Arrow-key behavior was isolated to the sidebar and tab switching was tested. |

## Key Takeaways

Compare memory against the same workload and distinguish warm runs from cold starts. A keyboard or accessibility problem can matter more for daily use than a faster directory listing.
