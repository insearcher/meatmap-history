---
type: "note"
title: "Zooming out without leaving a topic"
---
# Zooming out without leaving a topic

In our first prototype, a group replaced a whole branch with one card. Expanding it brought back the documents and their links. That gave us a reason to try changing the level of detail as people zoomed. After the first demo, we deferred the decision to bring this into the main interface.

## How our choice changed

One early version expanded the topic under the pointer when the reader zoomed in. After trying it, the owner chose to open the working tab on the full graph. The overview and automatic changes in detail were separate options.

On the guest map we encountered the reverse problem. A reader on a phone might zoom out to fit a long branch. At 60% zoom or below, the version we tested could take them up a level even with their fingers over empty space. The gesture they needed to see the branch could close it.

In guest build alpha.11, leaving a topic became an explicit action. The reader fits the entire topic on first entry. Gestures change the scale inside it, and the topic trail leads out. On a return visit the reader can restore the previous position. Guests getting an overview and team members opening the full working graph have different needs.

Later another question arose. Even inside the right topic, readers could lose sight of the map behind [an open article](mobile.md).

## Why a sequence never wraps

In an early mockup, an attempt to fit the steps more tightly put consecutive actions in one column. We settled on a shared rule. Five consecutive steps take five columns in a horizontal view or five rows in a vertical view. Parallel checks can sit side by side. A narrow screen changes the scale.

After folding a group, check that dependencies still point forward. On expansion, all the supporting evidence should reappear. A tidy overview can otherwise distort the order of the work.

[Distinguishing a topic from an article](cards.md) · [What guests saw](guest.md) · [Contents](index.md)
