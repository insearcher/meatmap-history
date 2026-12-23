---
type: report
title: "Can a reader find the right Codex requirement?"
---
# Can a reader find the right Codex requirement?

[Explore the grouped OpenSpec map](https://insearcher.github.io/meatmap-history/demos/openspec.html#article/corpus/?section=find-a-topic&question=explore) · [Build the offline example](https://github.com/insearcher/meatmap/tree/main/examples/openspec)

## Where the first link landed

The question was whether to move OpenSpec’s Codex skills back. A first map opened the question so tightly that the comparison card was outside the viewport at 1440 × 900. On a second pass the question opened inside its topic. The competing requirements and code were then visible together.

## What search found

The [OpenSpec snapshot](https://github.com/Fission-AI/OpenSpec/tree/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/openspec) contains 664 Markdown files. A case-sensitive literal search for `.codex/skills/` with the trailing slash matched 27 lines in 13 of them. The identical heading led to just two scenarios, [archived](https://github.com/Fission-AI/OpenSpec/blob/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/openspec/changes/archive/2026-10-19-make-codex-skills-only/specs/ai-tool-paths/spec.md?plain=1#L3-L9) and [maintained](https://github.com/Fission-AI/OpenSpec/blob/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/openspec/specs/ai-tool-paths/spec.md?plain=1#L166-L173). Searching [the configuration](https://github.com/Fission-AI/OpenSpec/blob/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/src/core/config.ts#L95) by tool name was a quicker way to locate the setting.

## Which view to keep

A file-per-card test with 683 nodes took a median 3.10 seconds to show cards over three local runs in headless Chrome 159 on Linux. We measured navigation through two animation frames after cards appeared. At full fit a card was about 1.8 CSS pixels wide on a 1440 × 900 screen. Six plain file lists also left the reader without a path from the archive to the patch.

The prepared example now groups files by capability and change. The proposal identifies the affected capability. The main scenario and the code support the recommendation. A reader can send the next reviewer a section link and the remaining migration check.

This AI-assisted technical pass used [Meat Map cddc50bc](https://github.com/insearcher/meatmap/tree/cddc50bc2d5209139bef9a2577d7b7d2012eb1a0) with the expected answer known. No independent reader took part. Next, compare a neutral map and the same records on GitHub. Keep the time spent preparing the notes separate.

[Earlier experiments](experiments.md) · [Contents](index.md)
