---
layout: post
title: "Andrew Youll round-up: GNU Octave arrives, plus RISC OS on Linux, RISC3D, Lumen and SolveSpace"
date: 2026-12-13 08:00:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 11–12 December 2026: GNU Octave 11.3.0 for RISC OS, RISC OS on Linux 1.0.0098 images and Omni/LanManFS, RISC3D 0.39, Lumen 0.0.46, and SolveSpace 3.3 test build 8."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1"
source_name: "RISC OS Open Announcements"
image: /assets/images/octave-riscos-controls.png
image_alt: "A GNU Octave figure window on RISC OS titled Controls, with sliders, menus and a sine-wave plot"
---

This is a combined round-up of Andrew Youll's updates from 11–12 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 7 December]({{ '/2026/12/10/andrew-youll-round-up-rol-solvespace-fcstd/' | relative_url }}).

## GNU Octave 11.3.0

Posted on 11 December in [GNU Octave 11.3.0 for RISC OS: first release](https://www.riscosopen.org/forum/forums/1/topics/20714), with GitHub at [adyoull/riscos-octave](https://github.com/adyoull/riscos-octave). GNU Octave is a high-level language for numerical computing, mostly compatible with MATLAB. This is a new RISC OS 5 port: a desktop application with its own windows, not a text-only build. Figures are drawn by the graphics hardware through EGL and RISC3D. Youll says the port, build scripts and documentation were written with Anthropic's Claude as a coding assistant. The first release (riscos1) is marked as a pre-release.

[riscos1](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos1) includes the Octave language and its library: linear algebra with OpenBLAS, FFTs with FFTW, sparse matrices with SuiteSparse, stiff ODE and DAE solvers with SUNDIALS, plus optimisation (GLPK), Qhull and ARPACK. Figures open in their own windows (2D and 3D plots, images and surfaces), and can be saved as PNG or JPEG. There is a console, Files, Workspace, Command History and Help, and a Study window that builds a data analysis from menus.

Two further releases followed on 12 December.

[riscos2](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos2) adds script dialog boxes (`questdlg`, `inputdlg`, `listdlg`, `msgbox`, `errordlg`, `waitbar`, and `uigetfile`, `uiputfile` and `uigetdir`, which take files by dragging), `uicontrol` figure controls with callbacks (`uipanel`, `uibuttongroup`, menus, tables and toolbar buttons too), a Debug window with breakpoints and stepping, and a variable editor. Dashed and dotted lines that came out solid on the Raspberry Pi are now drawn by Octave itself.

[riscos3](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos3) is the one to use. Unpacking riscos1 or riscos2 with SparkFS turned Octave's class folders (such as `@inline`) into names Octave does not recognise, so start-up failed with `'fobj' undefined` errors. In riscos3 those folders are named the way Octave on RISC OS expects. `print` and `saveas` now write PDF, EPS, PostScript, SVG and TikZ as well as PNG and JPEG.

[![A GNU Octave figure window on RISC OS titled Controls, with sliders, menus and a sine-wave plot]({{ '/assets/images/octave-riscos-controls.png' | relative_url }}){: width="662" height="470" loading="lazy"}]({{ '/assets/images/octave-riscos-controls.png' | relative_url }})

*A GNU Octave figure on RISC OS with uicontrol sliders, menus and a sine plot. Screenshot: Andrew Youll / riscos-octave on GitHub.*

The download is `Octave-11.3.0-riscos3.zip` (about 29 MB, with a user guide). It needs RISC OS 5 on an ARMv7 machine with VFPv3, `!MesaLibs` 20.3.5-27 or later in `!Boot.Resources`, `!SharedLibs` and SOManager, SharedUnixLibrary 1.16 or later, SparkFS, NetSurf, and at least 128 MB of free memory. MWC, a multi-core maths module Youll is working on, is still in testing and not ready for release; without it, everything runs on one core. Octave is free software under the GNU GPL, version 3 or later.

## RISC OS on Linux

Posted on 11 December in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657), with a GitHub release for [1.0.0098](https://github.com/adyoull/RISCOSonLinux/releases/tag/1.0.0098). New images cover the generic set (Raspberry Pi 3, Zero 2 W, 4, 400, 5 and Compute Modules; UEFI machines; Pinebook and Pinebook Pro), the Windows Dev Kit 2023, UTM for Apple Silicon Macs, and a new RockPro64 image with the board's U-Boot already on it. That RockPro64 image had not yet been confirmed on a real board. Existing installs reach the same versions through Configure > Updates, then a restart.

- **Pi 400 and Compute Module 4 Wi-Fi.** Their Wi-Fi chip had no firmware in the kernel, so Linux found no interface. Kernel 6.6.78-19 adds it. It is not in the new images yet: run Updates, then restart.
- **Sound sample rates.** Every rate the sound card plays, from 8 kHz to 384 kHz, is offered to RISC OS alongside the usual eight. A rate the card plays goes to it as it is, without resampling. Programs pick it with `Sound_SampleRate` as on RISC OS itself.
- **RISC OS 5.31-36.** Groundwork for running programs' threads on the other cores. Nothing changes for RISC OS programs.

Later the same day, riscos-support 1.0.0100-1 with RISC OS 5.31-37 lets Omni and LanManFS find Windows and Samba servers. Under RISC OS on Linux, LanManFS had said "server can't be found" with details that work on native RISC OS: `Inet$EtherType` was not set, and port 137 was kept by Linux. `Inet$EtherType` is now always `rol0`, and RISC OS programs can use any network port. Configure > Updates fetches both, then restart. Youll tested it against a stand-in server, not yet a real Windows machine. The same update also brings the Pi 400 and CM4 Wi-Fi kernel.

## RISC3D 0.39 and V3DRender 0.60

Posted on 11 December in [RISC3D: 3D acceleration for RISC OS on Linux and RISC OS on the Pi 4](https://www.riscosopen.org/forum/forums/1/topics/20678), with a GitHub release for [RISC3D 0.39](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.39). It is the first release since 0.34. Download `RISC3D-0.15-3.zip`; it is also coming to PackMan as RISC3D 0.15.0.3-1.

- **Driver settings in Configure.** A Driver settings group on Configure's RISC3D page shows the settings the GPU driver offers, each with its default. Type a value and click Set: it is used at once and kept for the next start. Leave a field empty for the default.
- **V3DRender 0.60** (Raspberry Pi 4, 400 and CM4). Games' memory is kept ready, up to the most they have used. That ends the pauses when a game brings a big area into view: Doom 3 used to stop for about a second each time, and its launcher's `*V3DRender pool 256` line is no longer needed. It takes less address space: 64 MB at first use, not 256 MB.

Install through PackMan, or copy `!RISC3D` into `!Boot.Resources` and `!RISC3DSetup` into `!Boot.Resources.Configure`, then restart.

## Lumen 0.0.46

Posted on 11 December in the [Lumen topic](https://www.riscosopen.org/forum/forums/1/topics/20646), with a GitHub release for [Lumen 0.0.46](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.46), together with LumenRaw 1.7 and LumenHEIF 1.4. LumenWebP 1.0 and LumenLens 1.0 are unchanged. Youll notes that the code, build scripts and documentation were written with Anthropic's Claude as a coding assistant.

- **16-bit work.** 16-bit PNG and TIFF, FITS and raw (with LumenRaw 1.7) are handled at 16 bits a colour, so hard stretches and lifted shadows do not band. Exports can be 16-bit PNG or TIFF.
- **ICC colour management.** Choices > Colour takes the monitor's ICC profile. A printer profile is used for soft-proofing (Y in the Viewer), with a gamut warning. Exports can be ProPhoto RGB.
- **Slideshow.** Press D.
- **Find duplicates.** Show > Find duplicates.

Update in PackMan, or unzip `Lumen-0.0.46.zip` and copy `!Lumen` over the old copy, adding the new plug-ins through Plug-ins > Add plug-in. The library is kept; it is updated the first time 0.0.46 opens it. With the MWC multicore module on a Pi, Lumen uses all four cores. MWC is still being tested and is not out yet; Lumen does not need it.

## SolveSpace 3.3 test build 8

Posted on 12 December in [SolveSpace and CuraSlice: 3D CAD and a 3D-printing slicer for RISC OS (test builds)](https://www.riscosopen.org/forum/forums/1/topics/20694), with a GitHub release for [SolveSpace 3.3 test build 8](https://github.com/adyoull/riscos-solvespace/releases/tag/v3.3-riscos1-test8). CuraSlice is unchanged (test build 6). The work is mostly from what Raik found with his Pinebook Pro.

- **Big meshes in software.** Without a GPU driver, a large STL was very slow to link and to turn. On a Pi 4 in software, an 82,000-triangle mesh now links in under 9 seconds (it took 51).
- **Quick drawing while moving.** If drawing is slow, a big mesh is drawn roughly while you turn or drag, and properly when you stop. There is a tick box for it in the configuration.
- **Text (ASCII) STL import.** Binary files that start with the word "solid" are read correctly too. Inside-out STLs (drawn all in red) are turned the right way out.
- **Compatibility mode.** Also in the configuration. SolveSpace on Windows, Linux and macOS cannot read the STEP files, FreeCAD shapes and text STLs this version links to. With it ticked, saving `part/slvs` also writes `part-compat/slvs` and a directory `part-compat-parts` with those parts as STL files, so the other SolveSpace can open it.

The download is `SolveSpace-3.3-riscos1-test8.zip`, with its user guide. It still needs `!SharedLibs` and `!MesaLibs` (20.3.5-24 or later) in `!Boot.Resources`. These remain test builds: the speed-ups were tried on a Pi 4 in software with development builds, and text STL files have not yet been tried on a Pi.
