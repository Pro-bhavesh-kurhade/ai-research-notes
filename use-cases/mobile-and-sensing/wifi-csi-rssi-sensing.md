# Wi-Fi CSI & RSSI Sensing with RavenScope and RuView

[Back to Use Cases](../README.md)

## Problem & Use Case

Explore whether a laptop and router can provide evidence of movement in a controlled room test.

## Architecture / Setup

The plan compared an empty-room baseline with a walking trial on the same link. RSSI is a summary of received signal strength. CSI describes how the radio channel affects individual parts of the signal and requires supported capture hardware and drivers. The review compared Windows backend support, calibration and dashboard usability in RavenScope, RuView and SignalSense.

Use a test space you control. Keep device positions fixed, mark the start and end of each trial and record which signal source the tool actually reports.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
wifi-sensing-notes/
|-- test-plan.md
|-- backend-comparison.md
|-- dashboard-review.md
`-- observations/
    `-- sample-log.csv
```

## Benchmarks / Results

RavenScope showed one link at 2.8 Hz and a STILL reading. The run used ping response times as a proxy. The record contains no direct CSI capture or verified human detection.

## Key Takeaways

Record the source of every sample before interpreting a dashboard label. Compare multiple still and walking runs with actual radio measurements before drawing conclusions about motion.
