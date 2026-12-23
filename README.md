# The story of Meat Map

You return to a project after a break. Two checks on the map are complete. Can you give your agents the next assignment under the new rules?

We built Meat Map to help answer questions like this. Follow a decision back to the observations that led to it. This wiki tells the story of the reader itself, including failed attempts, changes prompted by feedback and questions we have yet to answer.

**[Explore the development map](https://insearcher.github.io/meatmap-history/)** · [Neurosouz community map](https://meatmap.neurosouz.com/)

**[Start at the beginning](wiki/first-shift.md)** · [Contents](wiki/index.md)

**[Get the reader](https://github.com/insearcher/meatmap)** · [How the standalone version came about](wiki/viewer.md)

## How one agent handed work to another

[Watch the 53-second demo](https://insearcher.github.io/meatmap-history/demos/handover.mp4) · [Read the captions](docs/demos/handover.vtt) · [Explore the updated map](https://insearcher.github.io/meatmap-history/demos/handoff.html#article/handover/?question=checks) · [Replay both builds](handoff/)

Two public notes became 11 linked articles. A second agent picked up the files without the first conversation, read two more notes and revised three articles. Can you find the original answer in the updated project?

- [What the first agent received](wiki/first-handoff.md)
- [How the second agent recovered the old answer](wiki/second-handoff.md)
- [Why a successful rebuild lost three relationships](wiki/rebuild-check.md)

For a larger codebase, [explore the OpenSpec example](https://insearcher.github.io/meatmap-history/demos/openspec.html#article/corpus/?section=find-a-topic&question=explore). Compare the requirement in the archive with the live one at the selected revision. [What we indexed](wiki/openspec-review.md) · [Rebuild the example](https://github.com/insearcher/meatmap/tree/main/examples/openspec).

## Work in progress

Read [where development continues](wiki/after-release.md). The [product repository](https://github.com/insearcher/meatmap) holds the code and tests. Here we record experiments, decisions and open questions. To contribute, choose a question, describe what you tried, link an exact revision and explain what result would change your conclusion. Open a pull request here for the account of the work. Link any related product change.

The [ferry handover](wiki/repeat-lookup.md) needs a second reader. You can try it offline with the product source.

## Two ways to try it

- **Reconstruct a decision.** Read the [handover assignment](wiki/try.md) and [the account of the checks](wiki/packet.md). Write your own answer before opening the [walkthrough](wiki/team-checks.md).
- **Continue the work.** If you have a physical iPhone and access to a built map, [try switching articles and returning to the map](wiki/phone-test.md). We have yet to run that test on the device.

## Reading the material

[Did the prompt disappear?](https://insearcher.github.io/meatmap-history/#article/exact-lookup/?section=did-the-prompt-disappear) Open sources **1**, **2** and **3**. Two versions of a README show how a blank line can lead you to the wrong conclusion. [Read the example on GitHub](wiki/exact-lookup.md#did-the-prompt-disappear).

[Open **After the decision** in the team review](https://insearcher.github.io/meatmap-history/#article/packet/?section=after-the-decision&question=two-checks). The map highlights the handover question. To share another passage, choose **… → Share a link**, select a heading and use **Copy link**.

The [wiki](wiki/index.md) contains ordinary Markdown pages in Open Knowledge Format (OKF). Follow their relative links without installing an app. The [navigation file](story.json) describes sections, short labels and paths grouped by question. Two pages being neighbors on a path does not by itself establish a dependency between the tasks.

We retell real events and identify teaching examples separately. Measurements refer to different versions and test conditions. The author retains the original working material. The [browser edition](docs/index.html) includes the reader in the page.

## Build the history map

Use Meat Map v0.4.0-alpha.16 or later for explicit evidence links. Download both repository archives and unpack them into adjacent folders named `meatmap` and `meatmap-history`. You need Node.js 22 or later, Python 3.10 or later and PyYAML. From the `meatmap` folder, run this command.

```sh
python3 -IB okf/build.py ../meatmap-history/story.json --map ./map.mjs -o ../history-map
```

Open `history-map/index.html` in a browser. Expect 44 articles and 47 links, including four explicit relationships. The 15-article handover and the OpenSpec example are separate maps. Repeat the command with `--check` to check for stale output without replacing the files. To try the exercise without hints, follow the assignment link above first. The overview shows the walkthrough titles too.

### Rebuild with the three source excerpts

A build from the two ZIP files preserves the source identifiers. It cannot check old Git objects. To reproduce the excerpts in the published map, use a local Git checkout of Meat Map that contains both cited commits.

Read the three identifiers in [the article header](wiki/exact-lookup.md) and review the file and line numbers. Following the [verification guide](https://github.com/insearcher/meatmap/blob/main/okf/README.md#check-an-exact-revision-offline), make a trusted policy outside the wiki. Set `repo` to your checkout, `github` to `insearcher/meatmap`, and `includeLines` to `true`. List all three reviewed identifiers in `references`. Keep the policy local.

Run the build above with `--citation-policy /path/to/policy.json`. In the **Did the prompt disappear?** section, check that source 2 shows an empty line and source 3 contains the link. A match proves which file supplied the excerpt. The interpretation is up to the reader.

## About this edition

Written by [insearcher](https://github.com/insearcher) with help from AI agents who reconstructed the sequence of work, drafted the material, translated it into English and checked it. This is a thematic account. The first snapshot contained 840 working records. Only titles were available for 12 of them. The latest section follows the first public release through desktop layout, language checks and a test of exact references, a handover between coding agents and the rebuild that lost three relationships.

The text and navigation are available under [CC BY 4.0](LICENSE.md). The page itself includes the [distribution terms for the reader and its logo](https://github.com/insearcher/meatmap/blob/623b0adc48191b672df7bcb5716fa03efb9bdf1e/NOTICE.md).

The [handover projects](handoff/), caption text and edited recording adapt this history under the same CC BY 4.0 terms. The recording includes real browser views and typeset command output. OpenSpec excerpts and data © 2025 FISSION AI INC retain their [MIT notice](docs/demos/LICENSE-OpenSpec.txt).
