---
layout: post
title: "Andrew Youll round-up: Octave riscos5–8, RISC3D 0.43 with EtnaRender, Lumen, RISC OS on Linux and Folio"
date: 2026-12-16 08:05:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 13–15 December 2026: GNU Octave 11.3.0 riscos5–8, RISC3D 0.43 with the new EtnaRender i.MX6 driver, Lumen 0.0.47 and 0.0.48, RISC OS on Linux networking and sound updates, and Folio 0.0.1-test80."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1"
source_name: "RISC OS Open Announcements"
image: /assets/images/risc3d-armx6-classicube-gc2000.jpg
image_alt: "ClassiCube on R-Comp's ARMX6 drawn by the Vivante GC2000, with Configure's RISC3D page and RISC3D Stats"
---

This is a combined round-up of Andrew Youll's updates from 13–15 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 13 December]({{ '/2026/12/13/andrew-youll-round-up-octave-rol-risc3d-lumen-solvespace/' | relative_url }}).

## GNU Octave 11.3.0

Posted in [GNU Octave 11.3.0 for RISC OS: first release](https://www.riscosopen.org/forum/forums/1/topics/20714), with GitHub at [adyoull/riscos-octave](https://github.com/adyoull/riscos-octave). Four further 11.3.0 releases followed the first public builds covered last time. There was no public riscos4: its changes are in riscos5.

[riscos5](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos5) (13 December) saves figures as Draw files and sprites as well as PNG, JPEG, PDF, SVG and EPS. Save as… on a figure is now a RISC OS save box: pick a format and drag the icon to a Filer window, or straight into Draw or Paint. A Draw file keeps the lines, surfaces and text as Draw objects. From scripts, `print -ddraw name` and `print -dsprite name` do the same.

Side by side, on the icon bar menu, puts your script down the left of the screen, the figures top right, and the console and Workspace below. `edit` opens scripts in StrongED, and Octave comes with a StrongED mode for them (keywords, functions, constants, strings and comments in their own colours, indenting, and F2 for a list of functions in the file). It copies itself into StrongED's user modes the first time Octave starts.

The zip now holds a folder called `Octave`, with `!Octave` and `Forge` together. Eight Octave Forge packages are included, compiled code as well: control (with SLICOT), signal, statistics, optim, image, io, struct, and datatypes (MATLAB-style `table` and `datetime`). Nothing extra needs installing: `pkg list` shows what is in `Forge`, and `pkg load signal` works as on other systems. RISC OS has no `dlopen` for Octave, so Octave loads each package's compiled functions itself from the `ForgeCode` file in its folder.

[riscos6](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos6) (later on 13 December) takes the first reports on riscos5 from Jean-Michel Brück. Stacked figures no longer go black on a Pi with GPU present: a figure under another one stayed black and did not refresh when uncovered. New figures cascade, each a little below and right of the last, so every title bar shows. Editor on the console's menu offers Automatic, StrongED, Zap and Edit. Open a folder in Octave's Files window and choose Start Octave here, and Octave starts there from then on.

[riscos7](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos7) (15 December) adds `*Octave name/m`, which runs a script in the Octave that is already running, as a drag onto its icon bar icon does, so it uses and keeps your variables. If Octave is not running it starts it first. (From the F12 prompt use `*WimpTask Octave name/m`.) In StrongED, F10 or a new run button saves the script and runs it in Octave; StrongED asks once whether to allow it. Send block to caret now runs each line. Figures on the Pi with GPU present are no longer one step behind after a button or Reset view; Youll notes that !MesaLibs 29 fixes this too. Reset view goes back to the plot as it was before you turned, zoomed or moved it. It still needs !MesaLibs 20.3.5-27 or later.

[riscos8](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos8) (15 December, evening) takes Brück's reports on riscos7. Closing the console no longer quits Octave: it only hides it. Click Octave's icon bar icon to bring it back; Quit is on the icon bar menu. F10 / Run in Octave in StrongED now calls `OctRun` directly, so an older copy of Octave cannot take over the `*Octave` command. Moving a figure on the Pi no longer shows the window that was underneath. The windows are titled Octave console and Octave Study.

To upgrade, unzip with SparkFS and replace the old Octave folder (keep your own scripts). Norman Lawrence reported that Octave scripts ran without modification, and that figures and PNG output worked.

## RISC3D 0.43 with EtnaRender

Posted on 14 December in [EtnaRender: GPU 3D for the i.MX6 (ARMX6), in RISC3D](https://www.riscosopen.org/forum/forums/1/topics/20719) and the [RISC3D topic](https://www.riscosopen.org/forum/forums/1/topics/20678), with a GitHub release for [RISC3D 0.43](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.43). EtnaRender is a new native RISC OS 5 driver for the Vivante GC2000 GPU in the i.MX6, the chip in R-Comp's ARMX6 (and boards such as the Wandboard). It is based on Linux's etnaviv driver, brought over as a module, and it works behind RISC3D as V3DRender does on the Raspberry Pi 4. OpenGL programs built with riscos-mesa then draw on the GPU instead of in software.

It joins V3DRender (Pi 4, 400 and CM4) and Linux3D (RISC OS on Linux) in the same `!RISC3D`. Each driver starts only on the machine it is for. Youll has so far run ClassiCube, YSFlight, SolveSpace, ioquake3 and the GL and ES test programs on an ARMX6. RISC3D Stats shows the GPU's load, clock, temperature and memory, and the GC2000's own performance counters. Configure's RISC3D page has its settings.

[![ClassiCube on R-Comp's ARMX6 drawn by the Vivante GC2000, with Configure's RISC3D page and RISC3D Stats]({{ '/assets/images/risc3d-armx6-classicube-gc2000.jpg' | relative_url }}){: width="1280" height="800" loading="lazy"}]({{ '/assets/images/risc3d-armx6-classicube-gc2000.jpg' | relative_url }})

*ClassiCube on the ARMX6, drawn by the GC2000. Configure's RISC3D page is on the left; RISC3D Stats on the right shows the GPU's load, clock, temperature and memory, with ClassiCube using it. Screenshot: Andrew Youll / riscos-risc3d on GitHub.*

It needs RISC3D 0.43 (PackMan package RISC3D, or the zip) and !MesaLibs 20.3.5-29 or later, which has the etnaviv driver. Older !MesaLibs still draw in software on the i.MX6. Youll says this is a first release and is not fully optimised yet. Asked about unlocking the other cores on quad-core i.MX6 boards, he wrote that he has been working on bringing the cores up on his Pi 4 for some months, has it working reasonably well there, and is at a preliminary stage on the i.MX6 too.

## Lumen 0.0.47 and 0.0.48

Posted in the [Lumen topic](https://www.riscosopen.org/forum/forums/1/topics/20646), with GitHub at [adyoull/riscos-lumen](https://github.com/adyoull/riscos-lumen).

[Lumen 0.0.47](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.47) (13 December) adds live overlays: Selection > Overlay photo lays one photo over another in the Viewer, with blend modes (Screen, Add, Lighten, Subtract, Multiply or Divide) and opacity. Each photo keeps its own adjustments. Youll describes it as made for putting a stars-only picture back over a starless nebula. For FITS astronomy pictures, a Core slider in the Stretch group brings a blown-out nebula core back with its colour and detail and leaves the rest of the picture as you had it; Protect and Linked are further stretch options. The overlay and stretch work followed Chris Terran's NGC 1333 pictures. The plug-ins (LumenRaw 1.7, LumenHEIF 1.4, LumenWebP 1.0 and LumenLens 1.0) are unchanged.

[Lumen 0.0.48](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.48) (14 December) takes the bugs and suggestions in Terran's notes on 0.0.47. Combine photos no longer errors when typing a filename; Overlay's Hide and Remove now do what they say; Choices tabs draw properly. Copy adjustments also puts them on the desktop clipboard as text, ready to paste into Edit, StrongED or a blog post. Update in PackMan, or unzip `Lumen-0.0.48.zip` and copy `!Lumen` over the old copy; the library is kept.

## RISC OS on Linux

Posted in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657). After LanManFS could find servers but then said "Connection to server failed", Youll traced it to a missing network call. RISC OS 5.31-39 (14 December) adds Socket_Writev. He tested it against a real Samba server: LanManFS connects, lists the share, reads files, and copies a 3 MB file both ways unchanged. He had not yet tried Windows or the SMB2 LanManFS. David Pitt then reported that LanManFS on a Pi 5 could connect to servers on a Mac and on a Linux server.

Opening the FS list from the icon bar on the Pi 5 then crashed. Youll said the crash was in RISC OS's MbufManager, which LanManFS calls for its network buffers: MbufManager checks how it was called by reading the processor's mode, and on the Pi 5 that reading does not give the mode. [riscos-support 1.0.0101-1](https://github.com/adyoull/RISCOSonLinux) (14 December) handles those checks so they see RISC OS's own mode on any machine. Pitt confirmed that the FS list then populated without error. George T. Greenfield reported that on a Pi 4 the LanManFS protocol showed in OmniClient, server directories mounted, and resident files opened.

On 15 December, riscos-support 1.0.0103-1 and riscos-harddisc 1.0.0083-1 list every Linux sound device in Configure > Sound, by its own name and the sample rates it actually plays (Chris Gransden's requests). Devices are hot-pluggable: one appears in the list within a second of being plugged in, and goes when it is taken out. "Automatic: the best Linux sound device" is the previous behaviour. Devices that take only 24-bit or 32-bit samples now play.

The same 1.0.0083-1 update also brings RISC3D 0.43. Where RISC OS had saved the boot's Desktop file itself, that update lost its file type, so the boot listed the file and stopped at the `*` prompt. riscos-harddisc 1.0.0084-1, in Updates the same evening, gives the type back. Youll says to type `Desktop`, run Updates and restart; or `*SetType Boot:Choices.Boot.Desktop Desktop` and restart.

## Folio 0.0.1-test80

Posted on 13 December in the [Folio topic](https://www.riscosopen.org/forum/forums/1/topics/20590), with a GitHub release for [Folio 0.0.1-test80](https://github.com/adyoull/riscos-folio/releases/tag/v0.0.1-test80). Youll thanks Matthew Phillips, whose forum posts asked for the changes.

In Arrange pages, deleting, moving or inserting pages now redraws the whole grid at once; before, most thumbnails stayed until something else redrew the window. You can drag a PDF, a picture or another document Folio reads onto the grid, and its pages go in where you let go. A red bar shows the gap while you drag. New pages are left chosen, ready to move, turn or delete. Save pages as PDF, Save page pictures and Save pages as text are now full save boxes, like Export page as Draw, with no extra step. Unzip `Folio-0.0.1-test80.zip` and drag `!Folio` over the old copy. There is a Risc PC (StrongARM) build with the same changes.
