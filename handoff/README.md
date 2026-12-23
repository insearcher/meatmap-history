# Replay a handover between two coding agents

The first agent had two public notes. The second started from the delivery and two more notes, with no access to the first conversation. Both worked offline. [Explore the result](https://insearcher.github.io/meatmap-history/demos/handoff.html#article/handover/?question=checks) · [Watch the recording](https://insearcher.github.io/meatmap-history/demos/handover.mp4) · [Read the captions](../docs/demos/handover.vtt).

## Rebuild both versions

Put this repository next to [Meat Map](https://github.com/insearcher/meatmap) in folders named `meatmap-history` and `meatmap`. From the `meatmap` folder, with Node.js 22+ and fresh output names, run the following commands. The recording uses copies of `first` and `second` in the tool folder.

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

The last command prints the [original article](first/docs/handover.md) with a historical warning. Compare it with the [new wording](second/docs/handover.md). The first agent wrote about the installation. The second qualified the claim as one installation and identified the next check. Three old articles remain in [the archive](second/editions/). All 11 original and 15 current references resolved to the expected bytes in our replay. HTML contains the current texts only.

## Inputs and limits

Both agents used the [same public tools](https://github.com/insearcher/meatmap/tree/cddc50bc2d5209139bef9a2577d7b7d2012eb1a0). Line numbers in the projects refer to the following revision, counting the header.

- First shift — [team account](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/packet.md) and [guest account](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/guest.md).
- Second shift — the above files, editable map, HTML and directions, plus [the walkthrough](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/team-checks.md) and [highlight checks](https://github.com/insearcher/meatmap-history/blob/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd/wiki/highlight.md).

We explicitly asked the second agent to preserve earlier work and verify a pin. The walkthrough supplied interpretation. The results describe one exercise. Nobody tested a physical phone or measured how readers understood the map. The original incident records were unavailable.

These two projects are AI-assisted adaptations of [The story of Meat Map](https://github.com/insearcher/meatmap-history/tree/01fcf06674d8fa4c5b5f1a4a12978cf05c0757fd), © 2026 insearcher, [CC BY 4.0](../LICENSE.md). The agents reorganized four notes into articles, separated observations from proposals and saved earlier editions. Role labels describe the reconstruction. The recording combines browser captures with typeset excerpts from the notes and real command output. [Reader terms](https://github.com/insearcher/meatmap/blob/main/NOTICE.md) apply to the software and logo.
