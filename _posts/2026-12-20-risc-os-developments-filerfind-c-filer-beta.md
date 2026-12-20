---
layout: post
title: "RISC OS Developments Releases FilerFind and C Filer Beta for 32-bit RISC OS"
date: 2026-12-20 07:55:00 +0000
summary: "RISC OS Developments has released a beta of FilerFind and C Filer for 32-bit RISC OS, a back-port of RISC OS 10 Filer features under the RISC OS Renaissance project, followed the same evening by a bugfix update at the same download link."
tags: [software, release, filer, risc-os-5]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20728"
source_name: "RISC OS Open Announcements"
---

RISC OS Developments has released a new pair of modules, FilerFind and C Filer, for 32-bit RISC OS computers as part of the RISC OS Renaissance project. Installed together, they provide a new RISC OS Filer and supporting search facilities. The company posted the announcement on RISC OS Open Announcements on 19 December 2026 at 17:53 UTC, in the topic [FilerFind and C Filer beta release](https://www.riscosopen.org/forum/forums/1/topics/20728). Source code is supplied.

This site previously covered the [announcement of the RISC OS Renaissance project]({{ '/2026/10/17/risc-os-renaissance-project-announced/' | relative_url }}) on 17 October 2026.

The work is essentially a back-port of features from RISC OS 10, disconnected from RISC OS 10-specific components such as the additional toolbox modules and graphics stack.

## Features

The announcement lists:

- Press F4 (or use menus or the toolbar) to open FilerFind
- A new Configuration plugin allowing control over many aspects
- Keyboard navigation of the Filer (arrow keys and Return; Backspace to go back up a folder)
- Type-to-jump filtering: press a key to jump to that point in the Filer display and keep typing to refine
- Thumbnail display mode and flexible auto-thumbnail view switching when opening folders of images
- Coloured folders
- An optional toolbar with a range of functionality, including a Favourites system for accessing common locations
- An optional treeview sidebar
- Optional retention of window size/position and retention of layouts when opening new folders

## Installation

Download the archive from [riscosdev.com/filerfind](https://www.riscosdev.com/filerfind), open the zip, run `!Filer32Install`, click Install (or Uninstall to revert), then click Reboot to activate.

## Testing and holiday availability

RISC OS Developments noted that while the RISC OS 10 Filer has seen extensive testing, this 32-bit back-port had less testing than hoped due to extensive flu and ill health during much of December. Users can use the Uninstall button if they run into issues, and are invited to report bugs. Availability will be limited until around 6 January 2027, with fixes planned after Christmas.

## Same-evening bugfix update

Later the same evening, at 23:12 UTC, Andrew Rawnsley posted in the [same thread](https://www.riscosopen.org/forum/forums/1/topics/20728/posts/168881) that an updated archive had been uploaded to the same download link, fixing a few bugs found after the initial release:

- Tweaks to window sizes when combined with layout inheritance (especially when opening zip archives with SparkFS)
- Fixes for a couple of potential `msgtrans` crashes
- Restored the ability to add Filer items to the iconbar as TinyDirs, which had gone missing in the initial build
