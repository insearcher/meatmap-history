---
type: report
title: "Can a reader find the right Codex requirement?"
---
# Can a reader find the right Codex requirement?

[Explore the grouped OpenSpec map](https://insearcher.github.io/meatmap-history/demos/openspec.html#article/corpus/?section=find-a-topic&question=explore) · [Build the offline example](https://github.com/insearcher/meatmap/tree/main/examples/openspec)

## Where the first link landed

We asked whether to move OpenSpec’s Codex skills back. In the first map, the link zoomed in so far that the comparison card was offscreen at 1440 × 900. On the second pass, the link opened the question within its topic, so readers could see the competing requirements and the code together.

## What search found

The [OpenSpec snapshot](https://github.com/Fission-AI/OpenSpec/tree/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/openspec) contains 664 Markdown files. A case-sensitive search for the literal string `.codex/skills/`, including the trailing slash, matched 27 lines in 13 files. Just two scenarios shared the same heading, one [archived](https://github.com/Fission-AI/OpenSpec/blob/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/openspec/changes/archive/2026-10-19-make-codex-skills-only/specs/ai-tool-paths/spec.md?plain=1#L3-L9) and one [maintained](https://github.com/Fission-AI/OpenSpec/blob/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/openspec/specs/ai-tool-paths/spec.md?plain=1#L166-L173). We found the setting faster by searching [the configuration](https://github.com/Fission-AI/OpenSpec/blob/cbd4eddfba9997ad58bdc51c69b3f1d39013a239/src/core/config.ts#L95) for the tool name.

## Which view to keep

We tested a map with 683 nodes and a separate card for each file. The median time to display the cards was 3.10 seconds across three local runs in headless Chrome 159 on Linux. We timed each run from the start of navigation until two animation frames after the cards appeared. Cards were about 1.8 CSS pixels wide when the whole map fit on a 1440 × 900 screen. Six plain file lists also left readers without a path from the archive to the patch.

The example now groups files by capability and change. The proposal names the affected capability, and the main scenario and code support the recommendation. Readers can send the next reviewer a link to the section along with the remaining migration check.

We used [Meat Map cddc50bc](https://github.com/insearcher/meatmap/tree/cddc50bc2d5209139bef9a2577d7b7d2012eb1a0) for this AI-assisted technical review and knew the expected answer in advance. No independent reader took part. Next, compare a neutral map with the same records on GitHub. Track the time spent preparing the notes separately.

[Earlier experiments](experiments.md) · [Contents](index.md)
