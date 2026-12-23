---
type: "note"
title: "Which tasks could existing tools handle?"
---
# Which tasks could existing tools handle?

In a sample wiki, format validation caught errors in links and front matter but missed a discrepancy between the text and the archive. We wanted to learn what else existing software could do for us.

The owner suggested comparing options by the manual work they require on an ordinary day. We tested OpenWiki 0.11.0 on three small tasks. The projects kept their existing workflows.

## Updating documentation when a rule changes

In a teaching example an agent wrote two articles and cited lines of code. Changing a value from 8 to 12 put one article in the update queue. Moving the rule to another file required replacing the reference. Running again without changes created no new work.

The tool could mark a reference to a real line of code as verified even when the author deliberately misrepresented its meaning. The author still has to compare the condition with the conclusion.

## Explaining a past decision

In one anonymized case, an edit immediately below an earlier quotation registered as a file change. Replacing the quotation itself triggered a warning that it was stale. Deleting it marked the reference unavailable. When the author explicitly described the earlier condition, search could find both past and present. The author knew the answer in advance. We checked earlier texts in Git.

## Telling articles with identical names apart

Across two fictional projects, the same query found 17 and 46 seconds. After we edited the second project, the results were 17 and 58. One paraphrase returned no matches. When passing along a result, keep the source name, page and section together. Removing a link from shared search does not revoke file access.

We proposed trying the existing tool on one project, keeping the records in OKF and the history in Git, and separately [recording what important changes meant](method.md). The trials led to no general rollout.

[A single working history](one-history.md) · [Contents](index.md)
