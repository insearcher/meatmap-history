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

## Inputs and limits

Both agents used the [same public tools](https://github.com/insearcher/meatmap/tree/cddc50bc2d5209139bef9a2577d7b7d2012eb1a0). The line numbers refer to the linked revision and include each file's header.

- First shift — [team account](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/packet.md) and [guest account](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/guest.md).
- Second shift — the above files, editable map, HTML and directions, plus [the walkthrough](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/team-checks.md) and [highlight checks](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/highlight.md).

We asked the second agent to keep the earlier work and verify a pin. It also had a walkthrough explaining how to interpret the reports. We didn't have the original incident records.

This was a single exercise. We didn't test on a physical phone or measure how well readers understood the map.

These two projects are AI-assisted adaptations of [The story of Meat Map](https://github.com/insearcher/meatmap-history/tree/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd), © 2026 insearcher, [CC BY 4.0](../LICENSE.md). The agents reorganized four notes into articles, separated observations from proposals and saved earlier editions. Role labels describe the reconstruction. The recording combines browser captures with typeset excerpts from the notes and real command output. [Reader terms](https://github.com/insearcher/meatmap/blob/main/NOTICE.md) apply to the software and logo.
