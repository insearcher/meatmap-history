# Replay a handover between two coding agents

Both agents worked offline. The first started with two public notes. The second got the first agent's files and two more notes, without access to the conversation. [Explore the result](https://insearcher.github.io/meatmap-history/demos/handoff.html#article/handover/?question=checks) · [Watch the recording](https://insearcher.github.io/meatmap-history/demos/handover.mp4) · [Read the captions](../docs/demos/handover.vtt).

## Rebuild both versions

Put this repository next to [Meat Map](https://github.com/insearcher/meatmap) in folders named `meatmap-history` and `meatmap`. Run these commands from `meatmap` with Node.js 22+. Choose fresh output filenames so you keep any earlier builds. The paths in the recording differ because we copied `first` and `second` into the tool folder.

```sh
node map.mjs check ../meatmap-history/handoff/first
node map.mjs render ../meatmap-history/handoff/first first.html
node map.mjs check ../meatmap-history/handoff/second
node map.mjs render ../meatmap-history/handoff/second second.html
node map.mjs lookup ../meatmap-history/handoff/second merge-handover/handover@b81302565f4d
```

| Editable project | Articles | Links | Waiting for review |
| --- | ---: | ---: | ---: |
| [First](first/docs/handover.md) | 11 | 13 | 0 |
| [Second](second/docs/handover.md) | 15 | 22 | 0 |

Open `first.html` and highlight **Which copy did each person inspect?** Select **Findings accepted** and follow both incoming links. Then open `second.html` and read **Checks complete, rollout open**. What did the second agent narrow down?

The last command prints the [original article](first/docs/handover.md) with a historical warning. Compare it with the [new wording](second/docs/handover.md). The first agent reported that the installed rules lacked the change. The second made clear that the reviewer had checked just one installation and suggested what to verify next. Three old articles remain in [the archive](second/editions/). In our replay, all 11 original and 15 current references returned exactly the bytes we expected. The HTML shows only the current versions.

## Will the old citation still open?

We deliberately left `editions/` out of a copy of the second handover. The map still passed `check`. It contained all 15 current articles, but `lookup` couldn't recover the first agent's original handover.

[Trace the decision in your browser](https://insearcher.github.io/meatmap-history/demos/citation.html#article/share/). Select **Waiting for input review**, then **04 The old citation worked on the full copy**. Open **Review inputs** and choose **Open current version of lookup**. You'll see which copy failed. The HTML shows the latest report. To recover the earlier one, run the replay.

You can skip the earlier build steps. Put [this repository](https://github.com/insearcher/meatmap-history) and [Meat Map v0.4.0-alpha.25](https://github.com/insearcher/meatmap/tree/v0.4.0-alpha.25) side by side in folders named `meatmap-history` and `meatmap`. From `meatmap`, run the replay with Node.js 22 or later. It creates `citation-test`, so stop if that path already exists.

```sh
node ../meatmap-history/handoff/audit.mjs ./map.mjs ./citation-test
```

| Copy of the handover | Files | Waiting for review in that copy | Original wording |
| --- | ---: | ---: | --- |
| Full archive | 20 | 0 | All 1,405 bytes |
| No archive | 17 | 0 | Lookup failed |
| Just the cited edition in the archive | 18 | 0 | All 1,405 bytes |

<details>
<summary>Read the original article and the report that checked it</summary>

After a successful replay, stay in `meatmap`. This prints the first agent's 1,405-byte article from the full copy.

```sh
node map.mjs lookup ./citation-test/full merge-handover/handover@b81302565f4d
```

The **lookup report** has its own address. It records the version of Meat Map used to run the check. When we switched from [alpha.25](https://github.com/insearcher/meatmap/tree/v0.4.0-alpha.25) to [alpha.29](https://github.com/insearcher/meatmap/tree/v0.4.0-alpha.29), the article stayed identical, but the report's address changed.

In a POSIX shell, read the report's revision from the start of your run and use it to retrieve the report for the full copy.

```sh
revision=$(node -p "require('./citation-test/before.json').nodes.find(n => n.id === 'lookup').revision") &&
  node map.mjs lookup ./citation-test/review "delivery/lookup@$revision"
```

Both lookups print a historical edition warning to stderr. That's expected.

</details>

The [script](audit.mjs) records the file list and checksums for each copy. In a separate five-article map it records which two findings the recommendation relied on. One covers the current articles. The other depends on the lookup report for the full copy.

Replace that report with either of the other results and Meat Map flags the second finding for review and marks the recommendation as blocked. The same thing happens when `lookup` returns the original words from the smaller archive. The report names a different set of files. The check on the current articles stays unchanged.

An old report can still give you an empty queue after the files go missing. Run `lookup` on the copy you actually send. This exercise tests one citation.

AI agents ran the checks and wrote the replay. The script runs the commands again and reuses an adaptation of the agents' findings. It doesn't call a model. [MIT license for the script](../docs/ship/LICENSE.txt).

## Inputs and limits

Both agents used the [same public tools](https://github.com/insearcher/meatmap/tree/cddc50bc2d5209139bef9a2577d7b7d2012eb1a0). The line numbers refer to the linked revision and include each file's header.

- First shift — [team account](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/packet.md) and [guest account](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/guest.md).
- Second shift — the above files, editable map, HTML and directions, plus [the walkthrough](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/team-checks.md) and [highlight checks](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/highlight.md).

We asked the second agent to keep the earlier work and verify a pin. It also had a walkthrough explaining how to interpret the reports. We didn't have the original incident records.

This was a single exercise. We didn't test on a physical phone or measure how well readers understood the map.

These two projects are AI-assisted adaptations of [The story of Meat Map](https://github.com/insearcher/meatmap-history/tree/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd), © 2026 insearcher, [CC BY 4.0](../LICENSE.md). The agents reorganized four notes into articles, separated observations from proposals and saved earlier editions. Role labels describe the reconstruction. The recording combines browser captures with typeset excerpts from the notes and real command output. [Reader terms](https://github.com/insearcher/meatmap/blob/main/NOTICE.md) apply to the software and logo.
