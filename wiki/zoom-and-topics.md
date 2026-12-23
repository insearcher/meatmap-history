---
type: "note"
title: "Zooming out without leaving a topic"
---
# Zooming out without leaving a topic

In our first prototype, grouping a branch collapsed it to one card. Expanding the group brought back the documents and their links. That led us to try changing the level of detail as people zoomed. After the first demo, we put off deciding whether to add that behavior to the main interface.

## How our choice changed

One early version expanded the topic under the pointer when the reader zoomed in. After trying it, the owner chose to open the working tab on the full graph. The overview and automatic changes in detail were separate options.

On a phone, a guest might zoom out to fit a long branch on screen. At 60% zoom or below, the version we tested could take them up a level even with their fingers over empty space. The gesture they needed to see the branch could close it.

In guest build alpha.11, leaving a topic became an explicit action. The first time you enter a topic, the reader fits the whole topic on screen. Gestures change the scale inside it. You use the topic trail to leave and can restore your previous position when you come back. Guests looking for an overview have different needs from team members opening the full working graph.

Even inside the right topic, readers could lose sight of the map behind [an open article](mobile.md).

## Why a sequence never wraps

When we tried to save space in an early mockup, consecutive actions ended up in one column. We settled on the same rule for both orientations. Five consecutive steps take five columns in a horizontal view or five rows in a vertical view. Parallel checks can sit side by side. On a narrow screen, the scale changes.

After folding a group, check that dependencies still point forward. On expansion, all the supporting evidence should reappear. A tidy overview can otherwise distort the order of the work.

[Distinguishing a topic from an article](cards.md) · [What guests saw](guest.md) · [Contents](index.md)
