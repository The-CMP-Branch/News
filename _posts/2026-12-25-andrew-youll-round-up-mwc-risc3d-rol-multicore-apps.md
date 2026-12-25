---
layout: post
title: "Andrew Youll round-up: MWC 1.18–1.20 beta, !Cores 0.6.3, RISC OS on Linux past 4 GB, RISC3D 0.48–0.49 and multicore app updates"
date: 2026-12-25 08:05:00 +0000
summary: "A combined round-up of Andrew Youll's 18 RISC OS updates from 22–25 December 2026: MultiWorkerCores (MWC) 1.18–1.20 beta with !Cores 0.6.3 and UnixLib 5.0.3.17, RISC OS on Linux breaking the 4095 MB RAM cap, RISC3D 0.48–0.49 with EtnaRender 0.37–0.39, Reel/FFmpeg, TubeSearch and nine more MWC-enabled apps."
tags: [andrew-youll, round-up, software, development, multicore, risc3d, risc-os-on-linux]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20739"
source_name: "RISC OS Open Announcements"
image: /assets/images/2026-12-25-cores-8-cores.png
image_alt: "!Cores 0.6.3 displaying eight cores in an emulator"
---

This is a combined round-up of Andrew Youll's 18 RISC OS updates from 22–25 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 19–21 December]({{ '/2026/12/22/andrew-youll-round-up-openjdk-25-octave-openttd-rol-risc3d-lumen/' | relative_url }}). Andrew Youll's ARM-to-ARM optimisation contributions to RPCEmu 2.0.0.98 are covered separately in [yesterday's RPCEmu post]({{ '/2026/12/24/riscosbits-rpcemu-2-0-0-98-for-risc-os/' | relative_url }}).

## MultiWorkerCores (MWC), !Cores and UnixLib

**MWC 1.18 beta**, posted on 22 December in [MultiWorkerCores](https://www.riscosopen.org/forum/forums/1/topics/20739), is an MIT-licensed multicore worker module for the Raspberry Pi 4, 400 and CM4, the ARMX6 (i.MX6), and RISC OS on Linux. The package includes the `!Cores` monitor, the MWCJobs library, and UnixLib 5.0.3.16 support. Youll warns that only one multicore module should be run at a time, and that 1.18 should not be used on the Pi 2, Pi 3 or Zero 2.

**MWC 1.19 beta**, with **!Cores 0.6.3** and **UnixLib 5.0.3.17**, followed on 23 December in a [forum update](https://www.riscosopen.org/forum/forums/1/topics/20739/posts/169057). The desktop no longer freezes while a worker-core thread reads a large file. Idle large reads (64 KB at a time) rose from 12.5 to 18.1 MB/s on a Pi 4 and from 18.6 to 34.9 MB/s on an ARMX6. A worker thread is now prevented from closing another program by mistake, and the module refuses to load on a Pi 2, Pi 3 or Zero 2.

`!Cores 0.6.3` shows up to 16 cores (previously 5), using compact 4-per-row scrolling cards above 4 cores, and fixes threads showing hundreds of per cent after moving cores on RISC OS on Linux.

[![!Cores 0.6.3 displaying eight cores in an emulator]({{ '/assets/images/2026-12-25-cores-8-cores.png' | relative_url }}){: width="621" height="461" loading="lazy"}]({{ '/assets/images/2026-12-25-cores-8-cores.png' | relative_url }})

*!Cores 0.6.3 displaying eight cores in an emulator. Image: Andrew Youll / [adyoull/riscos-mwc](https://github.com/adyoull/riscos-mwc) on GitHub.*

[UnixLib 5.0.3.17](https://github.com/adyoull/riscos-unixlib/releases) fixes several faults affecting MWC programs, with credit to David Sharp for finding and fixing one.

**MWC 1.20 beta**, posted on 24 December in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20739/posts/169074), cleans caches across all cores at once. With EtnaRender 0.39 on ARMX6, showing a full 1920×1080 frame takes 4.3 ms versus 11.7 ms with MWC 1.18. The release also closes a potential concurrent shared-cache clean fault on i.MX6 (never seen in practice) and adds a new operation for handing a short job to another core. On ARMX6, Youll advises shutting down and power-cycling rather than restarting from the desktop while MWC is loaded.

## RISC3D, EtnaRender and V3DRender

**[RISC3D 0.48](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.48)** (22 December) includes EtnaRender 0.37, V3DRender 0.66 and RISC3D 0.20. EtnaRender 0.37 makes ARMX6 3D roughly 40–60% faster in Mesa's 640×480 benchmark, with a spinning cube going from 66 to 105 fps, and fixes GPU video window alignment. V3DRender 0.66 takes a Pi 4 64×64 operation from 159 µs to 46 µs and includes MWC and NV12 fixes. RISC3D 0.20 adds safe reload, cleanup and a removal lock, with client library 0.18.

**[RISC3D 0.49](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.49)** (25 December), announced in the [EtnaRender topic](https://www.riscosopen.org/forum/forums/1/topics/20719/posts/169075), is a small i.MX6 release for the ARMX6 and Wandboard, with EtnaRender 0.39 (unchanged on Raspberry Pi). It fixes wrong pixels on large images drawn by a worker-core thread under MWC. With MWC 1.18 or 1.19 the fix adds about 7 ms to a full 1920×1080 frame from a program's own memory; with MWC 1.20 a full frame takes 4.3 ms. Client library 0.19 adds `R3D_CAPS_YUV_VSYNC`, which indicates VSync video display support. It is packaged as `RISC3D-0.20-4.zip`. The same ARMX6 power-cycle caveat applies with MWC loaded.

## RISC OS on Linux

**RISC3D 0.48 / rol-3d 0.22**, posted on 22 December in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657), arrived in Configure → Updates as `riscos-harddisc 1.0.0087-1` and `riscos-risc3d 0.25-1`. Alongside the reload, cleanup and removal-lock fixes, it addresses deleted-framebuffer draw loss and read/draw framebuffer faults.

**RISC OS 5.31-49** and **riscos-support 1.0.0106-1**, posted on 23 December in a [forum update](https://www.riscosopen.org/forum/forums/1/topics/20657/posts/169045), remove the 4095 MB RAM cap so RISC OS gets all the memory Linux has free for it (Task Manager shows it). Individual programs still have RISC OS's 4 GB address space, as on ROOL's 8 GB Pi ROM. The update also fixes Task Manager Free memory creeping down when pools such as UnixLib heaps are removed, implements `OS_Memory 8` to query RAM size, raises the single memory pool limit from 2 GB to nearly 4 GB, and includes Rad Restoration's start-up changes toward x86-64 PCs.

It has been tested under QEMU at 6 GB and with 31 GB counted, but not yet on an 8 GB Pi or larger hardware. `/riscos/ramsize` lets users cap reported MB for older programs.

## Video, Media & Web

**Reel 0.1.33 / FFmpeg 5.1.10-riscos26**, posted on 22 December in the [Reel topic](https://www.riscosopen.org/forum/forums/1/topics/20565), adds ARMX6 hardware video decode and MWC multicore support. On a Pi 4, 1080p AV1 decode rose from 23 to 56 fps and x264 encode from 10 to 27 fps.

**TubeSearch 0.2.0-rc18**, posted on 22 December in the [TubeSearch topic](https://www.riscosopen.org/forum/forums/1/topics/20594), adds a selectable video format (H.264, VP9, AV1) and player, with H.264 hardware decode on Pi and ARMX6 when Reel 0.1.33 is present.

**ReelEdit 0.3 Beta 4**, posted on 22 December in the [MWC topic](https://www.riscosopen.org/forum/forums/1/topics/20739), uses MWC worker cores for effects and exporting. A one-minute video export on a Pi 4 fell from 58 s to 38 s.

## Productivity, Graphics & Development Tools

**[Lumen 0.0.50](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.50)** (22 December) builds with UnixLib 5.0.3.16 and, with MWC, shares photo adjustments, thumbnails and exports across worker cores, prioritising the currently viewed photo.

**Folio 0.0.1-test82**, posted on 22 December in the [MWC topic](https://www.riscosopen.org/forum/forums/1/topics/20739), also uses UnixLib 5.0.3.16. With MWC it draws pages, runs OCR and uses Read aloud voice on another core.

**GNU Octave 11.3.0-riscos12**, posted on 22 December in the [Octave topic](https://www.riscosopen.org/forum/forums/1/topics/20714), uses UnixLib 5.0.3.16, adds MWC multicore matrix maths (an ARMX6 800×800 multiply fell from 1.28 s to 0.66 s) and fixes sound slowing at the prompt.

**[SolveSpace 3.3-riscos1-test9](https://github.com/adyoull/riscos-solvespace/releases/tag/v3.3-riscos1-test9)** (22 December) uses MWC worker cores for larger solid-modelling jobs. A Pi 4 FreeCAD grip with fillets fell from 47 s to 39 s.

**OpenJDK 25 [`25.0.5-riscos1.3`](https://github.com/adyoull/riscos-openjdk/releases/tag/v25.0.5-riscos1.3)** (22 December) uses UnixLib 5.0.3.16 and adds MWC 1.18 support via `*Set OpenJDK$MWC 1`. Four busy threads are about 2.6× faster on a Pi 4 (2.56× in the benchmark), and `javaw` works from a TaskWindow again.

## Games & Simulation

**[VCMI 1.7.5-riscos3](https://github.com/adyoull/riscos-vcmi/releases/tag/v1.7.5-riscos3)** (22 December) runs computer players on worker cores when MWC is loaded.

**YSFlight riscos3**, posted on 22 December in the [MWC topic](https://www.riscosopen.org/forum/forums/1/topics/20739), calculates terrain, collisions and smoke on MWC worker cores.

**OpenTTD 16.0**, posted on 22 December in the [MWC topic](https://www.riscosopen.org/forum/forums/1/topics/20739), runs the game loop beside drawing on a Pi 4 with MWC; cargo distribution and saving also use worker cores.
