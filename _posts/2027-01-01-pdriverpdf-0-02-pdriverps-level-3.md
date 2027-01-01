---
layout: post
title: "PDriverPDF 0.02 Released, with a Level 3 PDriverPS Rewrite"
date: 2027-01-01 07:55:00 +0000
summary: "Piers has released PDriverPDF 0.02, a RISC OS PDF printer driver with a !Printers backend and on-the-fly Unicode fonts, plus a less-tested C++ rewrite of Acorn's PDriverPS that uses a Level 3 definition file."
tags: [software, printing]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20762"
source_name: "RISC OS Open Announcements"
---

Piers has released PDriverPDF 0.02, including a !Printers backend and a PDF printer definition file. He announced it on 31 December 2026 in the RISC OS Open Announcements topic [PDriverPDF and PDriverPS (level 3).](https://www.riscosopen.org/forum/forums/1/topics/20762). GitHub commits on the project are authored as Piers Wombwell.

The release includes a patch to drag over !Printers. Piers asks users to back !Printers up first, and says the patch does not modify any existing files on a standard !Printers.

The main improvement is generating Unicode fonts on the fly, together with many bug fixes. The release is on GitHub at [pwombwell/PDrivers](https://github.com/pwombwell/PDrivers), with full source and commit history. The zip is in the [Releases](https://github.com/pwombwell/PDrivers/tree/main/Releases) folder (`PDrivers-0.02.zip`); the announcement says to click the zip, then download the raw file.

Also included, but intentionally not in the !Printers patch, is Piers's C++ rewrite of Acorn's PDriverPS. He says it should be equivalent for Level 1 and Level 2, and that using the Level 3 definition file generates much better quality images. For PDFs he recommends PDriverPDF, which supports full transparency that PostScript cannot. The PostScript driver has had much less testing.

PDriverPDF has built-in support for generating clickable indexes and contents (see the repository Docs), which requires applications to send appropriate MiscOp calls. Piers notes that this API is subject to change. He has a local patch and applets for Ovation Pro, including a "Save as PDF" menu option.

The drivers are designed to be 64-bit compatible. They compile with clang (for 64-bit RISC OS or testing on macOS) or Norcroft C++. Piers says he has added namespaces to the Norcroft side but has not yet pushed that to GitHub.
