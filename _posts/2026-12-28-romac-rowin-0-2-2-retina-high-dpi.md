---
layout: post
title: "RoMac and RoWin 0.2.2 bring Retina-quality high-DPI display to RISC OS"
date: 2026-12-28 17:01:00 +0000
summary: "David Sharp has released RoMac and RoWin 0.2.2, adding a high-DPI Retina display so RISC OS can use every pixel of a Retina Mac or 4K-class PC screen, plus selectable icon-bar drives and lower idle energy use."
tags: [software, emulation, macos, windows, risc-os-5, release]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20748"
source_name: "RISC OS Open Announcements"
image: /assets/images/romac-rowin-hires-window.jpg
image_alt: "High-resolution RISC OS on RoMac, with Ovation Pro, Draw graphics and sharp serif text reading Retina RISC OS looking sharp at 2X DPI"
---

David Sharp has released RoMac and RoWin 0.2.2, adding a high-DPI “Retina” display on high-resolution monitors. He announced it on RISC OS Open Announcements in [topic 20748](https://www.riscosopen.org/forum/forums/1/topics/20748) on 27 December 2026 at 17:28 UTC. His [RoMac and RoWin page](https://davidsharp.com/romac-rowin/) gives the version as “Version 0.2.2 · 27 December 2026”.

This site covered the first public release in [RoMac and RoWin 0.2.0]({{ '/2026/12/23/romac-rowin-0-2-0-risc-os-mac-windows/' | relative_url }}). Sharp notes that he will not routinely start a new announcement post for a version update, but this one felt worth calling out.

The forum post quotes Andrew Hodgkinson: “Finally see RISC OS running as we imagined it might way back at Acorn in the 1990s…”. Sharp writes that v0.2.2 offers the high dots-per-inch display that has been common on Macs, phones and Windows, recently requested by Andrew.

[![High-resolution RISC OS on RoMac, with Ovation Pro, Draw graphics and sharp serif text reading Retina RISC OS looking sharp at 2X DPI]({{ '/assets/images/romac-rowin-hires-window.jpg' | relative_url }}){: width="1600" height="1312" loading="lazy"}]({{ '/assets/images/romac-rowin-hires-window.jpg' | relative_url }})

*High-resolution close-up of RISC OS on RoMac, with Ovation Pro, Draw and sharp text. Image: [David Sharp / davidsharp.com](https://davidsharp.com/romac-rowin/).*

## High-DPI display

The developer page says RISC OS can now use every pixel of a Retina Mac or a 4K-class PC screen. The desktop stays the same size, and its text is much sharper. The mode is on from the start on those screens, and it can be turned off in the Settings menu.

Sharp says a high-resolution monitor is needed — for example 1600×1200 to view an 800×600 display — and that the smaller the pixels, the better. Pretty much any recent MacBook screen offers it, and it works well on Windows if Display settings Scale is set to 200%.

In the forum thread, David Pitt wrote that RoMac updated itself to 0.2.2 and that the retina display is superb with EX0 EY0 modes.

## Other changes in 0.2.2

Much of the release, Sharp writes, comes from what people asked for after the first one:

- **Drive icons.** The Network/Drive icons on the icon bar are now selectable in the settings menu. On the developer page that is Settings → Drives on the Icon Bar: untick drives that should not appear. RoMac and RoWin remember the choice, and can hide new drives until asked for. Pitt also noted a menu to hide excess USB volumes.
- **Energy use.** The apps are more energy efficient when not in use or sat at the passive desktop. They stop drawing when the window cannot be seen, and do less while the desktop is still, so they use less of the processor and battery. RISC OS and running programs continue as normal.

Older versions should offer to update automatically. The apps also check for a new version a few seconds after they start.

## Windows on Arm

The developer page lists an experimental RoWin 0.2.2 for Windows on Arm (`RoWin-0.2.2-windows-arm64.zip`), for Arm64 Windows 11 PCs such as Snapdragon X. Sharp says it has so far been tested only in a virtual machine, not on a real Arm PC.

Downloads remain on [davidsharp.com/romac-rowin](https://davidsharp.com/romac-rowin/): `RoMac-0.2.2-mac-arm64.zip` (50 MB) for Apple Silicon Macs on macOS 13 or later, and `RoWin-0.2.2-windows-x86_64.zip` (48 MB) for x86-64 Windows 10 (1803+) or 11.

Sources: [RISC OS Open Announcements, topic 20748](https://www.riscosopen.org/forum/forums/1/topics/20748); [davidsharp.com/romac-rowin](https://davidsharp.com/romac-rowin/).
