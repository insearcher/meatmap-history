---
type: "note"
title: "Why the next reader lost the report"
---
# Why the next reader lost the report

Everything opened on the original machine. To test a transfer, we deliberately left the archive of earlier revisions out of the saved version. The local check passed because the archive was still in the working folder. In a clean folder, the link from the decision to its evidence broke.

We started checking what we could restore from the saved version alone. In one early trial, we used a fresh folder on a single machine and recovered three earlier assignments from the first two project states. Access for another participant and conflicting edits remained open questions.

## Fitting the history into a portable file

When only a report's status changes, we can reuse its text. To do that, we had to distinguish a revision of the whole document, including its metadata, from the article body.

We built two states of a project with 284 documents and corrected one report between builds. We needed just 285 distinct article bodies for 568 references to text. The portable page shrank from about 6.75 to 3.96 MB. The savings would differ if many articles changed at once.

The side panel loads the contents and links first. It requests an article's text from the open snapshot only when someone selects it. In a controlled test, the first display of the graph required zero Markdown reads. We counted file accesses without measuring how fast the page felt to readers.

## Where to find the map tomorrow

We wanted to go from a result back to the original assignment. At that stage we chose to leave intermediate conversation turns out of the map.

A snapshot shows the project on the day of the build. For ongoing work, a persistent project tab is more convenient. We tested the route back to the original task from that tab. In one test, the control was visible on screen, but the click got lost between the source window and the app. After the fix, we traced the request from the click all the way to the app.

Even when the file opened perfectly, [an overly short summary](reports.md) could leave out what mattered.

[How it started](first-shift.md) · [Contents](index.md)
