---
layout: post
title: "Andrew Youll round-up: MWC 1.35, MWCCLib, QEMU Mac OS 9 and more"
date: 2026-12-31 07:58:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 28–30 December 2026: MultiWorkerCores 1.27 and 1.35 beta, the first MWCCLib release, QEMU 10.2.0 betas 3 and 4 with Power Mac / Mac OS 9.2.1, RISC3D 0.50, OpenJDK 25.0.5-riscos1.5, RDPServer 0.3, and RISC OS on Linux 5.31-59 through 5.31-62."
tags: [andrew-youll, round-up, software, development, multicore]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20739?page=2"
source_name: "RISC OS Open Announcements"
image: /assets/images/2026-12-31-qemu-macos9-internet.png
image_alt: "Mac OS 9.2.1 in QEMU on RISC OS 5, with Internet Explorer open and a RISC3D GFX disc on the desktop"
---

This is a combined round-up of Andrew Youll's RISC OS updates from 28–30 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 25–27 December]({{ '/2026/12/28/andrew-youll-round-up-qemu-mwc-folio-lumen/' | relative_url }}).

## MultiWorkerCores (MWC)

**[MWC 1.27 beta](https://github.com/adyoull/riscos-mwc/releases/tag/v1.27-beta)**, posted on 28 December in [MultiWorkerCores](https://www.riscosopen.org/forum/forums/1/topics/20739/posts/169156), is a small sixth beta on top of 1.24, for the Raspberry Pi 4, i.MX6 boards such as the ARMX6, and RISC OS on Linux. If RISC OS crashes while it is moving memory, the other cores on the Pi 4 and i.MX6 now carry on after 3 seconds instead of staying stopped until a restart. Youll says RISC OS itself has gone wrong by then, so save work and restart. On RISC OS on Linux, one more case of a thread being stopped by mistake when two threads used new memory at the same moment is fixed, thanks to David Sharp.

**[MWC 1.35 beta](https://github.com/adyoull/riscos-mwc/releases/tag/v1.35-beta)**, posted on 30 December in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20739?page=2), is the seventh beta and a larger change. Big threaded programs no longer slow the whole machine on the Pi 4 and i.MX6: with four tabs open in the Strada web browser on a Pi 4, Youll reports one click taking 21 seconds under a test build that had 1.27's fault, against a slowest of 2.8 seconds now, and tab changes taking a quarter of a second. Threads now get the correct error when a RISC OS call fails. `!Cores` can be moved without stopping MWC, because MWC itself now lives in `!Boot.Resources`. If a program crashes, MWC tidies up after it; on RISC OS on Linux that could previously stop every other program's threads until a restart.

Updating is different this time. The zip has three things to copy: `Resources.!Cores` into `!Boot.Resources` (this is MWC; leave it there), `Utilities.!Cores` over the old `!Cores` or anywhere except `!Boot.Resources`, and `PreDesk-MWC` over the old copy in `!Boot.Choices.Boot.PreDesk`. On an ARMX6, omit any `MWC$ClockCap` of 948, then shut down and power-cycle rather than restarting from the desktop with MWC loaded.

On the ARMX6 the processor now runs at 852 MHz while a program uses the other cores, down from 948, after supply-voltage dips at the higher clocks. Pi 4 speeds are unchanged. Asked about the Pi 2 and Pi 3, Youll said support is on hold: the released version still refuses to load on those machines. Only one multicore module should be run at a time.

## MWCCLib

**[MWCCLib 0.07](https://github.com/adyoull/riscos-mwcclib/releases/tag/v0.07)**, posted on 30 December in [MWCCLib: quick floating point for DDE C programs](https://www.riscosopen.org/forum/forums/1/topics/20756), is the first release of a library for C programs built with ROOL's DDE. It uses the processor's VFP unit for `float` and `double` instead of FPA, which RISC OS has to emulate. You change the makefile, not the source: MWCCLib replaces `C:o.stubs` at link time.

There is a fast mode (the usual choice) and an FPA-compatibility mode selected with `-DMWC_FPA` at compile time, which still runs on VFP. Youll's one-core figures include the smallpt ray tracer going from 156.55 s to 4.29 s on a Pi 4, and from 271.34 s to 13.46 s on an ARMX6. He built Fireworkz and PipeDream 4 with it. MWCCLib does not need MWC; with MWC, floating-point work can run on the other cores as well. Tested on one Pi 4 and one ARMX6. Youll states that the code, build scripts and documentation were written with Anthropic's Claude as a coding assistant.

## QEMU (PC and Power Mac emulator)

**[QEMU 10.2.0-riscos1-beta3](https://github.com/adyoull/riscos-qemu/releases/tag/v10.2.0-riscos1-beta3)**, posted on 29 December in [QEMU 10.2.0 for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20744), adds Power Mac G3 and G4 emulation for Mac OS 9.2.1 (from its own CD; none is supplied) as well as the existing x86 PC. A RISC3D GFX 3D card, with drivers for Windows 9x and Mac OS 9, draws Direct3D up to DirectX 7 on the PC and OpenGL and QuickDraw 3D on the Mac. A new FreeDOS start-up floppy starts Windows Setup with `WIN95` or `WIN98`, and no longer makes Windows 98 Setup complain about memory. The window menu now has CD and Floppy, each with Eject and the last eight images. DOS sound that clicked (Impulse Tracker was the example) now plays with hardly a gap on a Pi 4 and an ARMX6, and the desktop clock and menus no longer stop while a PC runs DOS on an ARMX6.

**[QEMU 10.2.0-riscos1-beta4](https://github.com/adyoull/riscos-qemu/releases/tag/v10.2.0-riscos1-beta4)**, posted on 30 December in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20744), makes Power Macs faster and fixes a black screen that could appear after Restart on a Mac (beta 3 has that fault). With Mac OS 9.2.1 on a G3 with 256 MB, start-up to a finished desktop is 119 seconds on a Pi 4, against 136 in beta 3, and 278 seconds on an ARMX6, against 353. Youll's tip for Mac OS 9 is to untick "Update software automatically" in the Software Update control panel, because Apple's server now sends the check to a page that Mac OS 9 cannot open, after which Restart and Shut Down do nothing.

[![Mac OS 9.2.1 in QEMU on RISC OS 5, with Internet Explorer open and a RISC3D GFX disc on the desktop]({{ '/assets/images/2026-12-31-qemu-macos9-internet.png' | relative_url }}){: width="656" height="502" loading="lazy"}]({{ '/assets/images/2026-12-31-qemu-macos9-internet.png' | relative_url }})

*Mac OS 9.2.1 running in QEMU on RISC OS 5. Image: Andrew Youll / [adyoull/riscos-qemu](https://github.com/adyoull/riscos-qemu) on GitHub.*

## RISC3D

**[RISC3D 0.50](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.50)**, published on 28 December, is a GPU-driver update: Youll says RISC3D itself has not changed. **V3DRender 0.69** (Raspberry Pi 4, 400 and CM4) and **EtnaRender 0.40** (i.MX6, including the ARMX6) both fix programs being refused GPU memory while there was plenty. On the Pi 4 that could leave later programs refused and web pages black if a program ended while the GPU was drawing part of the desktop. On the i.MX6, memory that programs lend the GPU no longer counts against its own 256 MB.

## OpenJDK 25

**[OpenJDK 25.0.5-riscos1.5](https://github.com/adyoull/riscos-openjdk/releases/tag/v25.0.5-riscos1.5)**, posted on 28 December in [OpenJDK 25 for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20725), fixes problems found running the Aladin sky atlas on RISC OS on Linux with MWC. `Set OpenJDK$MWC 1` is now enough to enable the worker cores; you no longer also have to set `UnixLib$MWCFaults`. Heavyweight components inside Swing frames (an applet in a frame, as Aladin uses) are drawn properly instead of being painted over. `InetAddress.getLocalHost` falls back to `localhost` when the computer's own name is not in `InetDBase:Hosts` or DNS, which had stopped Aladin's SAMP hub at start.

## RDPServer

**[RDPServer 0.3](https://github.com/adyoull/riscos-rdpserver/releases/tag/rdpserver-0.3)**, posted on 29 December in the [RDPServer topic](https://www.riscosopen.org/forum/forums/1/topics/20597), lets a Remote Desktop client see RISC OS's own pointer, in its shape and colours, including the hourglass. The clipboard copies text both ways once logged in (text only, up to 1 MB). With MWC, the screen is compressed on worker cores as well: Youll measured a whole 1920×1080 screen at 21 ms on four cores against 59 ms on one, on a Pi 4. It is now in his PackMan source (`https://adyoull.github.io/riscos-packages/pkg/index`); if 0.2 was installed from there, 0.3 shows as an upgrade.

## RISC OS on Linux

**RISC OS 5.31-59 and 5.31-60** (`riscos-kernel-generic` 7.2.0-12), posted on 29 December in [Updated RISC OS on Linux](https://www.riscosopen.org/forum/forums/1/topics/20657?page=12), fix a task-window callback that could corrupt a UnixLib heap: the window wrote one word in front of the program's buffer when it passed a callback on. RockPro64 sound is in this kernel and `riscos-support` 1.0.0112-1: the board's ES8316 headphone socket is recognised and switched on. HDMI audio was added in the kernel; Norman Lawrence then reported headphones working and HDMI still silent, and Youll asked whether HDMI appears in the sound plug-in's output list. `OS_PlatformFeatures` 33 now fills in cache information, so ADFFS 2.88 can load and mount disc images (`*ADFMount`). Youll says running games through ADFFS's JIT is not possible on RISC OS on Linux, because that needs hardware Linux keeps for itself.

**RISC OS 5.31-62**, NativeSupport **0.59** and `riscos-support` 1.0.0114-1, posted on 30 December on [page 13 of the same topic](https://www.riscosopen.org/forum/forums/1/topics/20657?page=13), add System Info in Configure ("About this computer"), with RISC OS version, memory, NativeSupport, screen mode, the machine and processor, Linux memory, displays and sound, and the distribution and kernel; Save as text opens it in Edit. Screen modes of odd size or a frame rate other than 60 Hz are accepted again. `OS_PlatformFeatures` 34 now reports an ARMv8-A processor's features, and `OS_MMUControl` is implemented (it had been "SWI not known"). A mode change that overwrote 24 bytes of a program's memory is fixed, as is a Ctrl+Break freeze when a second RISC OS thread was busy.

These RISC OS on Linux updates arrive through Configure → Updates, then a restart.
