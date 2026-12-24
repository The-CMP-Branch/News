---
layout: post
title: "RISCOSbits Releases Pi4Emu v0.1.4 with Major CPU Speedup and Linux, Windows ARM64 and CM5 Builds"
date: 2026-12-24 17:05:00 +0000
summary: "RISCOSbits has shipped Pi4Emu v0.1.4, delivering a major Windows x64 ARM emulation speedup, full-screen support, configurable networking, tested Linux x64 packages, and experimental builds for Windows on ARM and Raspberry Pi CM5."
tags: [software, emulation, release, linux, windows, raspberry-pi]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20736"
source_name: "RISC OS Open Announcements Forum"
---

RISCOSbits has shipped Pi4Emu v0.1.4, a major update two days after [v0.1.2]({{ '/2026/12/22/riscosbits-pi4emu-v0-1-2-windows-x64/' | relative_url }}), which was Windows x64 only. The new release brings a major ARM emulation speedup and first Linux, Windows ARM64, and Raspberry Pi Compute Module 5 builds. GitHub published [release `v0.1.4`](https://github.com/riscosbits/Pi4Emu/releases/tag/v0.1.4) at 11:13 UTC on 24 December 2026. RISCOSbits announced it on the RISC OS Open Announcements forum in [topic 20736](https://www.riscosopen.org/forum/forums/1/topics/20736) at 11:16 UTC (post 169064).

## Headline speedup

The GitHub release notes headline "a five fold speed increase" in ARM emulation on Windows x64 at 1920×1080, plus improved filesystem and general emulation efficiency.

According to the accompanying [`Performance.md`](https://github.com/riscosbits/Pi4Emu/releases/download/v0.1.4/Performance.md), the CPU 04 optimisation avoids repeatedly re-checking translated code when ARM programs write to known data bytes that share a 64-byte region with instructions. Correctness checks are preserved. The executable contains no benchmark detection, and guest clocks are unchanged.

## RISCOSmark figures on the development PC

The figures below are from `Performance.md`. Tests used unmodified RISCOSmark 2.04 on an Intel Core i3-4130T at 2.90 GHz, RISC OS 5.31, 4 GB RAM, 1920×1080 at 32 bpp, 30 Hz, Direct3D, sound, HostNet, and Control Bridge. Processor percentages are against 177,868 on a 202 MHz StrongARM RiscPC.

- Processor (full suite): 120,890 (67%) → 503,695 (283%), **4.17×**. A separate five-run median was 115,495 (65%) → 505,831 (284%).
- Memory: 7,635 → 8,918 (+16.8%)
- Rectangle copy: 5,998 → 6,567 (+9.5%)
- Icon plotting: 14,409 → 13,382 (-7.1%). A separate five-run median fell 8.0% (15,939 → 14,671); the cause remains open.
- Draw path: 4,687 → 8,825 (+88.3%)
- Draw fill: 1,126 → 1,570 (+39.4%)
- HD read (KB/s, cached guest data): 575,873 → 648,871 (+12.7%)
- HD write (KB/s, cached guest data): 321,254 → 353,380 (+10.0%)
- FS read: 708 → 1,106 (+56.2%)
- FS write: 884 → 1,046 (+18.3%)

Two diskless memory-heavy loops improved **5.17×** and **4.66×**, while ordinary calls and stack operations were about 1% and 3% slower. The 8,980-byte ARM correctness test passed identically on both engines.

The author notes that a single pass on one development PC does not establish a general desktop speedup.

## Windows full-screen and networking

Windows full-screen mode is available with **Ctrl+Alt+F**, **Alt+Enter**, and an on-screen exit button.

Networking support no longer includes an erroneously pre-configured DNS address, so users can set their own. The release includes [`Pi4Emu-v0.1.4-Windows-Networking.pdf`](https://github.com/riscosbits/Pi4Emu/releases/download/v0.1.4/Pi4Emu-v0.1.4-Windows-Networking.pdf).

## Platform builds

Status is taken from [`Builds.md`](https://github.com/riscosbits/Pi4Emu/releases/download/v0.1.4/Builds.md) and [`CM5.md`](https://github.com/riscosbits/Pi4Emu/releases/download/v0.1.4/CM5.md):

- **Windows x64** full zip and the v0.1.3-to-v0.1.4 update zip — Tested
- **Linux x64 DEB** — Tested from the extracted package on Ubuntu 24.04 under WSL2; untested on Debian 13, Linux Mint 22, and Ubuntu 26.04
- **Linux x64 portable** (`.tar.gz`) — Engine tested on Ubuntu 24.04 under WSL2
- **Linux x64 RPM** — Experimental, runtime untested (Fedora x86-64)
- **Raspberry Pi Compute Module 5 ARM64 DEB** (plus `CM5-kit.zip`) — Experimental, emulation only; physical CM5 hardware testing is still needed (64-bit Raspberry Pi OS Trixie). `CM5.md` notes that users supply original `RISCOSPi.5.30.zip` or a clean 2 GiB `card.img`; the package includes a RISC OS 5.31 ROM and a writable SD layer
- **Windows ARM64** (`.zip`) — Experimental, runtime untested

RISCOSbits asks anyone able to test the untested or experimental builds to send feedback.

Existing v0.1.3 Windows x64 users can apply [`Pi4Emu-v0.1.4-Windows-x64-Update.zip`](https://github.com/riscosbits/Pi4Emu/releases/download/v0.1.4/Pi4Emu-v0.1.4-Windows-x64-Update.zip): back up first, then replace only `Pi4-Studio\qemu-system-aarch64.exe`.

The project lives at [github.com/riscosbits/Pi4Emu](https://github.com/riscosbits/Pi4Emu).

Sources: [RISC OS Open Announcements, topic 20736](https://www.riscosopen.org/forum/forums/1/topics/20736); [GitHub release `v0.1.4`](https://github.com/riscosbits/Pi4Emu/releases/tag/v0.1.4).
