---
layout: post
title: "David Sharp Releases OpenTS 0.1.3: Tiberian Sun for RISC OS, Installable from PackMan"
date: 2026-11-30 16:55:00 +0000
summary: "David Sharp has released OpenTS 0.1.3, his RISC OS 5 port of Command & Conquer: Tiberian Sun and the Firestorm expansion. PackMan can now install and update the game from his package source, keeping existing settings."
tags: [software, games]
source_url: "https://github.com/davidpsharp/riscos-opents/releases"
source_name: "riscos-opents on GitHub"
image: /assets/images/opents-tiberian-sun-pi3.jpg
image_alt: "Tiberian Sun running on a Raspberry Pi 3 at 800 by 600"
---

David Sharp has released [OpenTS 0.1.3](https://github.com/davidpsharp/riscos-opents/releases/tag/riscos-v0.1.3) for RISC OS 5, a port of Westwood Studios' *Command & Conquer: Tiberian Sun* (1999) and its Firestorm expansion. The GitHub release is dated 25 November 2026. [The Icon Bar's weekly open-source update](https://www.iconbar.com/articles/RISC_OS_open_source_developments_weekly_update_28th_November_2026/index2431.html) of 28 November notes that the port was renamed [riscos-opents](https://github.com/davidpsharp/riscos-opents). Sharp states on his [Command & Conquer for RISC OS](https://www.davidsharp.com/riscos/cnc/) page that he built the ports with the help of Claude AI.

OpenTS is the heaviest of three related ports on that page. *Tiberian Dawn* (VanillaTD) and *Red Alert* (VanillaRA) are built from Vanilla Conquer, which grew out of the Tiberian Dawn and Red Alert source Electronic Arts released under the GPL in 2020; those two run on a Risc PC as well as a Raspberry Pi. OpenTS rebuilds the Tiberian Sun engine from the same code and reverse engineering, and needs a Raspberry Pi: voxel units, lighting and higher resolutions, drawn in software because RISC OS has no 3D drivers. A Pi 4 is best; it also runs, more slowly, on a Pi 2 or 3. You choose Tiberian Sun or Firestorm when it starts.

[![Tiberian Sun on a Raspberry Pi 3, at 800×600]({{ '/assets/images/opents-tiberian-sun-pi3.jpg' | relative_url }}){: width="640" height="480" loading="lazy"}]({{ '/assets/images/opents-tiberian-sun-pi3.jpg' | relative_url }})

*Tiberian Sun on a Raspberry Pi 3, at 800×600. Screenshot: David Sharp, [davidsharp.com](https://www.davidsharp.com/riscos/cnc/).*

## Version 0.1.3

The [0.1.3 release notes](https://github.com/davidpsharp/riscos-opents/releases/tag/riscos-v0.1.3) list four changes:

- PackMan can install the game and keep it up to date, and an update keeps your settings. Add the source `https://davidsharp.com/riscos/pkg`.
- Menus and pop-ups draw only what has changed, so they take far less work, and the pointer keeps moving while a game loads.
- Changing the screen mode on the desktop while the game waits there (after Shift+F12) no longer leaves the game drawing in a corner of the screen.
- The DigitalRenderer module is included, for sound where `!System` has not got it.

The normal download is `OpenTS-riscos-0.1.3.zip`; `OpenTS_0.1.3-1_vfp.zip` is the PackMan package. The home page lists the zip as 4.7 MB.

The first released version, [0.1.2](https://github.com/davidpsharp/riscos-opents/releases/tag/riscos-v0.1.2), appeared on 23 October 2026. Sharp described it as experimental, tested on Raspberry Pi 3 and 4, and invited feedback. He announced that first cut in the RISC OS Open topic [Construction Complete - Command & Conquer comes to RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20620).

## Installing

PackMan is the recommended route, and will offer later versions:

1. In PackMan's Choices, under Sources, add `https://davidsharp.com/riscos/pkg` (plain `http://davidsharp.com/riscos/pkg` is also supported for older hardware)
2. Update the lists and install OpenTS from the Games section

PackMan puts it in `Apps.Games`. If the game is already there from a zip, move it out first so PackMan can install. Game data, settings and saved games are kept.

## Requirements and game data

OpenTS needs a Raspberry Pi 2, 3 or 4 with RISC OS 5 (tested on 5.30), SharedUnixLibrary 1.16 or later and ARMEABISupport 1.03 or later in `!System`. About 250 MB of disc space is needed, plus about 1.4 GB if you want all the movies.

The game data is not included. Sharp writes that EA released Command & Conquer in 2007, Red Alert in 2008 and Tiberian Sun in 2010 as freeware, and that the CD images can still be downloaded for nothing. The GDI disc is needed; the Nod and Firestorm discs add their campaigns (and Firestorm its extra maps). Drag the ISO onto the game's icon bar icon; it copies the files it needs into the application, with no CD drive required. Details are on the [home page](https://www.davidsharp.com/riscos/cnc/).

All three ports have network play against other RISC OS machines on a local network (a Risc PC and a Pi can play each other), saved games, full motion video cut scenes if you have the disc space, an icon bar icon, Shift+F12 to pause and return to the desktop, and screenshots saved as PNG with Insert.

The ports are free software under the GPL. Source is on the `riscos` branch of [riscos-opents](https://github.com/davidpsharp/riscos-opents).
