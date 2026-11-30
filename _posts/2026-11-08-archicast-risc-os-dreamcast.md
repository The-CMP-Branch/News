---
layout: post
title: "Archicast Runs RISC OS 3.11 Natively on the Sega Dreamcast"
date: 2026-11-08 07:05:00 +0000
updated: 2026-11-30
update_note: "the Archicast build now downloads the RISC OS 3.11 and 3.71 ROMs from archive.org when they are not already present; builders no longer have to supply their own copy."
summary: "Richard Stokes has published Archicast, a KallistiOS project that recompiles RISC OS 3.11 ahead of time for the Sega Dreamcast. The build downloads the RISC OS 3.11 and 3.71 ROMs from archive.org if they are not already present; they are never committed to the repository."
tags: [software, hardware]
source_url: "https://github.com/richstokes/Archicast"
source_name: "GitHub"
---

Richard Stokes has published Archicast, a project that runs RISC OS 3.11 natively on the Sega Dreamcast. The GitHub repository was created on 31 October 2026, first appearing under the name DreamRISC3, and [The Icon Bar's open source round-up](https://www.iconbar.com/articles/RISC_OS_Open_source_developments_weekly_update_7th_November_2026/index2421.html) on 7 November included it among the week's RISC OS developments.

Archicast is built on KallistiOS. RISC OS itself is not emulated, and there is no just-in-time compiler. The Acorn ROM is ARM code with no public source, so a tool recompiles it ahead of time into C and then into SH-4. The operating system and bundled applications run as native SH-4. Original Archimedes binaries that have no recompiled block drop into a built-in ARM interpreter, with nothing extra for the user to launch. Those binaries run unmodified from disc images, and their RISC OS calls still land in the native ROM.

The project's archive disc carries 261 Archimedes titles drawn from archive.org. Stokes reports that about a dozen have been tested, including Lemmings, Elite, Populous and Maestro, and that the rest are untested. Software that needs its original floppy or checks copy protection will not run.

## RISC OS ROM

Archicast does not commit RISC OS to the repository. The documented 3.11 build expects four 512KB chip dumps; if any are missing, the build downloads RISC OS 3.11 from archive.org, checks the hashes and splits it into those files. The RISC OS 3.71 ROM is downloaded from the same archive.org collection if it is not already present. There is no redistributable disc image on GitHub: the public tree is source, and a local build produces the Dreamcast image. The README also describes running that image in the Flycast emulator.

## Current status

On a real Dreamcast, Stokes reports a boot to the desktop in about 20 seconds. The desktop runs in mode 27, a true 640×480 display in 16 colours, with lower-resolution modes stretched to fit. Sound plays through the console's AICA, covering beeps, BASIC `SOUND` and other use of the RISC OS sound system. An SD card on the serial port adapter can appear as an ADFS hard disc.

The current tree includes networking, a small text web browser with HTTP and HTTPS (encrypted, but certificates are not verified), network printing to AirPrint printers, a Dreambox network drive, and a network time application. The Icon Bar round-up summarised the same stretch of work, including native networking, the text browser, AirPrint, Dreambox and clock-related fixes, together with the mix of native execution and the ARM interpreter for software that has not been recompiled.

Source, build instructions and architecture notes are in the [Archicast GitHub repository](https://github.com/richstokes/Archicast).
