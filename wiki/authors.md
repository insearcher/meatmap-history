---
type: "note"
title: "Sharing one wiki while keeping another private"
---
# Sharing one wiki while keeping another private

As we discussed sharing work across projects, we saw a drawback of putting everything in a shared database. Someone may agree to share a conclusion while keeping the underlying work private. Once a bundle includes copies of all the documents, a button to hide the source cannot give the author control of those copies again.

## Two places for knowledge

We chose one catalog for a shared OKF library and independent author wikis. Contributors can maintain common material directly in the library. For work an author hosts elsewhere, the library only needs an approved description and an entry link. The articles stay with the author. Readers use their own access rights to open them.

For the first stage, Git repositories were enough. We release the library and the agent tools separately. We deferred a shared server and a joint search service. We can revisit that decision if we need search that respects different readers' permissions.

## What the trials showed

In a local model with two readers, both could open a new revision after an edit. After we revoked access for one reader, a fresh request from that reader no longer returned the material. The other reader kept access. The first still had a copy saved earlier. If even the existence of a source must remain private, a public catalog card is unsuitable.

In another trial the author could update an article without editing the library. A recipient without access saw a clear indication of missing content. For one real wiki the entry point existed only on a local branch. We could not offer that as a public link.

## How two changes came together

Proposals for a shared section and an external wiki passed their checks individually, but both touched the last line of the contents. We put the sections in different places and retested both orders of application. The library rules and the agent tools gained support for author wikis. Of the two examples, the shared teaching section entered the library. The separate author's example stayed local.

That raised a question about content. [Could someone pick up real work from teaching pages?](contribution.md)

[Why revisions matter](versions.md) · [Contents](index.md)
