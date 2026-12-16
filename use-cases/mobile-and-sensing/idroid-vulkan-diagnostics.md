# iDroid Vulkan Diagnostics on Android

[Back to Use Cases](../README.md)

## Problem & Use Case

Find out why an Android virtualization runtime fails to start on the Moto G54.

## Architecture / Setup

The diagnostic compared free space, Android kernel, graphics driver and runtime requirements. It also reviewed background child-process limits and battery optimization after identifying the graphics mismatch.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
android-runtime-diagnostics/
|-- device-inventory.md
|-- runtime-requirements.md
`-- checks/
    |-- graphics.md
    `-- process-limits.md
```

## Benchmarks / Results

The Moto G54 had 8 GB RAM, kernel 5.10.240 and 42.2 GB free against a stated 50 GB requirement. Its PowerVR BXM-8-256 driver reported Vulkan 1.1.170 and the runtime required Vulkan 1.3. The launch failed.

## Key Takeaways

Check reported GPU API support and available storage before modifying background settings. The Vulkan version is a separate compatibility check.
