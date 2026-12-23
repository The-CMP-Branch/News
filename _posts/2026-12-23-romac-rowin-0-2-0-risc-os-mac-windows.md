---
layout: post
title: "RoMac and RoWin 0.2.0 Run RISC OS on Linux Natively on Mac and Windows"
date: 2026-12-23 17:04:00 +0000
summary: "David Sharp has released RoMac and RoWin 0.2.0, free open-source apps that run Andrew Youll's RISC OS on Linux natively on Apple Silicon Macs and x86-64 Windows PCs via the Tarmac ARM emulator—with no ROMs to find and GPU-accelerated RISC3D."
tags: [software, emulation, macos, windows, risc-os-5, release, open-source]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20741"
source_name: "RISC OS Open Announcements Forum"
image: /assets/images/romac-rowin-windows-11.jpg
image_alt: "RoWin running on Windows 11 with Quake III, Iris, RiSH running PowerShell, and RISC3D on an RTX 5070 Ti"
---

David Sharp has released RoMac and RoWin 0.2.0, free open-source apps that run Andrew Youll's RISC OS on Linux natively on Apple Silicon Macs and x86-64 Windows PCs. The first public release appeared on 23 December 2026, announced on the RISC OS Open Announcements forum in [topic 20741](https://www.riscosopen.org/forum/forums/1/topics/20741) at 16:50 UTC and on Sharp's [RoMac and RoWin page](https://davidsharp.com/romac-rowin).

RoMac and RoWin are Sharp's own separate products. They are not part of Andrew Youll's RISC OS on Linux and are not supported by Andrew. They run RISC OS on Linux unchanged and with Andrew's blessing, building on Timothy Baldwin's Linux port and RISC OS Open's sources. Bug reports and questions should go to David Sharp via Help → Report a Problem…, GitHub issues, or the contact form.

## How it works

No Risc PC or Raspberry Pi hardware is emulated — there is no IOMD or VIDC. RISC OS requests go straight to macOS or Windows. ARM instructions are run by Tarmac, Sharp's dynamic-recompiling ARM emulator, originally developed 25 years ago for Red Squirrel and later used in BeebEm. The dynamic recompiler was built out with Claude, Anthropic's AI model. Full Tarmac source code, other supported processors, tooling, and a roadmap will follow in the new year under a permissive open-source licence.

[![RoWin running on Windows 11 with Quake III, Iris, RiSH running PowerShell, and RISC3D on an RTX 5070 Ti]({{ '/assets/images/romac-rowin-windows-11.jpg' | relative_url }}){: width="2080" height="1534" loading="lazy"}]({{ '/assets/images/romac-rowin-windows-11.jpg' | relative_url }})

*RoWin running on Windows 11 with Quake III, Iris, RiSH running PowerShell, and RISC3D on an RTX 5070 Ti. Image: [David Sharp](https://davidsharp.com/romac-rowin).*

## Downloads and requirements

The RISC OS 5 ROM image, HardDisc4, and support modules are included in the download. There are no ROMs or disc images to source, and the guest is online immediately over host Wi-Fi or Ethernet.

- **RoMac:** Apple Silicon Mac (M1 or later), macOS 13 or later (`RoMac-0.2.0-mac-arm64.zip`, 50 MB)
- **RoWin:** x86-64 PC (Intel or AMD), Windows 10 (1803+) or 11 (`RoWin-0.2.0-windows-x86_64.zip`, 48 MB)

Neither app is signed with a paid certificate yet, so macOS or Windows prompts once on first open. Instructions are on [davidsharp.com/romac-rowin](https://davidsharp.com/romac-rowin). Sharp notes that Windows on ARM is feasible and welcomes early alpha testers.

## Features

- Bidirectional drag-and-drop and copy/paste, preserving RISC OS filetypes; copied images paste as sprites or PNGs
- Host home folder, cloud drives (iCloud, OneDrive, Google Drive, Dropbox), USB sticks, SD cards, and network shares in Filer
- Direct reading and writing of RISC OS-formatted Pi SD cards, USB sticks, and disc images (new in 0.2.0, tested most on Mac)
- Extended Filer menu (Option/Alt + Menu)
- Resizable Retina/high-DPI-aware window and full screen
- Self-updating apps, and tested RISC OS on Linux updates via `!Configure` → Updates; `!PackMan` works as usual
- **RiSH** terminal (zsh, PowerShell, Command Prompt) inside a RISC OS window, plus `*macOS` and `*Windows` host commands
- 3D acceleration via RISC3D on Apple Silicon GPU or PC graphics card (tested on NVIDIA)

## Published benchmarks

Figures below are from [davidsharp.com/romac-rowin](https://davidsharp.com/romac-rowin). Desktop startup is 3 seconds on RoMac.

!ROBench compared with Raspberry Pi 4 RISC OS 5.30:

- CoreMark-style integer: 14,800 (RoMac M3 Pro) / 10,600 (RoWin Ryzen 7 9800X3D) / 8,160 (Pi 4)
- STREAM-style memory copy: 14.3 / 8.4 / 3.2 GB/s
- Floating point Whetstone: 3,780 / 2,040 (noted slower on RoWin for now) / 2,470 MWIPS

!iPerf3 on 10 Gbps Ethernet measured 9.2–9.4 Gbps between RoMac and RoWin, against 0.91 Gbps on a Pi 4 (1 Gbps).

Game timedemos via RISC3D in a window:

- Quake II q2demo1 (640×480): 465–494 fps (RoMac M3 Pro) / 305 (RoWin RTX 5070 Ti) / 249 (Pi 4)
- Doom 3 demo1 (800×600, shadows on): 54.5 / 52.6 / 27.1 fps
- Quake 4 Air Defense (800×600): 52.2 / 49.7 / 33.0 fps

This site previously noted RoMac in coverage of Sharp's [Mupen64Plus RISC OS port]({{ '/2026/11/29/mupen64plus-n64-emulator-risc-os/' | relative_url }}).

Sources: [RISC OS Open Announcements, topic 20741](https://www.riscosopen.org/forum/forums/1/topics/20741); [davidsharp.com/romac-rowin](https://davidsharp.com/romac-rowin).
