---
layout: post
title: "Andrew Youll round-up: OpenJDK 25 for RISC OS, Octave riscos9, RISC3D 0.45 and RISC OS on Linux"
date: 2026-12-19 08:00:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 17–18 December 2026: the first native OpenJDK 25 port with RiscJAR, GNU Octave 11.3.0 riscos9, RISC3D 0.45 with EtnaRender 0.22, and RISC OS on Linux 5.31-42 and 5.31-44."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20725"
source_name: "RISC OS Open Announcements"
image: /assets/images/openjdk-25-riscjar-worldwind.png
image_alt: "NASA WorldWind running in a RISC OS desktop window via OpenJDK 25 and RiscJAR, showing a 3D globe of Earth centred on Africa and Europe"
---

This is a combined round-up of Andrew Youll's updates from 17–18 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 13–15 December]({{ '/2026/12/16/andrew-youll-round-up-octave-risc3d-etnarender-lumen-rol-folio/' | relative_url }}).

## OpenJDK 25 for RISC OS

Posted on 18 December in [OpenJDK 25 for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20725), with a GitHub release for [25.0.5-riscos1.1](https://github.com/adyoull/riscos-openjdk/releases/tag/v25.0.5-riscos1.1). This is the first native RISC OS port of OpenJDK 25.0.5, the current long-term-support Java release. It needs RISC OS 5 on ARMv7 or later, and has been tested on a Raspberry Pi 4 and an ARMX6 under RISC OS 5.31. Youll notes that he used Anthropic's Claude as a coding assistant for the code, build scripts and documentation.

The port provides the command-line Java tools (`java`, `javac`, `jar`, `keytool` and `jshell`) in a TaskWindow. Desktop AWT and Swing applications run as ordinary Wimp windows with a RISC OS look and feel: anti-aliased desktop fonts, Wimp menus on Menu click, clipboard and drag-and-drop integration, printing via !Printers, and unsaved-work prompts on quit or shutdown.

It includes !RiscJAR, a utility that turns a JAR file or Java program directory into a double-clickable `!Name` RISC OS application. Desktop, command-line and OpenGL programs are supported.

OpenGL 2.1 is available through JOGL, drawn via !MesaLibs (20.3.5-30 or later) and RISC3D on the Pi 4 GPU; NASA WorldWind Java runs. JNA can call RISC OS shared libraries. Optional multicore threading is available via MWC (`Set OpenJDK$MWC 1`). Tested programs include ImageJ, Logisim-evolution, Jython and NASA WorldWind Java.

[![NASA WorldWind running in a RISC OS desktop window via OpenJDK 25 and RiscJAR, showing a 3D globe of Earth centred on Africa and Europe]({{ '/assets/images/openjdk-25-riscjar-worldwind.png' | relative_url }}){: width="1344" height="821" loading="lazy"}]({{ '/assets/images/openjdk-25-riscjar-worldwind.png' | relative_url }})

*NASA WorldWind running in a RISC OS desktop window via OpenJDK 25 and RiscJAR. Screenshot: Andrew Youll / riscos-openjdk on GitHub.*

Known omissions listed in the announcement are IPv6, MIDI input and audio capture, JavaFX, LWJGL, colour emoji (drawn monochrome), javadoc and jlink. Big heaps (`-Xmx`) should be kept to 256 MB or less. On the morning of 19 December Youll also confirmed a TaskWindow launch quirk: GUI Java apps started from a TaskWindow hit "Window Manager is currently in use" and should be started from the desktop or RiscJAR.

A follow-up release, [25.0.5-riscos1.1](https://github.com/adyoull/riscos-openjdk/releases/tag/v25.0.5-riscos1.1), came an hour later on 18 December. It bundles GCCSDK's ARMEABISupport 1.08 inside `!OpenJDK.Resources` so users do not need to fetch it separately. It prompts to update older `!System` copies while keeping a backup in `<Choices$Write>.OpenJDK`.

## GNU Octave 11.3.0

Posted in [GNU Octave 11.3.0 for RISC OS: first release](https://www.riscosopen.org/forum/forums/1/topics/20714), with a GitHub release for [riscos9](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos9). [riscos9](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos9) (18 December) fills in several gaps compared with Octave on other platforms.

- **Tab completion** in the console for function, variable, file and folder names.
- **HDF5 and MATLAB v7.3 `.mat` files**: `save -hdf5` and loading v7.3 files.
- **Sound**: `audioread`, `audiowrite` and `audioinfo` for WAV and AIFF files, plus `sound`, `audioplayer` and `playblocking` for playback. Recording is not available.
- **HTTPS** through RISC OS's AcornSSL module: `urlread`, `urlwrite`, `webread` and `webwrite` (including `jsondecode(webread(url))`).
- **Spreadsheets** via `pkg load io` and SparkFS: `xlsread`, `xlswrite`, `odsread` and `odswrite` for `.xlsx` and `.ods` files. Older binary `.xls` files require Java.

It needs !MesaLibs (riscos-mesa 20.3.5-27 or later), AcornSSL for HTTPS, and MWC for multi-core maths.

## RISC3D 0.45 and EtnaRender 0.22

Posted on 18 December in [EtnaRender: GPU 3D for the i.MX6 (ARMX6), in RISC3D](https://www.riscosopen.org/forum/forums/1/topics/20719) and the [RISC3D topic](https://www.riscosopen.org/forum/forums/1/topics/20678), with a GitHub release for [RISC3D 0.45](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.45). Download `RISC3D-0.16-6.zip`; it is heading to PackMan as RISC3D 0.16.0.6-1.

EtnaRender 0.22 for i.MX6 boards (R-Comp's ARMX6 and Wandboard) switches from provisional numbers to its own permanent SWI and error allocations from RISC OS Allocations, fixes Vivante GC2000 cache errata (verified with a 60-second, 1.5 GB stress test), and cleans the processor cache more cheaply.

RISC3D Stats 0.13 now displays long driver names in full.

The release includes power-supply advice for ARMX6 owners seeing resets under heavy load: `*MWCClockCap 852` for multicore workloads and `*EtnaRender gpuclock 2` to run the GPU at half speed.

Looking ahead, !MesaLibs 20.3.5-30 is out with Mesa's driver for the Mali GPU in RK3399 boards (Pinebook Pro, Rock Pi 4). RISC3D's PanRender driver has its own allocated numbers and has passed hardware tests, ready to join !RISC3D once GL applications have been tried on it.

## RISC OS on Linux

Posted in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657?page=12). RISC OS on Linux 5.31-42 and 5.31-44 (17 December) fix networking faults affecting LanManFS 3 against SMB2 shares that caused failed large-file uploads and "Bad file handle" / truncated downloads on copies larger than 8–12 MB.

5.31-42 fixed the initial two faults. 5.31-44 resolved the remaining unasked-data check (tested with a 12 MB file copied 16 times each way byte-identically) and also fixed a ROM module fault that left !Edit dormant in 5.31-41 and 5.31-42.
