# Kotlin Drive Media Viewer for Android TV

[Back to Use Cases](../README.md)

## Problem & Use Case

Design a TV app that can browse and play authorized Google Drive media using a D-pad remote.

## Architecture / Setup

The Kotlin design combined Compose for TV focus navigation, the Drive REST API and AndroidX Media3 for playback. It proposed OAuth 2.0 Device Flow with read-only Drive access and protected local token storage. The build study covered Gradle, resource processing, Kotlin/Java compilation, DEX processing, signing and wireless ADB.

## Folder Tree

Illustrative layout for public notes and example assets.

```text
tv-drive-viewer-design/
|-- build-pipeline.md
|-- auth-flow.md
|-- ui/
|   `-- d-pad-focus.md
`-- playback/
    `-- media3-plan.md
```

## Benchmarks / Results

The notes describe an architecture and build pipeline. Drive scope approval for the proposed client flow, signed APK installation and end-to-end playback were unverified.

## Key Takeaways

Verify authentication and scope eligibility early. Test focus order, reconnect behavior and playback on the target TV.
