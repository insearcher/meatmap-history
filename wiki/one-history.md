---
type: "note"
title: "What happens when you edit both the wiki and the map?"
---
# What happens when you edit both the wiki and the map?

In a project about contributing to open source, we tried an intermediate arrangement. The team kept writing in the usual place. Alongside it we prepared a verified OKF snapshot of 196 articles and 490 links. On copies, we replayed the last change from 193 to 196 articles and recovered both states. Checking the first snapshot revealed an extra line in an internal log. A simple check of the current revision had missed it. Verifying and restoring the log took a separate step.

A second snapshot helps with migration tests. Keeping it in everyday use raises a question about which text takes precedence. We edited only the wiki article on a copy. Restoring from the archive brought back the earlier text.

## Write once and read in several ways

The owner chose to work toward one history from which we could produce the familiar map. In a trial, updating the contents along with the articles took one commit. Repeating the operation made no changes. Reverting with a new commit restored the previous file tree.

We also tested reading. One development snapshot opened 716 current and 31 previous revisions. Eleven old revisions had evidence of their own. In another trial the general update command missed transformations on 113 of 196 pages. We deferred moving all projects with a single command.

Access imposes a further limit. When two sources have different audiences, check permissions for the full history, including side branches, before combining them. Permission to migrate leaves any decision to discard previous materials with the owner. We reviewed temporary copies separately after testing recovery.

[What we took from OpenWiki](openwiki.md) · [How we tested the migration](restoration.md) · [Contents](index.md)
