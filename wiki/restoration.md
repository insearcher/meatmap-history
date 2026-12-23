---
type: "note"
title: "Checking whether the history can be restored"
---
# Checking whether the history can be restored

We chose several kinds of records for a trial migration. One archive nested events inside assignments. Another had several relationships between the same documents. In a research branch, the original question led to a result through five reports. We preserved those paths without adding a direct dependency between the question and the result.

## Where file counts can mislead

In one case the local snapshot ended earlier than the log of successful saves. For some subsequent revisions, all we had was a record that someone had written them. Adding the lengths of two different lists cannot establish that the history is complete. We needed to match the events and check which revisions were available.

From an early copy of a project about contributing to open source we recovered 125 articles and 284 relationships. Four links pointed to two older versions. We deliberately removed a version from the manifest and checked both a direct link and a path through another article. Similar text could have a different history. After a fix the reader correctly reported two missing targets out of 261 references in each of two incomplete states.

## Why we kept the Git history

On a later development map, a single wiki and archive pair opened all 678 current and 31 earlier revisions. At the file level everything looked ready. Yet the full history contained another 25 outgoing links from earlier articles, including 11 to exact revisions. A single snapshot could not carry us down those paths.

We added a step to the test. After opening an old report, follow its own link to the evidence behind it. For materials containing programs, we also checked that we could restore the executable bit. Matching bytes alone cannot establish that.

The current wiki, the archive of original records and Git history each served a purpose when migrating old projects. You can make [your first short record](method.md) without that entire setup.

[Checking a past state](past.md) · [A single working history](one-history.md) · [Contents](index.md)
