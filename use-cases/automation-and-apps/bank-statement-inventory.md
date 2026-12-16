# Bank Statement Inventory with Python

[Back to Use Cases](../README.md)

## Problem & Use Case

Make a reviewable list of candidate bank statements spread across local folders and Google Drive before deciding how to organize them.

## Architecture / Setup

The plan used Python to enumerate files and produce a master inventory. Google Drive Desktop or an authorized Drive listing could supply file metadata. A report-only first pass would record a reference, date, matching reason and possible duplicates. A separate approval step would govern any later moves or renames. The design explored Ollama and OpenRouter as optional classification paths.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
statement-inventory/
|-- workflow.md
|-- fixtures/
|   `-- synthetic-metadata.csv
`-- reports/
    |-- inventory-example.csv
    `-- review-checklist.md
```

## Benchmarks / Results

A Drive listing script was saved and a report-only workflow was designed. A completed scan, match accuracy and downstream file changes were unverified.

## Key Takeaways

Start with deterministic metadata checks and a preview. Keep real statements and account identifiers out of examples. Use synthetic filenames to test matching.
