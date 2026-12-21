---
layout: post
title: "Experimental Acorn RiscPC Core for MiSTer FPGA Reaches v0.0.49"
date: 2026-12-21 07:50:00 +0000
summary: "Developer sidkidd64 has brought an experimental HPS/FPGA hybrid Acorn RiscPC core (Icebird Edition) for the original DE10-Nano MiSTer FPGA to v0.0.49, targeting StrongARM SA-110 compatibility and RISC OS 3.70."
tags: [hardware, fpga, riscpc, emulation, retro]
source_url: "https://github.com/sidkidd64/RiscPC_MiSTer"
source_name: "GitHub (sidkidd64/RiscPC_MiSTer)"
---

Developer [sidkidd64](https://github.com/sidkidd64) is building an experimental HPS/FPGA hybrid Acorn RiscPC implementation for the original DE10-Nano ([MiSTer FPGA](https://github.com/MiSTer-devel/Main_MiSTer)). The [RiscPC_MiSTer](https://github.com/sidkidd64/RiscPC_MiSTer) repository describes the work as Icebird Edition, "Built for the Demoscene".

The documented hardware and OS target is StrongARM SA-110 compatibility, 128 MiB RAM (optional 96 MiB), 2 MiB VRAM, IOMD and VIDC20, running RISC OS 3.70.

## v0.0.49

Rapid updates on 20–21 December 2026 brought the project to v0.0.49, committed on 21 December 2026 at 07:59 UTC as [RiscPC v0.0.49: pack and link ARM blocks, handle video DMA changes and buffer live sound](https://github.com/sidkidd64/RiscPC_MiSTer/commit/ddad0d4feb07ceb07ab120652932752e1e015230).

The README for that release lists faster ARM block translation: packing and linking ARM blocks on the Cortex-A9, with a 16,384-entry four-way tag cache and an 8 MiB code pool. It also handles video DMA mode changes and buffers live sound for demos.

## Earlier updates (v0.0.45 to v0.0.48)

The same 20–21 December stretch, from v0.0.45 through v0.0.48, added:

- Support for two ADFS images
- German keyboard mapping and lock LEDs
- Stereo SD0 audio
- UniBoot in Mode 28
- Launching from MiSTer Scripts (`RiscPC_Start` for the desktop, `RiscPC_Demos` for a second drive)
- Hot SA-110 block translation on the Cortex-A9

## Running it

After the FPGA test card, the HPS boots RISC OS 3.70 at 640×480 with 256 colours on the standard `!Boot` disc. Users supply their own `RISCOS.ROM` and ADFS images under `/media/fat/games/RiscPC/`. The release ZIP includes no ROM or third-party application archives.

Source, install notes and the version history are in the [sidkidd64/RiscPC_MiSTer](https://github.com/sidkidd64/RiscPC_MiSTer) GitHub repository.
