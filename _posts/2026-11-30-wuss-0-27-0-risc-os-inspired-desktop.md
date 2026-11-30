---
layout: post
title: "David Thomas Releases Wuss 0.27.0, a RISC OS-inspired Desktop Written in C99"
date: 2026-11-30 16:50:00 +0000
summary: "David Thomas has released Wuss 0.27.0, a C99 desktop environment inspired by RISC OS, adding the Lettering bitmap font editor and building against DPTLib 0.11.0."
tags: [software, open-source]
source_url: "https://github.com/dpt/Wuss"
source_name: "Wuss on GitHub"
---

David Thomas has released [Wuss](https://github.com/dpt/Wuss) 0.27.0, a desktop environment inspired by RISC OS and written in portable C99. Version 0.27.0 is dated 26 November 2026 and needs [DPTLib](https://github.com/dpt/DPTLib) 0.11.0. [The Icon Bar's weekly open-source update](https://www.iconbar.com/articles/RISC_OS_open_source_developments_weekly_update_28th_November_2026/index2431.html) of 28 November summarised the release.

Wuss is a window manager with optional layers for furniture, icons, menus, gadgets and shared components. The GitHub [README](https://github.com/dpt/Wuss/blob/main/README.md) describes it as handling window creation, z-ordering, mouse routing, dirty-region redraw and client-delegated content. It began as part of DPTLib and still uses that library for bitmaps, fonts and geometry. The interactive demo needs SDL3, libpng and libjpeg.

The repository documents builds for Linux, macOS and Windows, a WebAssembly demo (via Emscripten), and a GCCSDK toolchain file for RISC OS.

## Lettering and other 0.27.0 work

The Icon Bar describes Lettering as a substantial addition: a bitmap font editor with glyph previews, drag-and-drop copying and adjustable character cells. The project's [SUMMARY](https://github.com/dpt/Wuss/blob/main/SUMMARY.md) for 0.27.0 adds that it has a glyph grid, zoomable glyph editors and undo, and that the Chars task can open the shown font in it.

Painting gained richer gradients and individual colour-channel editing. Texture editing gained new nodes and clearer graph controls. Thomas also improved unsaved-document prompts, desktop shutdown handling and pointer customisation. DPTLib 0.11.0, the Icon Bar notes, adds colour ramps, more gradient shapes and expanded bitmap-font facilities, alongside rendering fixes and more flexible memory allocation.

Source, the changelog and build notes are in the [Wuss GitHub repository](https://github.com/dpt/Wuss).
