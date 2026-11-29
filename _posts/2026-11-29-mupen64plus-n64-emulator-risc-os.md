---
layout: post
title: "David Sharp Brings Mupen64Plus Nintendo 64 Emulator to RISC OS"
date: 2026-11-29 17:00:00 +0000
summary: "David Sharp has ported Mupen64Plus 2.6 to RISC OS, with GPU drawing through Andrew Youll's RISC3D on a Raspberry Pi 4. Version 0.2.0 is available via PackMan; no games are included."
tags: [software, games, emulation]
source_url: "https://davidsharp.com/riscos/n64/"
source_name: "davidsharp.com"
image: /assets/images/mupen64plus-pi4-megatextures.jpg
image_alt: "James Lambert's megatextures demo running in Mupen64Plus on a Raspberry Pi 4"
---

David Sharp has released a RISC OS port of [Mupen64Plus](https://davidsharp.com/riscos/n64/), the open-source Nintendo 64 emulator. Version 0.1.0 appeared on 23 November 2026 and 0.2.0 on 26 November, on his [GitHub releases page](https://github.com/davidpsharp/riscos-mupen64plus/releases). He states that he made the port with the help of Claude AI. This follows his earlier [ioquake3 and dhewm3 ports]({{ '/2026/11/27/quake-3-doom-3-risc-os-risc3d/' | relative_url }}) of Quake III Arena and Doom 3.

The emulator is Mupen64Plus 2.6, with its ARM dynamic recompiler, the Rice video plugin, and high-level emulation of the N64's signal processor. It draws with OpenGL through Andrew Youll's [RISC3D]({{ '/2026/11/17/risc3d-0-10-gpu-opengl-classicube/' | relative_url }}), using the Raspberry Pi 4 GPU where one is present. It also runs in the RoMac emulator, on the Mac's GPU.

Games run in a window on the desktop or full screen (Alt+Enter). Drop a ROM on the icon bar icon to play — a `.z64`, `.v64` or `.n64` file, or a zip holding one. The icon's menu offers save states, pause and full screen, and a Choices window for the window size, the emulation and sound. Sound is through SharedSoundBuffer and StreamManager. The keyboard is the controller; there is no joystick support yet. No games are included. Sharp asks people to use dumps of cartridges they own, or homebrew that its authors let them download.

[![The Mupen64Plus icon bar menu, with Choices, save state, load state, full screen, pause and stop]({{ '/assets/images/mupen64plus-menu.png' | relative_url }}){: width="190" height="266" loading="lazy"}]({{ '/assets/images/mupen64plus-menu.png' | relative_url }})

*The Mupen64Plus icon bar menu. Image: [David Sharp](https://davidsharp.com/riscos/n64/).*

[![James Lambert's megatextures demo (N64brew Game Jam 2023) in a Mupen64Plus window on a Raspberry Pi 4]({{ '/assets/images/mupen64plus-pi4-megatextures.jpg' | relative_url }}){: width="640" height="477" loading="lazy"}]({{ '/assets/images/mupen64plus-pi4-megatextures.jpg' | relative_url }})

*James Lambert's megatextures demo (N64brew Game Jam 2023) on a Raspberry Pi 4, drawn by its GPU through RISC3D. Image: [David Sharp](https://davidsharp.com/riscos/n64/).*

On a Pi 4 with RISC3D, Sharp reports that Super Mario 64 runs at about 165 frames a second with the speed limiter off, against the N64's 60.

## Version 0.2.0

0.2.0 is built with riscos-mesa 20.3.5-23. On a Pi 4, RISC3D 0.22 or later is enough: `!MesaLibs` no longer needs to be in `!Boot.Resources`. The app now includes `Licences`, the licences of the libraries built into it, and copyright notices on the port's files.

## Installing

PackMan is the recommended route, and will offer later versions:

1. In PackMan's Choices, under Sources, add `https://davidsharp.com/riscos/pkg`
2. Also add Youll's source, which has RISC3D: `https://adyoull.github.io/riscos-packages/pkg/index`
3. Update the lists and install Mupen64Plus from the Emulation section

PackMan puts it in `Apps.Emulation`. If `!Mupen64Plus` is already there from a zip, move it out first so PackMan can install. Settings and saves are kept in Choices, not in the application. A zip of version 0.2.0 (8.3 MB) is on the [home page](https://davidsharp.com/riscos/n64/) and on GitHub.

## Requirements

It needs a Raspberry Pi 2, 3 or 4 with RISC OS 5 (tested on 5.30); a Pi 4 is best. RISC OS on Linux and RoMac work too. SharedUnixLibrary 1.16 or later and ARMEABISupport 1.03 or later are required, as is a 16 million colour desktop mode. In a 64 thousand colour mode the picture comes out garbled for now. About 200 MB of free memory is needed. Without SharedSoundBuffer and StreamManager it runs silently.

The port is free software under GPL-2.0. Source is in the [riscos-mupen64plus](https://github.com/davidpsharp/riscos-mupen64plus) GitHub repository.

Sharp thanks the Mupen64Plus team, Andrew Youll for RISC3D and riscos-mesa, and the GCCSDK project for UnixLib and SDL.
