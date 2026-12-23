---
type: "note"
title: "Sharing one wiki while keeping another private"
---
# Sharing one wiki while keeping another private

We considered putting work from several projects in one shared database. An author may agree to share a conclusion while keeping the underlying work private. Once a bundle includes copies of all the documents, a button to hide the source cannot give the author control of those copies again.

## Two places for knowledge

We chose one catalog for a shared OKF library and independent author wikis. Contributors can maintain common material directly in the library. For work an author hosts elsewhere, the library only needs an approved description and an entry link. The articles stay with the author. Readers use their own access rights to open them.

For the first stage, Git repositories were enough. We release the library and the agent tools separately. We deferred a shared server and a joint search service. We can revisit that decision if we need search that respects different readers' permissions.

## What the trials showed

In a local model with two readers, both could open a new revision after an edit. When we revoked one reader's access, a fresh request from that reader no longer returned the material. They still had the copy they'd saved earlier. The other reader kept access. If even the existence of a source must remain private, a public catalog card is unsuitable.

In another trial, the author could update an article without editing the library. A recipient without access saw a clear indication of missing content. One real wiki had its entry point only on a local branch, so we couldn't offer a public link to it.

## How two changes came together

The proposals for a shared section and an external wiki passed their checks individually, but both touched the last line of the contents. We moved the sections apart and tested the changes again in both orders. The library rules and the agent tools gained support for author wikis. The shared teaching section entered the library. The separate author's example stayed local.

[Could someone pick up real work from teaching pages?](contribution.md)

[Why revisions matter](versions.md) · [Contents](index.md)
