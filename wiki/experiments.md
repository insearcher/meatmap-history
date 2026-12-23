---
type: "note"
title: "When a summary is enough"
---
# When a summary is enough

When several agents tried different approaches to the same fictional case, we saw how easy it was to read too much into a report. A report covering one site tells us nothing about the others. Four answers on a single example gave us too little evidence to choose a tool.

## Summary and history on one project

We took a snapshot of a project about contributing to open source. It had 196 articles and 490 links. Ten fresh sessions received four questions. We ran two trials for each of five conditions, allowing up to 14 requests and 48,000 characters of output per trial. Across two trials there were 32 facts to verify.

| Material available | Verified facts | Mean time for four answers |
| --- | --- | --- |
| Articles and links | 30 of 32 | 68.0 s |
| Articles with a summary | 30 of 32 | 50.6 s |
| Articles with an account of the history and its links | 30 of 32 | 67.6 s |
| History with a dedicated navigation command | 30 of 32 | 63.0 s |
| Summary, history and command | 31 of 32 | 64.2 s |

The extra point came from mentioning a change to a reminder. Other participants also saw that condition in their results. None of the four agents with the dedicated command used it in the main trials. In an additional series that required using it, both groups scored 30 of 32.

Two trials cannot establish a time saving. We did not measure what it cost to maintain the summary.

## The cost of writing

In another experiment with six pairs of agents, we measured the total time to write, answer questions and pick up the work. An ordinary wiki with Git averaged 193 seconds. Adding instructions took the average to 220 seconds, and using a program to specify revisions took it to 247. We made two attempts per approach on one scenario.

By our original scoring, each approach produced one handover without unsupported details. When we required an explicit statement that there was no evidence of a bug fix, no handover passed in full. This trial gives us no reliable estimate of everyday costs.

## Five document opens per question

In another trial, six agents answered six questions about development history. They confirmed all 54 required facts under each condition. In nine answers about the past, an exact reference made it possible to show which revision the author had used. With ordinary links, none of the nine answers could show that.

For a question about current work, start with the summary. When people disagree about a condition that applied at decision time, check the evidence. [When should a reference identify the exact revision?](versions.md)

[Our first comparisons](alternatives.md) · [Writing a short record](method.md) · [Contents](index.md)
