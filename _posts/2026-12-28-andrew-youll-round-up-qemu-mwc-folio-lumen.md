---
layout: post
title: "Andrew Youll round-up: QEMU for RISC OS, MWC 1.24, Folio folders, Lumen stacking and more"
date: 2026-12-28 07:59:00 +0000
summary: "A combined round-up of Andrew Youll's 11 RISC OS updates from 25–27 December 2026: the first QEMU 10.2.0 betas on RISC OS 5, MultiWorkerCores 1.21 and 1.24 beta, Folio bookshelf folders, OpenJDK 25.0.5-riscos1.4, fheroes2 1.1.18 test builds, Lumen 0.0.51 stacking, and RISC OS on Linux NativeSupport 0.57."
tags: [andrew-youll, round-up, software, development, multicore]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20744"
source_name: "RISC OS Open Announcements"
image: /assets/images/2026-12-28-qemu-windows95.png
image_alt: "Windows 95 running in QEMU on the RISC OS 5 desktop"
---

This is a combined round-up of Andrew Youll's 11 RISC OS updates from 25–27 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 22–25 December]({{ '/2026/12/25/andrew-youll-round-up-mwc-risc3d-rol-multicore-apps/' | relative_url }}).

## QEMU (x86 PC emulator)

**[QEMU 10.2.0-riscos1-beta1](https://github.com/adyoull/riscos-qemu/releases/tag/v10.2.0-riscos1-beta1)**, posted on 25 December in [QEMU 10.2.0 for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20744), is the first public beta of Youll's port of QEMU 10.2.0 (x86 only so far) to RISC OS 5. It runs emulated PCs from a 486 to a Pentium III, each in its own desktop window, and has been used mostly with Windows 95.

Windows 95 runs unchanged: Youll reports it does not stop with a "Windows protection error" on a fast processor, and no patch is needed. Sound uses Sound Blaster 16, with networking and full screen. CD or floppy images can be dropped on the window. An emulated 3dfx Voodoo card provides Direct3D, drawn by the graphics processor through RISC3D. With MultiWorkerCores (MWC) the PC runs on the other cores and leaves the desktop free; it also works on one core.

[![Windows 95 running in QEMU on the RISC OS 5 desktop]({{ '/assets/images/2026-12-28-qemu-windows95.png' | relative_url }}){: width="960" height="740" loading="lazy"}]({{ '/assets/images/2026-12-28-qemu-windows95.png' | relative_url }})

*Windows 95 running in QEMU on RISC OS 5. Image: Andrew Youll / [adyoull/riscos-qemu](https://github.com/adyoull/riscos-qemu) on GitHub.*

Youll installed Windows 95 from its CD on a Raspberry Pi 4 in about 45 minutes. It has been tried on a Pi 4 and an ARMX6. Requirements include RISC OS 5, `!SharedLibs` and `!MesaLibs` 20.3.5-36 or later from PackMan. RISC3D and MWC 1.18 or later are recommended. No guest operating system or 3dfx driver is supplied.

Measured on 25 December with Windows 95 (Pentium, 64 MB), MWC 1.20 and RISC3D, Age of Empires at 800×600 ran at 50–54 frames a second on a Pi 4 and 6–9 on an ARMX6. Youll says a Pi 4 plays these 1997–1999 games well; the ARMX6 is too slow for them. Windows 98 has not been tried. After installing, Windows 95 does not see the network card until "Plug and Play BIOS" is changed to "PCI bus". Downloads include `QEMU-10.2.0-riscos1-beta1.zip` (about 8 MB, with a user guide) and `FreeDOS-floppy.zip`.

**[QEMU 10.2.0-riscos1-beta2](https://github.com/adyoull/riscos-qemu/releases/tag/v10.2.0-riscos1-beta2)**, posted on 26 December in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20744/posts/169097), is faster, fixes two faults, and has a new icon. Game figures were measured with MWC 1.24. On a Pi 4, Age of Empires II at 1024×768 rose from 35–39 to 39–47 fps, and Populous: The Beginning at 640×480 from 20 to 27 fps. Windows start-up time is unchanged (26 seconds on a Pi 4, about a minute on an ARMX6).

The two fixes are red and blue swapped in the PC's window on machines with no graphics processor or video overlay, and disc images with no RISC OS type that could not be dropped on the Choices window. Download: `QEMU-10.2.0-riscos1-beta2.zip`.

## MultiWorkerCores (MWC)

**[MWC 1.21 beta](https://github.com/adyoull/riscos-mwc/releases/tag/v1.21-beta)**, posted on 25 December in [MultiWorkerCores](https://www.riscosopen.org/forum/forums/1/topics/20739/posts/169077), is a reliability-focused fourth beta for the Raspberry Pi 4, 400 and CM4, i.MX6 boards such as the ARMX6, and RISC OS on Linux. It catches late processor aborts between threads — `*MWCInfo` now says which program ran on that core last — and reports crashed threads more reliably. Several rare faults found in a code review are closed; one could have stopped a core until the next restart. Speed is the same, within about 1%. Youll suggests everyone using MWC updates.

**[MWC 1.24 beta](https://github.com/adyoull/riscos-mwc/releases/tag/v1.24-beta)**, posted on 26 December in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20739/posts/169094), is the fifth beta. On the Pi 4 and i.MX6 it fixes a SIGSEGV crash in 1.18–1.21 when a program that had used the other cores handed memory back to RISC OS. Threads from two copies of a program no longer get in each other's way. Stopping a thread takes about 2 microseconds, down from up to a millisecond. On the ARMX6, growing memory in the worst case measured went from 7 seconds of desktop hold-up to about 0.3 seconds.

Calculation, 7-Zip and sysbench run at the same speed as before. Youll asks programs built with UnixLib to be linked again with UnixLib 5.0.3.19. Tested on one Pi 4 and one ARMX6; the RISC OS on Linux build has only run in an emulator so far. Only one multicore module should be run at a time. On an ARMX6, shut down and power-cycle rather than restarting from the desktop while MWC is loaded.

## Folio

**[Folio 0.0.1-test83](https://github.com/adyoull/riscos-folio/releases/tag/v0.0.1-test83)**, posted on 26 December in the [Folio topic](https://www.riscosopen.org/forum/forums/1/topics/20590/posts/169100), is the first update in that topic since test80. It brings together nested bookshelf folders, MWC support, MuPDF 1.28.7 and UnixLib 5.0.3.19. This site noted [test82]({{ '/2026/12/25/andrew-youll-round-up-mwc-risc3d-rol-multicore-apps/' | relative_url }}) in the previous round-up.

Bookshelf folders can be nested, dragged, renamed and deleted without moving files on disc: the folders belong to the bookshelf. With MWC loaded, Folio draws pages, thumbnails, bookshelf covers and OCR on a worker core, and makes Read aloud's voice on another core. Youll reports that on a Pi 4, reading aloud took 27% to 84% of the first core without MWC, and none of it once a few sentences ahead with MWC. A page does not get faster on its own; the first core is left freer for the desktop. Folio does not need MWC. UnixLib 5.0.3.19 fixes a hang on quit if an MWC worker thread had died.

**[Folio 0.0.1-test84](https://github.com/adyoull/riscos-folio/releases/tag/v0.0.1-test84)**, posted the same evening in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20590/posts/169103), gives bookshelf folders a Filer-blue folder icon showing up to three book covers inside, plus item counts or "Empty". Back is the same shape in grey with an arrow. The RiscPC build has the new folders too.

[![Folio test84 bookshelf with nested folders showing book covers inside Filer-blue folder icons]({{ '/assets/images/2026-12-28-folio-test84-folders.png' | relative_url }}){: width="612" height="456" loading="lazy"}]({{ '/assets/images/2026-12-28-folio-test84-folders.png' | relative_url }})

*Folio 0.0.1-test84 bookshelf folders, with up to three book covers in each Filer-blue folder icon. Image: Andrew Youll / [adyoull/riscos-folio](https://github.com/adyoull/riscos-folio) on GitHub.*

## OpenJDK 25

**[OpenJDK 25.0.5-riscos1.4](https://github.com/adyoull/riscos-openjdk/releases/tag/v25.0.5-riscos1.4)**, posted on 26 December in [OpenJDK 25 for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20725/posts/169098), mainly fixes problems Daniel Hanlon reported with the JGoodies showcase. RiscJAR now handles long JAR names that previously stopped it with "String too long" and then "This file is already open". `java -jar`, the class path and a source file accept RISC OS or Unix names. Window height is capped to the screen size, so the showcase's exit dialog appears instead of hanging the program and blocking a desktop shut-down. A signal-handler lock issue that could stop Java after a stack overflow or null pointer is fixed. The build uses UnixLib 5.0.3.19. Download: `OpenJDK-riscos-25.0.5-riscos1.4.zip` (48 MB).

## fheroes2

**[fheroes2 1.1.18-riscos14test](https://github.com/adyoull/riscos-fheroes2/releases/tag/v1.1.18-riscos14test)**, posted on 26 December in the [fheroes2 topic](https://www.riscosopen.org/forum/forums/1/topics/20580/posts/169099), is a test build updating to fheroes2 1.1.18 (new bundled maps, battle monster health bars, AI improvements, a reworked High Scores dialog). It reads directories the RISC OS way so the MAPS directory is not empty on FAT32 drives — André Timmermans had reported that "Standard Game" found no maps on Fat32FS. `!Run` auto-loads SharedUnixLibrary 1.16 and ARMEABISupport if they are not already loaded. The original game's `DATA` and `MAPS` are still required; none is supplied. It has not been tested on a Pi yet.

**[fheroes2 1.1.18-riscos15test](https://github.com/adyoull/riscos-fheroes2/releases/tag/v1.1.18-riscos15test)**, posted on 27 December in a [follow-up](https://www.riscosopen.org/forum/forums/1/topics/20580/posts/169130), fixes riscos14test failing to find its AGG data on any drive: the new directory listing returned names in RISC OS form, so the game did not recognise them. André Timmermans confirmed the new test version works on Fat32fs.

## Lumen

**[Lumen 0.0.51](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.51)**, posted on 27 December in the [Lumen topic](https://www.riscosopen.org/forum/forums/1/topics/20646/posts/169125), is aimed at astronomy pictures. Stack frames now take flats and bias frames as well as darks. Stacking is shared across MWC worker cores: on a Pi 4 with MWC 1.24, 12 lights with 5 flats and 5 bias frames took 46.4 s, against 58.8 s on one core. Sky gradient removal is in the FITS Stretch group. There is a new icon, and the build uses UnixLib 5.0.3.19. The plug-ins are unchanged. Lumen does not need MWC; with MWC, Youll asks for 1.24 or later.

## RISC OS on Linux

**NativeSupport 0.57** (`riscos-support` 1.0.0110-1) and `riscos-harddisc` 1.0.0091-1, posted on 27 December in the [Updated RISC OS on Linux](https://www.riscosopen.org/forum/forums/1/topics/20657/posts/169129) topic, add a Configure → NativeSupport plug-in to exclude programs from NativeSupport instruction patching. The need was found when RPCEmu hung at "Starting DHCP" because NativeSupport had changed three words of the emulated machine's network driver carried inside `!RunImage`. `*NativeSupport Programs` lists the last programs started and how many words were changed, or "left unpatched". Updates also has a new icon.

0.57 also patches ELF programs started with `*SOMRun`, which matters for UnixLib programs using several cores with MWC. Tested so far under QEMU; reports from real machines are invited. There is no separate GitHub release tag for this update; it arrives through Configure → Updates.
