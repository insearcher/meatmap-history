---
type: "note"
title: "Writing the article before the card"
---
# Writing the article before the card

At first the coordinator edited the map and we generated a wiki from it. We tried reversing the order. We recorded the decision to run the trial and the first assignment directly in OKF. Then we generated cards from the articles and read both in the familiar side panel.

The decision retained two distinct sources. One explained the proposal and the other showed which part the owner approved. The report pointed to the [original assignment](past.md). Opening that exact assignment after closure required an earlier revision.

## Editing the record

We chose one editor for the local development history. The editor prepares a draft. Before saving, the system checks whether the starting revision is still current, whether the evidence opens and whether it can rebuild the cards. An independent change to a card stops the save until someone reconciles the difference.

There was a technical cost. When we split the modules, we had to check that the two representations agreed across 509 articles and 806 links. The existing tab kept reading generated cards. Later we tested reading an authorized Git snapshot and loading text on demand. That test ran in a controlled environment. It tells us little about which projects have actually switched.

## What a correction taught us

In a teaching example, a measurement took 42 seconds. We chose a 60-second limit based on it. Someone then corrected the measurement to 24 seconds. The current article should show 24, and readers of the decision should be able to find where 42 came from. The chosen value stays at 60 until someone makes another decision. We have no evidence of the actual setting.

Undoing a change created another revision. Applying the same correction again added nothing. You can work through this example in ordinary Markdown using the [short recording guide](method.md).

[Why we tested a single history across projects](one-history.md) · [Contents](index.md)
