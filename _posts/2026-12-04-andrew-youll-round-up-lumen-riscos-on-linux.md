---
layout: post
title: "Andrew Youll round-up: Lumen 0.0.45 and a smoother pointer for RISC OS on Linux"
date: 2026-12-04 08:04:00 +0000
summary: "A combined round-up of Andrew Youll's releases from 1–2 December 2026: Lumen 0.0.45 reads FITS pictures much faster, and an update to RISC OS on Linux makes the Raspberry Pi pointer smoother."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1"
source_name: "RISC OS Open Announcements"
---

This is a combined round-up of Andrew Youll's updates from 1–2 December 2026, grouped by project. Both were posted in the RISC OS Open Announcements forum. It follows this site's [round-up of 28–29 November]({{ '/2026/12/01/andrew-youll-round-up-solvespace-curaslice-risc3d-lumen/' | relative_url }}).

## Lumen 0.0.45

Posted on 1 December in the [Lumen topic](https://www.riscosopen.org/forum/forums/1/topics/20646), with a [GitHub release](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.45). Lumen is a photo library and non-destructive editor for RISC OS. The download, Lumen-0.0.45.zip, is about 25 MB and includes the user guide. The plug-ins are unchanged: LumenRaw 1.5, LumenWebP 1.0, LumenHEIF 1.3 and LumenLens 1.0.

- **Faster FITS pictures.** Lumen used to read a FITS file one row at a time: about 14,600 filing-system requests for a big colour stack, each one a trip across the network when the file is on a NAS. It now reads half a megabyte at a time, about 300 requests for the same picture. Youll gives the example of a 47 MB picture's thumbnail on a Pi 4's SD card, which drops from 8.5 seconds to 2.8.
- **Instant stretch changes.** Changing the stretch is now instant, and Amount and Black point no longer read the file again.
- **FITS in the scratch cache.** If you have chosen a scratch directory (Choices > Previews and scratch), Lumen now copies each FITS file there while reading it for its thumbnail on import, as it does for raw photos, and then reads the copy. For FITS files already in a library, the copy is made the first time each is opened in the Viewer.

Update in PackMan, or unzip the zip and copy !Lumen over the old copy; the library is kept. The release followed a report from Chris Terran, who had been importing FITS sessions from a NAS on a 4te2 and found it very slow. After trying 0.0.45 he reported making 84 previews in 104 seconds and 162 thumbnails in 92 seconds, with the scratch directory now being filled. Youll notes that the code, build scripts and documentation were written with Anthropic's Claude as a coding assistant.

## RISC OS on Linux

Posted on 2 December in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657). After Egon Rath reported that the mouse pointer was very jerky on a Raspberry Pi 5, Youll explained that on a Raspberry Pi the pointer had been drawn into the screen picture. It is now the display's own hardware cursor, and moves as soon as RISC OS moves it, as it already did under UTM. The change comes through Configure > Updates as package riscos-support 1.0.0094-1. Youll asked anyone for whom it still isn't smooth to say which monitor resolution they are using. On 3 December David Pitt reported that the pointer was smoother on a Raspberry Pi 4B at 1920x1200 and a Raspberry Pi 5 at 2560x1440.
