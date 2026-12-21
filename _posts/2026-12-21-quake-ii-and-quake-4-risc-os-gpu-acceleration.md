---
layout: post
title: "Quake II and Quake 4 Ported to RISC OS with GPU Acceleration"
date: 2026-12-21 07:55:00 +0000
summary: "David Sharp has ported Yamagi Quake II and openQ4 (Quake 4) to RISC OS, with GPU drawing through Andrew Youll's RISC3D on a Raspberry Pi 4. Each port can download id Software's free demo, or use data from a copy of the full game."
tags: [games, software, release, risc3d, raspberry-pi]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20731"
source_name: "RISC OS Open Announcements"
image: /assets/images/quake2-pi4-desktop-window.jpg
image_alt: "Quake II running in a RISC OS desktop window on a Raspberry Pi 4"
---

David Sharp announced on 20 December 2026, in the RISC OS Open Announcements topic [Quake II and Quake 4 on RISC OS with GPU acceleration](https://www.riscosopen.org/forum/forums/1/topics/20731), that he has ported two more id Software / Raven Software titles to RISC OS: [Yamagi Quake II](https://davidsharp.com/riscos/quake2/) (Quake II, version 0.1.13) and [openQ4](https://davidsharp.com/riscos/quake4/) (Quake 4, version 0.1.29). He states that the ports were made with the help of Claude AI.

This site previously covered his [ioquake3 and dhewm3 ports]({{ '/2026/11/27/quake-3-doom-3-risc-os-risc3d/' | relative_url }}) on 27 November 2026.

On a Raspberry Pi 4 with Andrew Youll's [RISC3D]({{ '/2026/11/17/risc3d-0-10-gpu-opengl-classicube/' | relative_url }}), both games are drawn by the GPU, in a window on the desktop or full screen. Neither package includes game data. Each one can download id Software's free demo, or use data from a copy of the full game that you already own (Steam, GOG or original discs).

## Quake II

The [Quake II home page](https://davidsharp.com/riscos/quake2/) lists version 0.1.13. The port is based on Yamagi Quake II (id Tech 2, 1997). It plays the single-player campaign, with music if the soundtrack is present as Ogg files.

On a Pi 4 with RISC3D, Sharp reports about 250 frames a second in a 640×480 window and about 160 full screen at 1280×800. Without RISC3D it also runs on a Pi 2, 3 or 4 using Quake II's software renderer, at around 35 frames a second at 640×480 on a Pi 3.

USB gamepads work out of the box. Alt+Return switches between full screen and a window, and Insert takes a screenshot. Source is in the [riscos-quake2](https://github.com/davidpsharp/riscos-quake2) GitHub repository.

[![Quake II running in a RISC OS desktop window on a Raspberry Pi 4]({{ '/assets/images/quake2-pi4-desktop-window.jpg' | relative_url }}){: width="640" height="400" loading="lazy"}]({{ '/assets/images/quake2-pi4-desktop-window.jpg' | relative_url }})

*Quake II running in a RISC OS desktop window on a Raspberry Pi 4. Image: David Sharp, [davidsharp.com](https://davidsharp.com/riscos/quake2/).*

## Quake 4

The [Quake 4 home page](https://davidsharp.com/riscos/quake4/) lists version 0.1.29. The port is based on openQ4 (id Tech 4 / Doom 3 engine, Raven Software, 2005). It needs a Raspberry Pi 4 with RISC3D and 2 GB of RAM or more. Sharp notes that it takes a while to load.

It plays the single-player campaign, with cutscenes, music and sound, and can host multiplayer with openQ4's bots (around 20 frames a second on a Pi 4) or play over a network.

On a Pi 4 it runs at roughly 25–35 frames a second in an 800×600 window, using smaller compressed textures and no shadows or post-processing. A "Speed up gunfights" option, on by default, drops weapon lights, spent shells, debris and room reverb so that heavy firefights stay around 18 frames a second instead of 8. The free demo is 337 MB and includes the first level and The Fragging Yard. Source is in the [riscos-openq4](https://github.com/davidpsharp/riscos-openq4) GitHub repository.

[![Quake 4 running on a Raspberry Pi 4 with RISC3D, showing a Strogg corridor]({{ '/assets/images/quake4-pi4-strogg-corridor.png' | relative_url }}){: width="800" height="600" loading="lazy"}]({{ '/assets/images/quake4-pi4-strogg-corridor.png' | relative_url }})

*Quake 4 running on a Raspberry Pi 4 with RISC3D. Image: David Sharp, [davidsharp.com](https://davidsharp.com/riscos/quake4/).*

## Installing

The announcement gives PackMan 0.9.8 or later as the easiest route, which will also offer updates:

1. In PackMan's Choices, under Sources, add `https://davidsharp.com/riscos/pkg`
2. For the GPU, also add Youll's source, which has RISC3D and `!MesaLibs`: `https://adyoull.github.io/riscos-packages/pkg/index`
3. And riscos.info's Raspberry Pi source, which has `!SharedLibs`: `http://www.riscos.info/packages/pkg/raspberrypi`
4. Update the lists, install `YQuake2` or `openQ4` from the Games section, then restart

Plain zip downloads are on each home page.

Sharp thanks id Software for releasing the source, Raven Software for Quake 4's SDK, the Yamagi Quake II developers, themuffinator and the openQ4 developers, Andrew Youll for RISC3D, riscos-mesa and SDL, Richard Walker for USBJoystick, and the GCCSDK team for UnixLib. Bug reports are welcome on the forum thread, on GitHub, or through [davidsharp.com/contact](https://davidsharp.com/contact/).
