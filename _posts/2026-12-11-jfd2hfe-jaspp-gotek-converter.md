---
layout: post
title: "JFDtoHFE Converts JASPP Disc Images for FlashFloppy Gotek Drives"
date: 2026-12-11 08:00:00 +0000
summary: "DanielJ has released jfd2hfe, a Python converter that turns JASPP JFD floppy images into HFE files for FlashFloppy Gotek drives by recreating the original copy-protection glitches."
tags: [software, preservation, hardware]
source_url: "https://www.stardot.org.uk/forums/viewtopic.php?t=34125"
source_name: "StarDot Forums"
---

DanielJ (danielj) has published [jfd2hfe](https://github.com/drdpj/jfd2hfe), a Python program that converts JASPP floppy images from JFD format into HFE files for FlashFloppy Gotek drives. He announced it on [StarDot](https://www.stardot.org.uk/forums/viewtopic.php?t=34125) on 8 December 2026. The GitHub description reads: "Convert ADFFS JFD Archimedes floppy images to HFE for FlashFloppy/Gotek, recreating copy-protection glitches". The StarDot post notes that an LLM assisted in the program's generation.

[JASPP](https://www.jaspp.org.uk) continues to release patched, tested Archimedes games as JFD images that run under Jon Abbott's ADFFS. DanielJ writes that this works well on newer machines, or machines with a reasonable amount of RAM, but can be clunky on machines with less memory, and that swapping discs can be a pain. He uses FlashFloppy Goteks on older machines; those prefer HFE files for copy-protected software, and converting JFD to HFE is not trivial.

A JFD does not store a raw bitstream. As well as holding patches for different hardware and fixes to stop CMOS being trashed, it records the errors the floppy disc controller returned while the disc was imaged, and ADFFS injects those errors back at the right time. The errors come from recording tricks on the original floppy. To produce an HFE, the converter has to generate those tricks — essentially replicate the original protection.

Feed the program a JFD, or a ZIP from JASPP, and it writes an HFE that DanielJ says will work on a FlashFloppy Gotek (he has tested with FlashFloppy 3.44) or can be written back to a real disc with a Greaseweazle. He has tried it with Fire and Ice and a few others, describing Fire and Ice as particularly obnoxious in its protection. Outputs have been tested on an A5000 and in Arculator, which emulates the 177x FDC.

The [README](https://github.com/drdpj/jfd2hfe) describes a pure Python 3.8+ tool with no extra dependencies, runnable with uv, pip, or a local copy of `jfd2hfe.py`. It can convert a whole collection of JASPP ZIP archives at once. The current GitHub release is [v1.1.0](https://github.com/drdpj/jfd2hfe/releases/tag/v1.1.0), published on 9 December 2026. The project is free software under GPL-3.0-or-later.

DanielJ warns that many of these games were written for RISC OS 2.0 rather than 3.x, so they can do strange things to a system: they might not boot, may need extra steps to load (the README has pointers), and might fill CMOS with garbage. The project is not affiliated with JASPP, and is intended for personal use on files downloaded from JASPP.

Source is on [GitHub](https://github.com/drdpj/jfd2hfe).
