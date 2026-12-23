---
type: "note"
title: "What stayed highlighted after navigation?"
---
# What stayed highlighted after navigation?

In the story with two checks, one report covers delivery of documents and the other covers the rules agents use. Imagine reading the second while the map still highlights the first. Both texts can be accurate, yet the on-screen cue points to the wrong evidence.

We fixed the reader so the previous highlight clears when the article changes. When you test navigation, check that the map highlights the article you're reading.

## What we tested

We ran two sets of checks using Chrome's mobile emulation, one with 18 scenarios and the other with 34. Those counts don't tell us how many cases were unique or how many people used the reader.

We didn't run these checks on a physical iPhone. Emulation shows how the interface behaves under the conditions we chose. We still need to try the gesture on the device and see whether readers can pick up where they left off.

[The next phone test](phone-test.md) · [Why we changed article behavior](mobile.md) · [Contents](index.md)
