---
layout: post
title: "Marc Warne Releases a BBC BASIC Language Server for Editing on Linux"
date: 2026-12-09 08:00:00 +0000
summary: "Marc Warne has written a small language server and VS Code extension for BBC BASIC V/VI, so old programs can be edited on Linux with diagnostics, SWI help from OSLib, and support for tokenised ,ffb files."
tags: [software, development, bbc-basic]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20705"
source_name: "RISC OS Open Forums"
image: /assets/images/bbcbasic-lsp-vscode.png
image_alt: "VS Code editing a BBC BASIC program, with problems listed below the code and the OS_Byte SWI documented in a hover"
---

Marc Warne announced a small language server (LSP) for BBC BASIC V and VI, plus a VS Code extension that packages it, on 8 December 2026 in the RISC OS Open Announcements forum topic [BBC BASIC language server for editing on Linux (VS Code, Neovim, Emacs, Helix)](https://www.riscosopen.org/forum/forums/1/topics/20705). The project is at [kernel-oops/bbcbasic-lsp](https://github.com/kernel-oops/bbcbasic-lsp) on GitHub, under the MIT licence.

He wanted to dig out BBC BASIC programs he wrote a long time ago and work on them on Linux, with AI coding agents. Those agents work better when the editor understands the language.

[![VS Code editing a BBC BASIC program, with problems listed below the code and the OS_Byte SWI documented in a hover]({{ '/assets/images/bbcbasic-lsp-vscode.png' | relative_url }}){: width="1400" height="860" loading="lazy"}]({{ '/assets/images/bbcbasic-lsp-vscode.png' | relative_url }})

*VS Code editing BBC BASIC, with diagnostics listed and an OS_Byte SWI hover. Screenshot: Marc Warne / bbcbasic-lsp on GitHub (MIT licence).*

The server is written in Node.js. It reports `GOTO`/`GOSUB` to lines that do not exist, duplicate or out-of-order line numbers, unterminated strings, unclosed or stray `WHILE`, `REPEAT`, `CASE` and block `IF`, and `PROC`/`FN` routines that are called but never defined.

Hover and completion for SWIs include register details taken from the user's own copy of OSLib. A gentle hint appears when a `SYS` call passes or reads a register OSLib does not list. OSLib is not bundled, because of its licence; you point the server at your own copy.

Go to definition and find references work for `PROC`/`FN`, variables, assembler labels and line numbers. There is an outline of procedures and functions, and syntax highlighting including inline assembler.

Tokenised `,ffb` files open directly as read-only detokenised text, using a built-in detokeniser, so old programs or the ROOL source tree can be browsed without converting first. Warne ran it over the BASIC programs in the RISC OS source tree, and all 323 tokenised files detokenise.

The server works in any editor that speaks LSP. The README has tested setups for Neovim, Emacs and Helix. The VS Code extension is installed from a `.vsix` on the [GitHub releases page](https://github.com/kernel-oops/bbcbasic-lsp/releases); it is not on the Visual Studio Marketplace or Open VSX. VSCodium and Cursor should work, though so far only the web build of VS Code has been tried.

Warne calls it early days and fairly niche, since most people write BASIC on RISC OS in StrongED or Zap. It was written with a lot of help from AI coding tools and checked against real code. He welcomes bug reports and odd programs that trip it up.

The code is on [GitHub](https://github.com/kernel-oops/bbcbasic-lsp), with discussion in the [forum announcement](https://www.riscosopen.org/forum/forums/1/topics/20705).
