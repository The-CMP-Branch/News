---
layout: post
title: "Richard Walker Releases Assembler-Free LineEditor Module Rewrite"
date: 2026-12-22 16:55:00 +0000
summary: "Richard Walker has released an assembler-free rewrite of the RISC OS LineEditor module, written in the style of a ROOL component with persistent command-line history and filename auto-completion."
tags: [software, release, open-source]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20735"
source_name: "RISC OS Open Announcements"
---

On 22 December 2026, Richard Walker announced a new LineEditor module on the RISC OS Open Announcements forum in [topic 20735](https://www.riscosopen.org/forum/forums/1/topics/20735). The work is an assembler-free implementation of the existing LineEditor module's functionality, written in the style of a ROOL component so that it could potentially be considered for inclusion in the OS ROM in future.

The main features are command-line editing, command history persisted to disc, and filename auto-completion.

Source code and documentation are on ROOL GitLab at [gitlab.riscosopen.org/rwalker/lineeditor](https://gitlab.riscosopen.org/rwalker/lineeditor). Walker notes that the tree can be fetched with Git and built locally with the Desktop Development Environment (DDE). The module can also be baked into a RISC OS ROM; he has tested this himself with an IOMD ROM under RPCEmu.

Continuous integration builds are produced by ROOL's GitLab server. The [latest build artifacts](https://gitlab.riscosopen.org/rwalker/lineeditor/-/jobs/272640/artifacts/browse/RiscOS/Install/) are linked from the announcement. Users must set the downloaded file's filetype to Module, then double-click it or place it in PreDesk.

A temporary IOMD test ROM is available at [richardwalker.letterboxes.org.user.fm/riscos/iomd531.zip](http://richardwalker.letterboxes.org.user.fm/riscos/iomd531.zip).

Walker welcomes feedback on useful features, bugs, or unclear documentation.

This is a separate implementation from Jon Abbott's / JASPP 26/32-bit neutral [LineEditor 2.79]({{ '/2026/11/25/lineeditor-2-79-command-line-history/' | relative_url }}), which this site covered on 25 November 2026.
