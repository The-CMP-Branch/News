---
layout: post
title: "Andrew Youll round-up: RISC OS on Linux 1.0.0097 and SolveSpace 3.3 test build 7"
date: 2026-12-10 07:55:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 7 December 2026: RISC OS on Linux riscos-support 1.0.0096-1 and 1.0.0097-1 keep the pointer visible on the Windows Dev Kit 2023 and let PS4 controllers work with USBJoystick, and SolveSpace 3.3 test build 7 can open FreeCAD .FCStd documents."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1"
source_name: "RISC OS Open Announcements"
image: /assets/images/solvespace-fcstd-pde.png
image_alt: "FreeCAD's Part Design example rebuilt in SolveSpace on a Raspberry Pi 4, with a hexagon dimension changed from 6 to 9 mm"
---

This is a combined round-up of Andrew Youll's updates from 7 December 2026, grouped by project. Both announcements were posted in the RISC OS Open Announcements forum. It follows this site's [round-up of 5 December]({{ '/2026/12/07/andrew-youll-round-up-solvespace-curaslice-mesa-rol/' | relative_url }}).

## RISC OS on Linux

Posted on 7 December in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657). Package riscos-support 1.0.0097-1 brings two fixes, both from Chris Gransden's reports on the Windows Dev Kit 2023.

- **The pointer stays visible** (1.0.0096-1). Since the pointer became the display's own cursor, on the Dev Kit it could go behind the desktop: after quitting a game it vanished until a restart (the mouse still worked), and while a video played in Reel it showed only inside Reel's window. The cursor now stays above everything. The Raspberry Pi and VMs were not affected.
- **PlayStation 4 controllers work with USBJoystick** (1.0.0097-1). A game controller is handed to RISC OS so that USB joystick drivers can use it, but a PS4 pad is also a USB sound card (for its headset socket), and that part stayed with Linux, so the pad was never handed over: it showed in `*USBDevices` but not in `*USBJoystick_List`. A controller is now RISC OS's whole, as on RISC OS itself. If a pad is not listed straight after plugging it in, `*RMReInit USBJoystick`.

Install it with Configure > Updates > Install updates, then restart. Youll says the pointer fix is confirmed on the Dev Kit; the controller fix has not yet been tried with a real PS4 pad, so reports are welcome.

## SolveSpace

Posted on 7 December in [SolveSpace and CuraSlice: 3D CAD and a 3D-printing slicer for RISC OS (test builds)](https://www.riscosopen.org/forum/forums/1/topics/20694), with a GitHub release for [SolveSpace 3.3 test build 7](https://github.com/adyoull/riscos-solvespace/releases/tag/v3.3-riscos1-test7). CuraSlice is unchanged (test build 6).

A FreeCAD document (the `/FCStd` file FreeCAD saves) can now be opened, and the part is built again in SolveSpace the way FreeCAD built it: sketch by sketch, feature by feature, with FreeCAD's lengths and angles as dimensions that can be changed.

- **FreeCAD documents.** Drag a `part/FCStd` file onto the drawing window, or use File > Import, with a new, empty sketch open.
- **Sketches and features.** Sketches come in with their constraints, construction lines too. Pads and pockets, revolutions and grooves, polar and linear patterns and mirrored features become SolveSpace groups. A document with several Bodies builds each of them.
- **What SolveSpace cannot make.** Fillets, chamfers, holes, helices and "up to a face" pockets are not things SolveSpace can make. At those the part becomes FreeCAD's own saved shape, and the features after them are built on it. A message at the end says where that was done, and why. A change to a feature before one that came from FreeCAD does not reach past it.
- **Cutting.** SolveSpace's own cutting of curved surfaces is more reliable: on the five FreeCAD parts tried first, the features that had to fall back went from 13 to 1.
- **User guide.** There is a new chapter, "FreeCAD documents".

[![FreeCAD's Part Design example rebuilt in SolveSpace on a Raspberry Pi 4, with a hexagon dimension changed from 6 to 9 mm]({{ '/assets/images/solvespace-fcstd-pde.png' | relative_url }}){: width="1134" height="632" loading="lazy"}]({{ '/assets/images/solvespace-fcstd-pde.png' | relative_url }})

*On a Pi 4: FreeCAD's Part Design example rebuilt in SolveSpace, with its hexagon changed from 6 to 9 mm. Screenshot: Andrew Youll, SolveSpace 3.3 test build 7 for RISC OS.*

The download is SolveSpace-3.3-riscos1-test7.zip, with its user guide. SolveSpace still needs `!SharedLibs` and `!MesaLibs` (20.3.5-24 or later) in `!Boot.Resources`, as test builds 5 and 6 did. Youll tested six FreeCAD documents on a Pi 4, dragged in from the Filer, and changing a dimension; not tried yet are a pattern of pads, lofts and sweeps, and software rendering. These remain test builds.
