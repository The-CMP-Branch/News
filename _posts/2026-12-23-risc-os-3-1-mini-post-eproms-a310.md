---
layout: post
title: "Stripped-Down RISC OS 3.1 POST EPROMs Built for Archimedes A310 Diagnostics"
date: 2026-12-23 08:00:00 +0000
summary: "StarDot member steve3000 has built a stripped-down, under-256 KB RISC OS 3.1 'mini' ROM image that fits on four 64 KB 28-pin EPROMs, letting Archimedes A310 owners run the RISC OS 3 power-on self test without a ROM carrier board."
tags: [hardware, preservation, archimedes, risc-os-3, release]
source_url: "https://stardot.org.uk/forums/viewtopic.php?t=34170"
source_name: "StarDot Forums"
---

StarDot member steve3000 has built a stripped-down RISC OS 3.1 "mini" ROM image that fits on four 64 KB 28-pin EPROMs, so Archimedes A310 owners can run the RISC OS 3 power-on self test (POST) without a ROM carrier board. He posted the work on 18 December 2026 at 00:45 UTC in the StarDot thread [RISC OS 3.1 Power-on self test only EPROMs (4 x 64KB)](https://stardot.org.uk/forums/viewtopic.php?t=34170).

He was troubleshooting a non-booting 1 MB A310 running RISC OS 2 and missed the POST introduced with RISC OS 3. An A310 is not wired for the four 512 KB ROMs supplied with RISC OS 3, so fitting the full OS normally needs a ROM carrier board. Wanting to keep the machine as a RISC OS 2 system, without changing links or fitting a carrier, he went back to earlier RISC OS 3 reassembly work, linked from the thread as [viewtopic.php?t=20644](https://stardot.org.uk/forums/viewtopic.php?t=20644).

The aim was a RISC OS 3.1 build under 256 KB in total, small enough for four 64 KB 28-pin EPROMs that drop into the A310 sockets in place of RISC OS 2 or Arthur ROMs with no link changes.

The kernel and UtilityModule alone take about 150 KB, so the custom module list is minimal: Podule, Debugger and Sound modules. There is no filing system and no BBC BASIC. The ROM is command-line only, cannot run software, and is intended strictly for running the POST.

Using the build, steve3000 diagnosed and repaired the A310; it had a faulty VIDC.

The four 64 KB ROM images are attached to the StarDot post as `RO3-POST-EPROMs.zip` (118.98 KiB).

In a reply on 18 December 2026, IanJeffray said he had previously put the first 64 KB of each ROM into EPROMs and ignored the POST ROM checksum failure to reach a command line, calling steve3000's rebuilt set cleaner.

steve3000's StarDot signature states that, unless clearly stated, no AI was used in the development of his programmes.
