---
type: report
title: "Why did a successful rebuild lose three links?"
---
# Why did a successful rebuild lose three links?

## A map with every page and the wrong graph

An early reading edition of this history had 41 articles and 43 links. Running the ordinary wiki converter on its sources produced all 41 articles, 40 links and zero warnings. A separate script had been adding three relationships after conversion. Someone using only the wiki and its navigation file had no way to recover them.

The missing links were the important ones. Both [file access](access.md) and [installed rules](installed.md) supported the [joint conclusion](team-checks.md). The [next assignment](next-shift.md) followed from it. All three pages remained reachable through the contents even when the map had lost the explanation.

## Keep the reason beside the receiving article

We moved those relationships into the page entries in [story.json](https://github.com/insearcher/meatmap-history/blob/main/story.json). Each names the input, the relationship and the reason. We recorded which reports were reconstructed summaries and which checks had finished. We left the rollout question open.

On the same 41 articles the new converter reproduced the earlier 43-link HTML byte for byte, including the three source excerpts. Later additions include this report. Use the [current build instructions](https://github.com/insearcher/meatmap-history#build-the-history-map) for today's totals.

## Before the next handover

Use the same inputs and options as the last successful export. Add `--check` to the build command. Exit 2 means the output is missing or stale. Read the changes, run the ordinary build and check again. Exit 1 means something failed. Stop and inspect the problem.

A repeatable build can reproduce an omission. Review the reasons themselves. Starting at the joint conclusion, find both reports and explain why each matters. Then check the unanswered question. The converter cannot infer that a missing finding ought to exist.

[Two agents and one change of shift](second-handoff.md) · [Contents](index.md)
