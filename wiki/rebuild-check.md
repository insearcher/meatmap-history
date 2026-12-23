---
type: report
title: "Why did a successful rebuild lose three links?"
---
# Why did a successful rebuild lose three links?

## A map with every page and the wrong graph

An early reading edition of this history had 41 articles and 43 links. When we ran the standard wiki converter on its sources, we got all 41 articles, 40 links and zero warnings. A separate script had been adding three relationships after conversion. Anyone rebuilding from the wiki and its navigation file alone had no way to recover them.

The missing links showed how [file access](access.md) and [installed rules](installed.md) supported the [joint conclusion](team-checks.md) and why the [next assignment](next-shift.md) followed from it. Readers could still reach all three pages through the contents.

## Keep the reason beside the receiving article

We moved those relationships into the page entries in [story.json](https://github.com/insearcher/meatmap-history/blob/main/story.json). Each entry names the input, the relationship and the reason. We recorded which reports were reconstructed summaries and which checks had finished, leaving the rollout question open.

Given the same 41 articles, the new converter reproduced the earlier 43-link HTML byte for byte, including the three source excerpts. We've since added more articles, including this report. Use the [current build instructions](https://github.com/insearcher/meatmap-history#build-the-history-map) for today's totals.

## Before the next handover

Use the same inputs and options as the last successful export and add `--check` to the build command. Exit code 2 means the output is missing or stale. Review the changes, run the usual build and check again. If the command exits with code 1, stop and investigate the failure.

A repeatable build can reproduce an omission. The converter can't tell when a finding is missing, so check the reasons for the links yourself. Starting at the joint conclusion, find both reports and explain why each matters. Then check the unanswered question.

[Two agents and one change of shift](second-handoff.md) · [Contents](index.md)
