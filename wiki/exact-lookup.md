---
type: "note"
title: "Which version of the task did the agent use?"
---
# Which version of the task did the agent use?

Three tests had reached a proposed change. Had they reached the main branch? Those were two different questions. During a handover we opened a follow-up for the second question and closed the task for the first one.

The follow-up cited the earlier task while it was still open. Reading only the latest status made it harder to reconstruct why the follow-up existed. We wanted the agent to read the cited text and then check the current status separately.

## What we tried

On a working copy, one agent prepared the follow-up. A second agent completed the status change. The earlier reference still opened the old status. The new reference opened the closed task. Repeating the operation made no new commit. Trying to write from the old starting point stopped before saving.

That trial involved a separate writer and an archive. The private task text stays with its author. The trial says nothing about whether those three tests ultimately reached the main branch.

## What we carried into the reader

The standalone command line can identify a current edition with `pin` and retrieve a supplied edition with `lookup`. The project ID and article ID narrow the search. The edition identifies the exact Markdown, including its header. A short reference works only when it has a single match. Losing the original file should give the reader a clear failure.

These commands read files. Keeping versions and reviewing a proposed edit remain the author's responsibility. An [earlier study](versions.md) found that exact links were most useful when the wording of a particular version affected the answer.

[Repeat the lookup using a fictional ferry](repeat-lookup.md) · [After the first release](after-release.md) · [Contents](index.md)
