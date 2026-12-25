# The story of Meat Map

You're back on a project after a break. The map shows two completed checks. Can you ask your agents to follow the new rules on their next assignment?

We ran into this question while building Meat Map. You can trace the decision back to what each reviewer saw. The rest of the wiki follows the work on the reader, including what went wrong, what we changed after feedback and what we still don't know.

**[Explore the development map](https://insearcher.github.io/meatmap-history/)** · [Neurosouz community map](https://meatmap.neurosouz.com/)

**[Start at the beginning](wiki/first-shift.md)** · [Contents](wiki/index.md)

**[Get the reader](https://github.com/insearcher/meatmap)** · [How the standalone version came about](wiki/viewer.md)

## How one agent handed work to another

[Watch the 53-second demo](https://insearcher.github.io/meatmap-history/demos/handover.mp4) · [Read the captions](docs/demos/handover.vtt) · [Explore the updated map](https://insearcher.github.io/meatmap-history/demos/handoff.html#article/handover/?question=checks) · [Replay both builds](handoff/)

The first agent turned two public notes into 11 linked articles. We gave the second agent those files and two more notes, without the original chat. It revised three articles. Can you find the first agent's answer in the updated project?

- [What the first agent received](wiki/first-handoff.md)
- [How the second agent recovered the old answer](wiki/second-handoff.md)
- [Why a successful rebuild lost three relationships](wiki/rebuild-check.md)

For a larger codebase, [explore the OpenSpec example](https://insearcher.github.io/meatmap-history/demos/openspec.html#article/corpus/?section=find-a-topic&question=explore). At the same revision, two requirements share a heading. Which one matches the code, the archived version or the one the project maintains? [What we indexed](wiki/openspec-review.md) · [Rebuild the example](https://github.com/insearcher/meatmap/tree/main/examples/openspec).

## Work in progress

Pick [an open question](wiki/after-release.md) to investigate. The code and tests live in the [product repository](https://github.com/insearcher/meatmap). This wiki is where we keep our experiments and decisions.

To contribute here, open a pull request describing what you tried. Link to the exact revision you tested and any related product change. Explain what result would change your conclusion.

The [ferry handover](wiki/repeat-lookup.md) needs a second reader. You can try it offline with the product source.

## Two ways to try it

- **Reconstruct a decision.** Read the [handover assignment](wiki/try.md) and [the account of the checks](wiki/packet.md). Write your own answer before opening the [walkthrough](wiki/team-checks.md).
- **Continue the work.** If you have an iPhone and a copy of the map, [try switching articles and returning to the map](wiki/phone-test.md). We haven't tried this on a physical iPhone yet.

## Reading the material

[Did the prompt disappear?](https://insearcher.github.io/meatmap-history/#article/exact-lookup/?section=did-the-prompt-disappear) Open sources **1**, **2** and **3**. Two versions of a README show how a blank line can lead you to the wrong conclusion. [Read the example on GitHub](wiki/exact-lookup.md#did-the-prompt-disappear).

[Open **After the decision** in the team review](https://insearcher.github.io/meatmap-history/#article/packet/?section=after-the-decision&question=two-checks). The map highlights the handover question. To share another passage, choose **… → Share a link**, select a heading and use **Copy link**.

The [wiki](wiki/index.md) contains ordinary Markdown pages in Open Knowledge Format (OKF). Follow their relative links without installing an app. The [navigation file](story.json) describes sections, short labels and paths grouped by question. Reading two pages in sequence doesn't mean one task depended on the other.

We label teaching examples separately from accounts of real events. Check which version and test conditions each measurement refers to. The author keeps the original working material. The [browser edition](docs/index.html) has the reader built in.

## Build the history map

Use Meat Map v0.4.0-alpha.16 or later for explicit evidence links. Download both repository archives and unpack them into adjacent folders named `meatmap` and `meatmap-history`. You need Node.js 22 or later, Python 3.10 or later and PyYAML. From the `meatmap` folder, run this command.

```sh
python3 -IB okf/build.py ../meatmap-history/story.json --map ./map.mjs -o ../history-map
```

Open `history-map/index.html` in a browser. Expect 51 articles and 57 links, including seven explicit relationships. The 15-article handover and the OpenSpec example are separate maps. Add `--check` to the same command to see if the export is out of date without replacing any files. If you want to try the exercise without hints, start with the assignment link above. You'll see the walkthrough titles if you open the overview first.

### Rebuild with the three source excerpts

The two ZIP files preserve the source identifiers, but they lack the Git history needed to check the cited revisions. To reproduce the excerpts in the published map, use a local Git checkout of Meat Map that contains both cited commits.

Read the three identifiers in [the article header](wiki/exact-lookup.md) and review the file and line numbers. Following the [verification guide](https://github.com/insearcher/meatmap/blob/main/okf/README.md#check-an-exact-revision-offline), make a trusted policy outside the wiki. Set `repo` to your checkout, `github` to `insearcher/meatmap`, and `includeLines` to `true`. List all three reviewed identifiers in `references`. Keep the policy local.

Run the build above with `--citation-policy /path/to/policy.json`. In the **Did the prompt disappear?** section, check that source 2 shows an empty line and source 3 contains the link. A match proves which file supplied the excerpt. The interpretation is up to the reader.

## About this edition

[insearcher](https://github.com/insearcher) wrote this history with help from AI agents. They reconstructed the sequence of events, drafted the articles, translated them into English and checked them. The first snapshot held 840 records. For 12 of them, all we had was a title.

The articles are grouped by topic. Another section covers the work after the first public release. We tried a new desktop layout, checked the language and tested citations to exact revisions. We also followed a handover between coding agents and traced how a rebuild lost three relationships. The [chapter on December 24 and 25](wiki/one-reader.md) follows how two versions of the reader became one. An agent drafted it from the commits and the owner's messages.

The text and navigation are available under [CC BY 4.0](LICENSE.md). The page itself includes the [distribution terms for the reader and its logo](https://github.com/insearcher/meatmap/blob/623b0adc48191b672df7bcb5716fa03efb9bdf1e/NOTICE.md).

The [handover projects](handoff/), caption text and edited recording adapt this history under the same CC BY 4.0 terms. The recording includes real browser views and typeset command output. OpenSpec excerpts and data © 2025 FISSION AI INC retain their [MIT notice](docs/demos/LICENSE-OpenSpec.txt).
