---
layout: post
title: "Andrew Youll round-up: SolveSpace and CuraSlice test build 6, RISC OS on Linux 1.0.0095, and riscos-mesa GPU work"
date: 2026-12-07 08:00:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 5 December 2026: SolveSpace 3.3 and CuraSlice 5.14.0 test build 6 add STEP import, RISC OS on Linux 1.0.0095-1 fixes Mesa GPU library loading, and The Icon Bar notes the week's riscos-mesa GPU work."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1"
source_name: "RISC OS Open Announcements"
image: /assets/images/solvespace-step-part.png
image_alt: "A stepper motor from FreeCAD linked into a SolveSpace sketch on RISC OS"
---

This is a combined round-up of Andrew Youll's updates from 5 December 2026, grouped by project. The SolveSpace, CuraSlice and RISC OS on Linux announcements were posted in the RISC OS Open Announcements forum. The week's riscos-mesa GPU work is summarised from Charles Ferguson's round-up on The Icon Bar. It follows this site's [round-up of 1–2 December]({{ '/2026/12/04/andrew-youll-round-up-lumen-riscos-on-linux/' | relative_url }}).

## SolveSpace and CuraSlice

Posted on 5 December in [SolveSpace and CuraSlice: 3D CAD and a 3D-printing slicer for RISC OS (test builds)](https://www.riscosopen.org/forum/forums/1/topics/20694), with GitHub releases for [SolveSpace 3.3 test build 6](https://github.com/adyoull/riscos-solvespace/releases/tag/v3.3-riscos1-test6) and [CuraSlice 5.14.0 test build 6](https://github.com/adyoull/riscos-curaengine/releases/tag/v5.14.0-riscos1-test6).

Parts made in FreeCAD, or any CAD program that writes STEP files, can now be linked into SolveSpace on RISC OS, and sliced by CuraSlice.

- **STEP files in a sketch.** Drag a file named `part/step` or `part/stp` onto the drawing window. The part comes in as a solid, with points at its corners and its edges, circles and flat faces to dimension and sketch against. Faces are kept as exact surfaces where SolveSpace can use them, and the part keeps its colours. You can add to a linked part and cut into it; where SolveSpace cannot do that exactly on another program's curved surfaces, it does it with triangle meshes by itself.
- **User guide.** There is a new chapter, "Parts from FreeCAD and other CAD programs".
- **Speed.** On a Pi 4, a 380 KB stepper motor links in 6 seconds, and a second time in a second or two.
- **FreeCAD export.** If you export from FreeCAD with nothing selected, the STEP file holds a solid for every step of the part's history, one on top of another, and the first, often a plain block, hides the finished part. Select just the finished feature in FreeCAD's tree, then File > Export. SolveSpace and CuraSlice both say so when they are given a file like that.

[![A stepper motor from FreeCAD linked into a SolveSpace sketch on RISC OS]({{ '/assets/images/solvespace-step-part.png' | relative_url }}){: width="1280" height="696" loading="lazy"}]({{ '/assets/images/solvespace-step-part.png' | relative_url }})

*A stepper motor exported from FreeCAD, linked into a new sketch on a Pi 4, in the colours its file gives it. Screenshot: Andrew Youll, SolveSpace for RISC OS documentation.*

A STEP file can be dropped on CuraSlice like an STL file. It uses the converter inside SolveSpace test build 6, so the Filer must have seen `!SolveSpace`.

The downloads are SolveSpace-3.3-riscos1-test6.zip (12.7 MB) and CuraSlice-5.14.0-riscos1-test6.zip (4.1 MB). SolveSpace still needs `!SharedLibs` and `!MesaLibs` (20.3.5-24 or later) in `!Boot.Resources`, as test build 5 did. The STEP reader (StepConv, built on OpenCASCADE, the geometry library FreeCAD itself uses) is 20 MB, which is why the SolveSpace download has grown. Youll thanked Raik for the example files, which found several faults now fixed. These remain test builds: sketching on a linked part's faces by hand, saving and reopening such a sketch, and what happens with a file that cannot be read have not yet been tried on a real machine.

## RISC OS on Linux

Posted on 5 December in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657). Package riscos-support 1.0.0095-1 fixes programs that use MesaLibs 20.3.5-27's GPU library failing at start on RISC OS on Linux with "Text relocation of data symbol '' found: MesaLibs:libMesaGPU/so/1". dhewm3, ioquake3, TORCS, ClassiCube, Warzone 2100 and YSFlight were affected. MesaLibs 20.3.5-26 was fine, and native RISC OS was not affected by either. Youll thanks Chris Gransden for the report.

There is nothing wrong with MesaLibs 20.3.5-27 itself; the fix is in RISC OS on Linux. When a shared library loads, RISC OS on Linux looks through its code for privileged instructions to rewrite, and it also looked through the tables at the front of the file that the loader reads. A few entries in 20.3.5-27's tables happen to look like such an instruction, one was rewritten, and the loader then stopped. Those tables are now left alone (NativeSupport 0.51); the code is handled as before.

Install it with Configure > Updates > Install updates, then restart. If you had gone back to MesaLibs 20.3.5-26, you can use 20.3.5-27 again afterwards. Youll tested it under QEMU: the error happened on the previous version and the library loads on this one. It has not yet been run on a Pi, so reports are welcome.

## riscos-mesa (The Icon Bar)

Charles Ferguson's [open-source round-up of 5 December](https://www.iconbar.com/articles/RISC_OS_open_source_developments_weekly_update_5th_December_2026/index2442.html) on The Icon Bar summarised Youll's GPU work in riscos-mesa over the week. That includes overlapping GPU rendering with presentation and caching compiled shaders on disc — work this site noted with [MesaLibs 20.3.5-26]({{ '/2026/12/01/andrew-youll-round-up-solvespace-curaslice-risc3d-lumen/' | relative_url }}). Ferguson reports windowed 0 A.D. up from 24 to 42 frames a second. The same stretch of releases brought RISC3D's statistics panel into applications, improved GPU memory handling, and let other threads run during graphics waits. Youll also refreshed riscos-packages.
