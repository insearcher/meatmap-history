---
type: "note"
title: "Why the BB plugin moved into the public repository"
---
# Why the BB plugin moved into the public repository

[Making the two readers look alike](familiar-look.md) left two copies of the code. On December 25 they shared 43 files by name, and 20 of those differed. Each fix had to be written, tested and released twice.

The plugin was also private. Someone could download the standalone reader, but nobody outside could install the map that we use every day.

## Our decision

We considered a separate public repository for BB tools. For one plugin that shares most of its code with the reader, a folder was simpler. The plugin [moved to `integrations/bb`](https://github.com/insearcher/meatmap/commit/24330e5), and both readers now build from the same graph, article and control code.

BB installs that folder on its own, without the rest of the repository. The build therefore puts copies of the shared files into it. If someone edits the original and forgets to rebuild, a test fails.

## What we checked

All 133 tests of the reader and 216 tests of the plugin passed after the move. We opened three real maps in a browser, then ran the plugin from the published folder in our own BB. The goals, marks and articles worked there.

Two things remain. The plugin's full tests run on our machine and are not yet part of the checks on GitHub. We also haven't tried the [install command](https://github.com/insearcher/meatmap/blob/main/integrations/bb/README.md#install) on a clean copy of BB. If you do, tell us what happened.

The two private repositories from the early stage are now read-only. New work goes to [Meat Map](https://github.com/insearcher/meatmap), and the reasons for it go here.

[Continue the work](after-release.md) · [Contents](index.md)
