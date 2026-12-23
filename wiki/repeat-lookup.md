---
type: "exercise"
title: "Can a second reader recover the original sailing time?"
---
# Can a second reader recover the original sailing time?

**Open exercise.** Our automated test covers the file lookup. We still want to know whether a second reader can explain the change without the first reader's notes.

Use Node.js 22 or later and the [Meat Map source](https://github.com/insearcher/meatmap) with [the edition commands](https://github.com/insearcher/meatmap/blob/main/docs/agent-guide.md#check-an-exact-edition). Start in the product directory. The ferry and all its figures are fictional.

## Prepare a copy

Copy the `example` folder to a new folder called `trial`. Leave the original alone. Run these two commands.

```sh
node map.mjs pin trial question
node map.mjs lookup trial ferry/question@128d56a8ff72
```

Save the full `edition` from the first command. Keep an unedited copy of `trial/docs/question.md` outside the project. Change only the proposed crossing in the trial file from 19:00 to 20:00. Pin the question again and keep that new edition too.

## Give the second reader two references

Ask another person or agent to look up both full references in `trial`. Each address has the form `ferry/question@` followed by the edition. Ask which sailing time each source supports. Give them only the trial project and the references.

Now create `trial/editions/` and put the unedited file there. Name it with the original 64-character edition followed by `.md`. Preserve the bytes, including line endings. Ask the same question again.

## Compare the answers

In the first round, the old address should fail and the new one should return 20:00. With the archive present, the old address should return 19:00 and a historical warning. The current one should still return 20:00.

Report which answers were supported in each round, the product revision and any warning the reader missed. A single correct answer based on memory or a guess would tell us little. A useful counterexample would be a reader who obtained both files but still acted on the earlier timetable.

[Why the reference mattered](exact-lookup.md) · [After the first release](after-release.md) · [Contents](index.md)
