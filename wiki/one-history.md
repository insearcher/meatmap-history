---
type: "note"
title: "What happens when you edit both the wiki and the map?"
---
# What happens when you edit both the wiki and the map?

On a project about contributing to open source, the team kept writing in its usual place while we prepared and verified an OKF snapshot of 196 articles and 490 links. Working on copies, we replayed the last change from 193 to 196 articles and recovered both states.

When we checked the first snapshot, we found an extra line in an internal log. A simple check of the current revision had missed it. We had to verify and restore the log separately.

A second snapshot helps when you're testing a migration. If you also use it day to day, which text takes precedence? We tried editing only the wiki article on a copy. Restoring from the archive brought back the earlier text.

## Write once and read in several ways

The owner chose to work toward a single history that we could use to build the familiar map. In a trial, we updated the contents and the articles in one commit. Running the update again changed nothing. A separate revert commit restored the previous file tree.

In one development snapshot, we could open 716 current and 31 previous revisions. Eleven of the old revisions had evidence of their own. In another trial, the general update command missed transformations on 113 of 196 pages. We put off migrating all projects with a single command.

Before you combine sources with different audiences, check permissions for the full history, including side branches. Even if you have permission to migrate the material, the owner still decides whether to discard earlier records. After testing recovery, we reviewed the temporary copies separately.

[What we took from OpenWiki](openwiki.md) · [How we tested the migration](restoration.md) · [Contents](index.md)
