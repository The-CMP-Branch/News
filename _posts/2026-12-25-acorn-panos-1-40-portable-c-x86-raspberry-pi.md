---
layout: post
title: "Open-Source Reimplementation of Acorn's Panos 1.40 Boots on x86 and Raspberry Pi"
date: 2026-12-25 08:00:00 +0000
summary: "A portable C reimplementation of Acorn's Panos 1.40 — the 1980s operating system for the BBC Micro's 32016 second processor and Cambridge Workstation — has been released on GitHub with x86 QEMU and experimental Raspberry Pi 1/Zero/2/3 builds, plus native code output from Acorn's C and Pascal compilers."
tags: [acorn, history, open-source, release, raspberry-pi, emulation]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20743"
source_name: "RISC OS Open Announcements"
---

On 24 December 2026 at 21:46 UTC, Daniel J posted on the RISC OS Open Announcements forum under the heading "A Christmas present!", linking to [drdpj/panos](https://github.com/drdpj/panos) on GitHub. The poster described the work as created with the help of an LLM.

## What it is

The repository is a portable C reimplementation of Acorn's Panos 1.40, the 1980s operating system for the BBC Micro's 32016 second processor and the Cambridge Workstation. It is derived from Acorn's 1.40 binary, with reference to version 0.12 source, and checked against recorded tests of Acorn's original code. It boots standalone, with no host operating system.

The latest GitHub release is [`v1.2`](https://github.com/drdpj/panos/releases/tag/v1.2), published on 24 December 2026, following `v1.0`, `v1.0.1` and `v1.1.1` the same day. The [releases page](https://github.com/drdpj/panos/releases) offers `panos-x86.zip`, `panos-raspberry-pi.zip` and `SHA256SUMS.txt`.

## What works

Nearly all of Panos is reported to work. Acorn's own programs — Edit, the compilers, assembler, linker, Lisp and utilities — run via a 32016 interpreter. BBC Micro I/O is supported: keyboard, all eight screen modes, sound, printer and serial port. Discs can be ADFS (old map) or FAT12, FAT16 and FAT32.

A non-original extension, `pc:native`, lets Acorn's C and Pascal compilers target native x86, 32-bit ARM and AArch64 code. Release `v1.2` adds Pascal module compilation and importing some Panos procedures.

## Known limits

The project has only been tested in QEMU so far. It has not yet been tested on real PC hardware or a real Raspberry Pi. The Raspberry Pi build targets the Pi 1, Zero, 2 and 3 — not the Pi 4 or 5 — and needs Raspberry Pi firmware files (`bootcode.bin`, `start.elf` and `fixup.dat`) on a FAT32 SD card.

Hardware-specific items still missing include Econet printers, the Master clock, DFS disc extensions, the Debug stack procedure list, and the Pi printer port and clock.

## Licensing

According to the repository's `NOTICE.md`, newly written code is MIT-licensed. Acorn's design, names, messages, MOS 1.20 character shapes, `!PError` and derived parts belong to their respective rights holders. The project states that it claims no ownership and grants no licence over third-party or Acorn material.

The source is on GitHub at [drdpj/panos](https://github.com/drdpj/panos), with binaries on the [releases page](https://github.com/drdpj/panos/releases).

Sources: [RISC OS Open Announcements, topic 20743](https://www.riscosopen.org/forum/forums/1/topics/20743); [GitHub drdpj/panos](https://github.com/drdpj/panos); [GitHub releases](https://github.com/drdpj/panos/releases).
