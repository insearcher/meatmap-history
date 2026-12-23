---
type: "note"
title: "Could an existing search tool do the job?"
---
# Could an existing search tool do the job?

We paused work on the reader. If an existing system already gave the next participant the information they needed, why maintain another tool?

We loaded the same 146 articles into a local GBrain instance three times. The first set contained text alone. The second added ordinary links. For the third we supplied the relationships and their types explicitly.

| Input | What we recovered |
| --- | --- |
| Text | All articles, with no recorded relationships |
| Text and links | 198 directed document pairs |
| Text and labeled relationships | All 220 links of eight types |

The difference of 22 arose because two articles can have several relationships. For example, a summary may analyze a report and also rely on a specific revision of it. We labeled the types by hand. In this experiment the system did not infer them from the prose alone.

## What an editor contributed

In another trial an editor wrote a guide to 100 articles. We added 46 articles and updated the guide. We prepared twelve questions with three facts each. We used the same result limit for each search and looked for answers backed by a source we could check.

Keyword search found 20 of 36 facts in the guide alone and 20 in the originals alone. Together they yielded 26. GBrain found 23 on the combined set. Excluding the question about report delivery gave both methods 23 of 33. With automatic Dream notes and the originals, readers could identify the meaning of 28 facts and verify 19 of them against sources.

What mattered most to us was being able to read an explanation alongside the original. We compared methods on one prepared history. Participants assessed excerpts from the results. We did not time how quickly people understood them.

We also checked who changes the sources when several agents use them. A successful import into a search database could skip a page or retain a deleted one. In the next trial we kept records with the project and treated the index as something we could rebuild.

[Why we chose OKF](format.md) · [What changed with a larger history](experiments.md) · [Contents](index.md)
