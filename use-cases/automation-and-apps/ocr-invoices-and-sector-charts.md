# OCR Invoice Fixtures & Sector Charts

[Back to Use Cases](../README.md)

## Problem & Use Case

Make repeatable inputs for reading simulated invoice scans and plan a view of market-sector performance across multiple periods.

## Architecture / Setup

ReportLab generated a synthetic invoice. PyMuPDF, Pillow and NumPy were explored for rendering and scan effects. An OCR review can compare extracted fields with known dates, totals and text. The saved InvoiceDesk history also records cross-checks on tax identifiers and amounts written in words before Tally export.

The sector-chart plan used Pandas and Matplotlib to turn dated return tables into a six-period heatmap and diverging bars with PNG and PDF exports.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
data-workflow-notes/
|-- ocr/
|   |-- fixture-spec.md
|   `-- expected-fields.csv
`-- charts/
    |-- sector-template.csv
    `-- chart-spec.md
```

## Benchmarks / Results

A synthetic sample invoice PDF and sector-return tables were recorded. OCR accuracy and the six-period chart exports were unverified.

## Key Takeaways

Keep the expected text alongside each synthetic scan so failures can be reproduced. Record the observation date and lookback definition for every return series.
