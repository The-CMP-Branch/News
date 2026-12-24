---
layout: post
title: "RISCOSbits Updates RPCEmu to 2.0.0.98 with ROM Installer, ISO Support and Live Inspector"
date: 2026-12-24 17:00:00 +0000
summary: "RISCOSbits has released RPCEmu 2.0.0.98 for RISC OS on Raspberry Pi 4, adding an automatic RISC OS 5 ROM and HardDisc4 installer, ISO CD mounting, persistent HostFS naming, a live machine inspector, and major ARM-to-ARM optimisation contributions from Andrew Youll."
tags: [software, emulation, rpcemu, multicore, release, risc-os-5]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20740"
source_name: "RISC OS Open Announcements Forum"
image: /assets/images/rpcemu-choices.png
image_alt: "RPCEmu Choices window on a RISC OS Pi desktop, showing machine, HostFS, ROM, processor and display settings"
---

RISCOSbits has released RPCEmu 2.0.0.98 for RISC OS on Raspberry Pi 4, a substantial feature release following this site's [coverage of the v2.0.0.74 beta]({{ '/2026/12/23/riscosbits-rpcemu-2-0-0-74-multicore-risc-os/' | relative_url }}) yesterday. GitHub published [release `v2.0.0.98`](https://github.com/riscosbits/RPCEmu/releases/tag/v2.0.0.98) at 10:00 UTC on 24 December 2026, with a setup-guide update at 14:58 UTC. RISCOSbits announced it on the RISC OS Open Announcements forum in [topic 20740](https://www.riscosopen.org/forum/forums/1/topics/20740) at 10:07 UTC (post 169063).

[![RPCEmu Choices window on a RISC OS Pi desktop, showing machine, HostFS, ROM, processor and display settings]({{ '/assets/images/rpcemu-choices.png' | relative_url }}){: width="800" height="600" loading="lazy"}]({{ '/assets/images/rpcemu-choices.png' | relative_url }})

*RPCEmu's Choices window on RISC OS Pi, with machine, HostFS, ROM, processor and display settings. Image: [RISCOSbits](https://github.com/riscosbits/RPCEmu) via the RPCEmu GitHub repository.*

## Built-in RISC OS 5 installer

Choices can now automatically download and install a stable or development RISC OS 5 ROM, and optionally HardDisc4, into HostFS. Users who prefer to supply their own ROM can still do so.

## ISO and CD-ROM support

ISO data CD images can be mounted, swapped, and ejected. Each machine can have its own CD-ROM drive configuration.

## HostFS improvements

HostFS disc names are now persistent and user-definable, work credited to David Ramsden. Free space is reported on both HostFS and Shared drives. File transfer performance is improved, HostFS shutdown errors and free-space/crash issues are fixed, and compatibility with large host storage devices is better.

## Live machine inspector

An iconbar inspector shows live ARM registers, CPU activity, performance statistics, and file and network traffic, intended for debugging.

## Performance and optimisation

The release substantially expands ARM-to-ARM dynamic recompilation, including Native trial ARM translation, and improves 26-bit and 32-bit ARM instruction handling. Memory access and repeated memory writes are faster, CPU cache management and timer performance are improved, and multicore scheduling is optimised with reduced worker overheads. Sprite and masked-sprite plotting, icon plotting, rectangle copying, Draw Path and Draw Fill are accelerated, and NEON graphics acceleration is extended.

Andrew Youll is credited for the ARM translator and for arithmetic, timing, and optimisation contributions.

In the forum announcement, RISCOSbits says all measures "now far exceed StrongARM speeds". The repository's [`BENCHMARKS.md`](https://github.com/riscosbits/RPCEmu/blob/v2.0.0.98/BENCHMARKS.md) records emulated-host tests inside Pi4-Studio and notes explicitly that physical Raspberry Pi 4 throughput, responsiveness, and temperatures remain unmeasured.

## Downloads

GitHub release assets:

- [`RPCEmu.zip`](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.98/RPCEmu.zip) (946 KB)
- [`RPCEmu-source.zip`](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.98/RPCEmu-source.zip) (1,002 KB)
- [`RPCEmu-Setup-Guide.pdf`](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.98/RPCEmu-Setup-Guide.pdf) (72 KB)
- [`RPCEmu-Best-Performance-Guide.pdf`](https://github.com/riscosbits/RPCEmu/releases/download/v2.0.0.98/RPCEmu-Best-Performance-Guide.pdf) (49 KB)

The project lives at [github.com/riscosbits/RPCEmu](https://github.com/riscosbits/RPCEmu).

Sources: [RISC OS Open Announcements, topic 20740](https://www.riscosopen.org/forum/forums/1/topics/20740); [GitHub release `v2.0.0.98`](https://github.com/riscosbits/RPCEmu/releases/tag/v2.0.0.98).
