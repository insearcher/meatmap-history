---
type: "note"
title: "Which version of the task did the agent use?"
sources:
  - id: prompt-before
    title: README before the edit
    resource: "swh:1:cnt:83ac1377aece80f1eee9fc5729accbe2e47da3bf;anchor=swh:1:rev:fc66930d57584ae9b78efaaf6d9c6aac7ffdc41a;path=/README.md;lines=19"
  - id: same-line
    title: The same line after the edit
    resource: "swh:1:cnt:18f82626ebb3067956c7228b6beebc188d0d8f26;anchor=swh:1:rev:c146b04f898185511fcb0c67dd0c1538d9dcf4b0;path=/README.md;lines=19"
  - id: new-row
    title: The new table row
    resource: "swh:1:cnt:18f82626ebb3067956c7228b6beebc188d0d8f26;anchor=swh:1:rev:c146b04f898185511fcb0c67dd0c1538d9dcf4b0;path=/README.md;lines=28"
x-open-questions:
  - id: readers
    status: source-needed
    question: Did the new wording help people find the prompt?
    reason: Both files show what readers could see. We would need observations from readers using each version to compare them.
---
# Which version of the task did the agent use?

A proposed change included three tests. During a handover, we opened a follow-up to check whether the tests had reached the main branch and closed the task that tracked their inclusion in the proposal.

The follow-up cited the earlier task while it was still open. Reading only the latest status made it harder to reconstruct why the follow-up existed. We wanted the agent to read the cited text and then check the current status separately.

## What we tried

In a working copy, one agent prepared the follow-up and a second marked the earlier task as closed. The earlier reference still showed the task as open. The new reference showed it as closed. Repeating the operation created no new commit. An attempt to write from the old starting point stopped before saving.

That trial involved a separate writer and an archive. The private task text stays with its author. The trial says nothing about whether those three tests ultimately reached the main branch.

## What we carried into the reader

The standalone command line can identify a current edition with `pin` and retrieve a supplied edition with `lookup`. The project ID and article ID narrow the search. The edition identifies the exact Markdown, including its header. A short reference works only when it has a single match. If the original file is missing, you should get a clear error.

These commands read files. Keeping versions and reviewing a proposed edit remain the author's responsibility. An [earlier study](versions.md) found that exact links were most useful when the wording of a particular version affected the answer.

## Did the prompt disappear?

A contributor following an older instruction would look for a link on line 19 of the Meat Map README. In one commit, that row offered a prompt to a coding agent.[^prompt-before] In the next commit, line 19 was blank.[^same-line]

If you checked only that line, you might conclude we'd removed the prompt. The link was still there on line 28 of the second file, beside a new option to install the offline skill.[^new-row]

To check the change yourself, open [the first file at line 19](https://github.com/insearcher/meatmap/blob/fc66930d57584ae9b78efaaf6d9c6aac7ffdc41a/README.md?plain=1#L19) and [the next file at lines 19–28](https://github.com/insearcher/meatmap/blob/c146b04f898185511fcb0c67dd0c1538d9dcf4b0/README.md?plain=1#L19-L28). In the map, select the three source numbers to compare the excerpts offline.

Did the new wording help people find the prompt? **Source needed.**

For the published map we matched each file to its Git commit and kept the cited lines in the HTML. The check can catch a wrong revision or a line outside the file. It cannot catch the mistake of inferring a deletion from one empty line.

[Repeat the lookup using a fictional ferry](repeat-lookup.md) · [After the first release](after-release.md) · [Contents](index.md)
