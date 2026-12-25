---
type: "note"
title: "Where work on Meat Map goes after the first release"
---
# Where work on Meat Map goes after the first release

The [first standalone release](https://github.com/insearcher/meatmap/commit/623b0adc48191b672df7bcb5716fa03efb9bdf1e) let people build a map without our working files. The reasons for many of our decisions were still in the private development map. Where could someone outside the project look up those decisions before proposing a change?

## Our decision

We chose two working repositories. [Meat Map](https://github.com/insearcher/meatmap) holds the implementation, tests and instructions. This history keeps the questions, competing explanations, evidence and decisions. We are retiring the original development map as a place to record new work. Its authors retain the original records.

For a new experiment, start with a question someone else can answer. Describe the observation that would change your mind. When you have a result, link the exact code or test you used and say what remains uncertain. If the experiment failed, that can save someone else a day.

## Follow a change

- [Two panels and a window one pixel too narrow](desktop-panels.md). A screenshot led to a layout check that anyone with a browser can repeat.
- [How the English check missed a release](release-language.md). A passing test depended on how the source was packaged.
- [Which task did the decision cite?](exact-lookup.md) An agent needs the earlier text even though the task is now closed.
- [Try the handover yourself](repeat-lookup.md). Change one departure time, then ask a second reader to find the original.

- [From two notes to a working map](first-handoff.md). A coding agent separated the evidence for two checks.
- [A second agent without the chat](second-handoff.md). Compare both versions and open the earlier answer.
- [Three missing relationships](rebuild-check.md). Why a complete page count was misleading.
- [The OpenSpec case](openspec-review.md). Trace a patch decision across archived and current requirements.
- [One reader again](one-reader.md). Two versions had drifted apart. See what the owner noticed and why the BB plugin is now public.

Open a pull request in the repository where you're making the change. Link to a related issue or pull request in the other repository. Keep private discussions and personal details out of both. If a reader cannot inspect a source, say which part they can still check.

[Why we separated the reader](viewer.md) · [Contents](index.md)
