---
layout: post
title: "Andrew Youll round-up: SolveSpace 3.3 and CuraSlice 5.14.0, RISC3D 0.34, MesaLibs 20.3.5-26 and Lumen 0.0.44"
date: 2026-12-01 07:55:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS releases from 28–29 November 2026, covering SolveSpace 3.3 and CuraSlice 5.14.0 test builds, RISC3D 0.34, MesaLibs 20.3.5-26, and Lumen 0.0.44."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1"
source_name: "RISC OS Open Announcements"
image: /assets/images/solvespace-part.png
image_alt: "A part modelled in SolveSpace for RISC OS"
---

This is a combined round-up of Andrew Youll's updates from 28–29 November 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 25–27 November]({{ '/2026/11/28/andrew-youll-round-up-openttd-rol-risc3d-folio/' | relative_url }}).

## SolveSpace and CuraSlice

Posted on 28 November in [SolveSpace and CuraSlice: 3D CAD and a 3D-printing slicer for RISC OS (test builds)](https://www.riscosopen.org/forum/forums/1/topics/20694), with GitHub releases for [SolveSpace](https://github.com/adyoull/riscos-solvespace/releases) and [CuraSlice](https://github.com/adyoull/riscos-curaengine/releases).

[SolveSpace 3.3](https://github.com/adyoull/riscos-solvespace/releases/tag/v3.3-riscos1-test4) and [CuraSlice 5.14.0](https://github.com/adyoull/riscos-curaengine/releases/tag/v5.14.0-riscos1-test4) are new programs, released as test builds. SolveSpace is a parametric 3D CAD program with a native Wimp interface. CuraSlice is a desktop front end for UltiMaker's CuraEngine slicer. You can draw a part, choose File > Slice…, pick a printer and save G-code.

They need RISC OS 5 on an ARMv7 or later machine (Raspberry Pi 2 onwards). SolveSpace draws with OpenGL ES through riscos-mesa, on the GPU with RISC3D and V3DRender on a Pi 4. Youll cautioned that nothing sliced with CuraSlice had been printed yet at release, so the G-code should be treated with care.

Youll notes that the code, build scripts and documentation were written with Anthropic's Claude as a coding assistant.

[![A part modelled in SolveSpace for RISC OS]({{ '/assets/images/solvespace-part.png' | relative_url }}){: width="1880" height="1049" loading="lazy"}]({{ '/assets/images/solvespace-part.png' | relative_url }})

*A part modelled in SolveSpace. Screenshot: Andrew Youll, SolveSpace for RISC OS documentation.*

Later on 28 November, [SolveSpace test build 5](https://github.com/adyoull/riscos-solvespace/releases/tag/v3.3-riscos1-test5) followed (CuraSlice is unchanged). It is now a mixed program: it loads OpenGL from `!MesaLibs` (20.3.5-24 or later) through `!SharedLibs`. The download is 5.4 MB instead of 11.7 MB, and on a Pi 4 the task takes about 53 MB instead of about 90 MB. Resting the pointer on a toolbar button now shows a tool tip with its key. Typing in a dimension or save box replaces the old value; a save name typed without an extension gets one. The icon bar icon is redrawn. With riscos-mesa 20.3.5-25 on the GPU, a single change could leave the picture one frame behind; that is fixed.

On 29 November Raik reported creating drawings in SolveSpace and G-code in Cura on a Pinebook Pro, and printing small parts on his Creality CR-10. Youll said he is looking at adding STEP import support.

## RISC3D / V3DRender

Posted on 28 November in [RISC3D: 3D acceleration for RISC OS on Linux and RISC OS on the Pi 4](https://www.riscosopen.org/forum/forums/1/topics/20678).

[RISC3D 0.34](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.34) (with V3DRender 0.47) collects everything since 0.25. `!RISC3DStats` is a live GPU monitor: how busy each engine is, with a graph of the last 75 seconds; GPU memory, clock and temperature; the ARM's clock; each program using the GPU; and performance counters in four sets (Shaders, Textures, Pixels and Geometry). A small stats panel can be drawn into a game's own frames, so it shows full screen and never takes a click: frames a second and frame time, GPU load and the game's share, GPU memory, clock and temperature, and a graph of frame times. Turn it on in Configure's RISC3D page, or press Ctrl+Shift+H in any game. Games get the panel with `!MesaLibs` 20.3.5-26.

V3DRender 0.47's buffer area grows as programs need it, up to 1 GB by default (it was a fixed 256 MB). Doom 3's full game now runs. A finished 3D frame is copied into its window by the GPU; in riscos-mesa's tests a window ran at about 565 frames a second, against 66 when the CPU copied it. Memory and the interrupt are claimed the first time a program uses the GPU.

## MesaLibs

[MesaLibs 20.3.5-26](https://github.com/adyoull/riscos-mesa/releases/tag/v20.3.5-26) was posted on 29 November in the same RISC3D topic. The GPU now draws the next frame while presenting the current one (frame overlap), which raises frame rates; compiled shaders are kept on disc; and it is needed for RISC3D's stats panel. David Sharp shipped Quake III 0.2.2 and Doom 3 0.2.5 on 29 November that use the shared MesaLibs instead of a static Mesa, so MesaLibs improvements now reach those games automatically ([this site's earlier report]({{ '/2026/11/27/quake-3-doom-3-risc-os-risc3d/' | relative_url }}); [forum topic](https://www.riscosopen.org/forum/forums/1/topics/20687)).

## Lumen

Posted on 28 November in [Lumen: a photo library and non-destructive editor for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20646), after this site's note of [0.0.42]({{ '/2026/11/25/andrew-youll-round-up-risc3d-folio-lumen-groove/' | relative_url }}).

[0.0.44](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.44) adds a Sort by menu on the Browser: Date taken, Name, File date, Date imported or Rating (best first), with a Reverse order option. Photos in a stack stay together, and Lumen remembers the choice. Photos without a date taken are now sorted by their file date, among those that have one, rather than all coming last by name. The plug-ins are unchanged.

Andrew is the guest speaker at WROCC's Zoom meeting on Wednesday 2 December 2026 at 7:45pm, "Andrew Youll – Building Blocks", on his use of AI, his ports, original software and RISC OS on Linux ([forum topic](https://www.riscosopen.org/forum/forums/1/topics/20695); this site's [December meetings note]({{ '/2026/11/22/risc-os-user-group-meetings-december-2026/' | relative_url }})). WROCC asked non-members to request a Zoom invite by emailing the club by the end of Tuesday 1 December.
