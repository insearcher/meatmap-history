---
type: "note"
title: "Which tasks could existing tools handle?"
---
# Which tasks could existing tools handle?

In a sample wiki, format validation caught errors in links and front matter but missed a discrepancy between the text and the archive. We wanted to learn what else existing software could do for us.

The owner suggested comparing tools by how much work people would still have to do by hand on a typical day. We tested OpenWiki 0.11.0 on three small tasks without changing the projects' workflows.

## Updating documentation when a rule changes

In a teaching example, an agent wrote two articles and cited lines of code. We changed a value from 8 to 12, and OpenWiki queued one article for an update. When the rule moved to another file, we had to replace the reference. Running the check again without changes created no new work.

OpenWiki could mark a reference to a real line of code as verified even when the author deliberately misstated what the line meant. The author still has to check whether the condition in the code supports the conclusion.

## Explaining a past decision

In one anonymized case, an edit just below an earlier quotation registered as a file change. Replacing the quotation itself triggered a warning that it was stale. Deleting it marked the reference as unavailable. A search could find both the old and current conditions once the author spelled out the earlier one. The author knew the answer in advance. We checked the earlier wording in Git.

## Telling articles with identical names apart

The same query returned 17 seconds in one fictional project and 46 seconds in the other. After we edited the second project, the results were 17 and 58 seconds. One paraphrase returned no matches. When passing along a result, keep the source name, page and section together. Removing a link from shared search does not revoke file access.

We proposed trying OpenWiki on one project. The plan was to keep the records in OKF and the history in Git while separately [recording what important changes meant](method.md). The trials didn't lead to a general rollout.

[A single working history](one-history.md) · [Contents](index.md)
