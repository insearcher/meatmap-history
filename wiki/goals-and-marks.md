---
type: "note"
title: "Can a map show whether the work still serves the goal?"
---
# Can a map show whether the work still serves the goal?

A map shows what agents did. After two days of steady work it can still be hard to say whether any of it moved the project where its owner wanted.

The owner proposed keeping the goals in view on the map, with an agent that compares recent work against them.

## The first design was rejected

The prototype showed the goals in a strip under the header. The owner turned it down and described another version. A target icon stays in the corner of the graph, and a click opens a window with the goals. That is [what we built](https://github.com/insearcher/meatmap/commit/1904d64).

Select a goal to highlight the articles that moved it. **Outside current goals** shows the rest. Short marks under the cards say where the work took a decision, turned aside or got stuck.

## Who may change a goal

An agent may, but only through [separate instructions](https://github.com/insearcher/meatmap/blob/main/skills/meatmap-goals/SKILL.md) and when the owner asks for it directly. If an agent could adjust a goal during other work, the work would always appear to be on course. The earlier wording is kept.

## Do two agents agree?

We tried this on a private project with 36 pages from two days. An agent placed 4 of them under a goal and 25 outside. The other 7 recorded where the project was going.

A second agent repeated the placement on its own and disagreed on 9 of the 36. We made the rules stricter, and it disagreed on 3. We then clarified the rules once more and have not repeated the test. One project and two agents say little about how this works for other people.

To try it on your wiki, see [how to record the goals](https://github.com/insearcher/meatmap/blob/main/okf/README.md#keep-the-goals-in-view).

[One code for both readers](plugin-move.md) · [Contents](index.md)
