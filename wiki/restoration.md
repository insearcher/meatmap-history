---
type: "note"
title: "Checking whether the history can be restored"
---
# Checking whether the history can be restored

We tried migrating several kinds of records. One archive nested events inside assignments. Another had several relationships between the same documents. In a research branch, the original question led to a result through five reports. We preserved those paths without adding a direct dependency between the question and the result.

## Where file counts can mislead

In one case, the log listed successful saves after the local snapshot ended. For some of those revisions, the log entry was all we had. Adding up the entries in the two lists couldn't tell us whether we had the whole history. We had to match the events and check which revisions we could still retrieve.

We recovered 125 articles and 284 relationships from an early copy of a project about contributing to open source. Four links pointed to two older versions. We deliberately removed a version from the manifest and tried to reach it both directly and through another article. Similar text could have a different history. After a fix, the reader correctly flagged two missing targets among 261 references in each of the two incomplete states.

## Why we kept the Git history

On a later development map, we could open all 678 current and 31 earlier revisions using just one wiki and its archive. The files looked complete. The full history contained another 25 links from earlier articles, including 11 to exact revisions. We couldn't follow those links from a single snapshot.

We extended the test to cover the next link, from an old report to the evidence it cites. For programs, we also checked that we could restore the executable bit. A byte-for-byte match tells you nothing about that permission.

We used the current wiki, the archive of original records and the Git history for different parts of the migration. You can make [your first short record](method.md) without that entire setup.

[Checking a past state](past.md) · [A single working history](one-history.md) · [Contents](index.md)
