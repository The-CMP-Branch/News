---
layout: post
title: "The Really Small Software Company Updates Apps with HTML and Markdown Help"
date: 2026-12-08 08:00:00 +0000
summary: "Richard Windley has updated applications from The Really Small Software Company so their manuals are HTML and Markdown, opened through the usual RISC OS help mechanism, with further changes to Markdown, Sourcery, Grimoire and LangMan."
tags: [software, development]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20704"
source_name: "RISC OS Open Forums"
---

Richard Windley of The Really Small Software Company posted a new batch of updates on 7 December 2026 in the RISC OS Open Announcements forum topic [Updates from The Really Small Software Company](https://www.riscosopen.org/forum/forums/1/topics/20704). This follows earlier coverage of [Grimoire 1.15]({{ '/2026/11/06/grimoire-1-15-programmer-editor-update/' | relative_url }}) and a [November round of SampleEd, Markdown, Mermaid and Sourcery updates]({{ '/2026/11/07/really-small-software-company-updates-part-2/' | relative_url }}).

Every updated application that previously had a PDF manual now ships HTML and Markdown versions instead. Those manuals are opened through the normal RISC OS help mechanism.

## Markdown

Windley updated Markdown so that it can follow links in pages, and so that it can show JPEG and PNG images as well as the Mermaid diagrams it already supported. It is now associated with the new Markdown filetype if nothing else has already registered for it.

## Sourcery, Grimoire and LangMan

Sourcery now starts on RISC OS 10, and its export facility has been improved slightly.

Grimoire has three changes: the caret stays in the right place when a window with word wrap is resized; it has gained external edit support; and it no longer pollutes the WIMP sprite pool.

LangMan has a small fix so that it runs on RISC OS 10.

## Manuals only

Fade, APITest, Mermaid, Fontastic and Docktor are included in this round for the same manual change: HTML and Markdown help in place of PDFs, where they had them.

The software is available from [The Really Small Software Company](https://www.reallysmall.co.uk/), with discussion in the [forum announcement](https://www.riscosopen.org/forum/forums/1/topics/20704).
