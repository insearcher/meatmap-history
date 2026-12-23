---
type: "note"
title: "Why a passing check missed the text readers saw"
---
# Why a passing check missed the text readers saw

You could read the first page of the project in English, then see a different language as soon as you opened a panel or followed the next link. We had to check the labels compiled into the viewer separately from the articles embedded in the history map.

The development check relied on Git metadata. The unpacked release had none, and the standalone distribution didn't include the check. To see whether a [new test](https://github.com/insearcher/meatmap/blob/6f447ceb634bae699443c7255ae4e63ad3d5d97f/tests/language.test.mjs) would catch the original mistake, we ran it against the previous release. It flagged three source files and the generated viewer.

## Repeat the check

Download [the corrected reader](https://github.com/insearcher/meatmap/tree/6f447ceb634bae699443c7255ae4e63ad3d5d97f) as a ZIP and unpack it. From that directory, run `node --test tests/language.test.mjs` with Node.js 22 or later. Try opening the article and contents controls in the example. Read their accessible names as well as their visible text.

We also [updated the history](https://github.com/insearcher/meatmap-history/commit/dcce17ce249c74af0b2763111038f72b269f356b), including all 32 articles it contained at the time, the navigation and the exported page. We opened all 32 articles in a simulated browser environment. The test catches the original character and label problems. It cannot tell whether a sentence reads well or a translation preserves a claim.

We write the distributed reader and this history in English. Authors can use any language for their own documents.

[How we build a static page](snapshot.md) · [After the first release](after-release.md) · [Contents](index.md)
