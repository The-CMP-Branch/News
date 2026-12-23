---
layout: post
title: "RISCOSbits Launches Multicore RPCEmu 2.0.0.74 Beta for RISC OS"
date: 2026-12-23 17:01:00 +0000
summary: "RISCOSbits has released a beta native RISC OS port of RPCEmu (v2.0.0.74) using Andrew Youll's MWC multicore module, supporting up to eight emulated Risc PC instances, dual-HDMI display via ScreenExt, and RISC OS 3.71 through 5.31."
tags: [software, emulation, rpcemu, multicore, release, risc-os-5]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20740"
source_name: "RISC OS Open Announcements Forum"
---

RISCOSbits has released a beta native RISC OS port of RPCEmu for the Raspberry Pi 4. Version 2.0.0.74 was announced on the RISC OS Open Announcements forum in [topic 20740](https://www.riscosopen.org/forum/forums/1/topics/20740) on 23 December 2026 at 12:20 UTC, after GitHub release `v2.0.0.74` appeared at 11:04 UTC the same day. An earlier `v2.0.0.72` release had been published at 00:11 UTC.

The port builds on the work of Sarah Walker, Peter Howkins, Matthew Howkins, and Andrew Timmins.

## Multicore operation

RPCEmu uses Andrew Youll's MWC (MultiWorkerCores) module so the emulator can run on separate processor cores while the host RISC OS desktop continues independently. Single-core operation remains available. Active cooling is recommended for multicore use.

## Multiple machines

A multiple-machine build supports up to eight separate RISC OS instances inside a single emulator. That is useful for development, compatibility testing, and running different OS versions side by side.

## Performance

The release aims for near-StrongARM speeds, measuring around a 100 MHz StrongARM CPU with much faster disc reads and writes. ROMark is not yet accurately measuring the enhancements. Version 2.0.0.74 improves ARM translation, guest timing, and HostFS handling, with optional MWC workers aiding background compilation and video conversion.

## Dual display

Integration with RISCOSbits's ScreenExt beta allows RPCEmu to run full screen on a second HDMI monitor while the native RISC OS desktop remains on the primary display.

## Tested OS compatibility

The port has been tested with RISC OS 3.71, RISC OS 4.02, RISC OS Adjust 4.39, and RISC OS 5.31. Users supply their own compatible ROM.

## Downloads and setup

Downloads:

- [GitHub repository](https://github.com/riscosbits/RPCEmu)
- [Binary zip](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.74/RPCEmu.zip)
- [Source zip](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.74/RPCEmu-source.zip)
- [Setup Guide PDF](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.74/RPCEmu-Setup-Guide.pdf)

Extract `RPCEmu.zip` on RISC OS to preserve filetypes. When updating, quit and replace `!Run` and `!RunImage` together while keeping `Machines`, `HostFS`, `Shared`, `Modules`, and `LastVM`. This is beta software, so it should not be relied on for critical work.

Source: [RISC OS Open Announcements, topic 20740](https://www.riscosopen.org/forum/forums/1/topics/20740)
