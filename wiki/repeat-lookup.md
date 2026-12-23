---
type: "exercise"
title: "Can a second reader recover the original sailing time?"
---
# Can a second reader recover the original sailing time?

**Open exercise.** Our automated test covers the file lookup. We still want to know whether a second reader can explain the change without the first reader's notes.

You'll need Node.js 22 or later and the [Meat Map source](https://github.com/insearcher/meatmap). Run [the edition commands](https://github.com/insearcher/meatmap/blob/main/docs/agent-guide.md#check-an-exact-edition) from the product directory. The ferry and all its figures are fictional.

## Prepare a copy

Copy the `example` folder to a new folder called `trial`. Leave the original unchanged and run these two commands.

```sh
node map.mjs pin trial question
node map.mjs lookup trial ferry/question@128d56a8ff72
```

Save the full `edition` value from the first command. Keep an unedited copy of `trial/docs/question.md` outside the project. In the trial file, change only the proposed crossing time from 19:00 to 20:00. Pin the question again and save the new edition too.

## Give the second reader two references

Give another person or agent only the trial project and the two full references. Have them look up both in `trial`. Each address consists of `ferry/question@` followed by the edition. Ask which sailing time each source supports.

Now create `trial/editions/` and copy the unedited file there. Use the original 64-character edition followed by `.md` as the filename. Preserve every byte, including the line endings. Ask the same question again.

## Compare the answers

In the first round, the old address should fail and the new one should return 20:00. Once you add the archive, the old address should return 19:00 with a warning that the edition is historical. The current one should still return 20:00.

For each round, report which answers the files supported. Include the product revision and any warning the reader missed. A single correct answer based on memory or a guess would tell us little. A useful counterexample would be a reader who obtained both files but still acted on the earlier timetable.

[Why the reference mattered](exact-lookup.md) · [After the first release](after-release.md) · [Contents](index.md)
