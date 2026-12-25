---
type: "note"
title: "Why a map lost links that were in the files"
---
# Why a map lost links that were in the files

A private project held 196 articles in OKF, with 490 links recorded between them. We built a map with the public converter. It drew the cards and showed none of those links.

The build had finished without an error. The converter took relationships from a separate navigation file and ignored the ones recorded on the pages themselves, along with each page's state and author. The map told you which section an article belonged to and nothing about what had led to it.

## What we changed

The converter now [reads links, states, authors and originals](https://github.com/insearcher/meatmap/commit/81051dd) from the pages. We checked that every recorded link and state from that project reached the map.

Links to private conversations stay out of a map that people can share. The card only says how many originals were withheld.

This was the second time a build succeeded and relationships went missing. [The first time](rebuild-check.md) we lost three of them, and a correct page count hid the problem. Count the links as well as the pages.

[What came next](topics-first.md) · [Contents](index.md)
