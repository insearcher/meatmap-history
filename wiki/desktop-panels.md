---
type: "note"
title: "Why one pixel mattered when opening the second panel"
---
# Why one pixel mattered when opening the second panel

A reader opened a community map on a computer. The article filled the lower part of the window, the graph had room for little more than the first row, and wide margins ran down both sides. We had already [changed the layout on phones](mobile.md). A desktop browser could still end up with the old arrangement, especially inside a narrower preview.

At 1280 × 720, we measured only 1098 × 334 pixels for the graph. The page capped the content width at 1100 pixels. Making that cap larger would leave the article competing with the map for vertical space.

## Try the boundary

The [panel change](https://github.com/insearcher/meatmap/commit/8c457cf6d21c6e9b78c1fd9777138ab2ce39344d) put the contents on the left and the article on the right. Either panel can close. The map uses the remaining width.

1. Open a map in a desktop browser at a viewport width of 1039 CSS pixels. Open the contents, then the article. The second panel should replace the first.
2. Increase the width to 1040. Open the contents again. Both panels should now fit.
3. Close both. Check that the map fills the available width and that you can still find the selected article.

In our browser check at 790 pixels, opening the contents left 546 pixels for the graph. Opening the article instead left 470. Closing the panel returned the full width. This was a browser window measurement. The [physical phone test](phone-test.md) remains open.

[How to continue](after-release.md) · [Contents](index.md)
