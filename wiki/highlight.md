---
type: "note"
title: "What stayed highlighted after navigation?"
---
# What stayed highlighted after navigation?

In the story with two checks, one report covers delivery of documents and the other covers the rules agents use. Imagine reading the second while the map still highlights the first. Both texts can be accurate, yet the on-screen cue points to the wrong evidence.

That illustrates the risk of a stale selection. We fixed the reader so the previous highlight clears when the article changes. A navigation check should now compare the open text with the selection on the map.

## What we tested

We ran two sets of checks in Chrome with mobile emulation. One contained 18 scenarios and the other 34. These counts tell us neither the number of unique cases nor the number of readers.

We did not perform these checks on a physical iPhone. Emulation shows how the interface behaves under the chosen conditions. We still need to see how the gesture works on the device and whether readers can resume in the right place afterward.

[The next phone test](phone-test.md) · [Why we changed article behavior](mobile.md) · [Contents](index.md)
