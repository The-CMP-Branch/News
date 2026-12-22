---
layout: post
title: "RISCOSbits Releases Pi4emu v0.1.2: Raspberry Pi 4 Emulator for Windows x64"
date: 2026-12-22 17:00:00 +0000
summary: "RISCOSbits has released Pi4emu v0.1.2, a Raspberry Pi 4 emulator for Windows x64 running modern RISC OS, featuring a control bridge for agentic AI development and automated testing."
tags: [software, emulation, release, ai]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20736"
source_name: "RISC OS Open Announcements"
---

On 22 December 2026, RISCOSbits announced Pi4emu v0.1.2 on the RISC OS Open Announcements forum in [topic 20736](https://www.riscosopen.org/forum/forums/1/topics/20736). The emulator runs modern versions of RISC OS by emulating a Raspberry Pi 4 on 64-bit Windows (x64) systems with an Intel or AMD processor, moving beyond classic Archimedes and RiscPC emulation.

It is based on the original emulation work of Alban Read, further developed and optimised. RISCOSbits acknowledges the QEMU Team, Alban Read, and Andrew Timmins.

The [GitHub repository](https://github.com/riscosbits/Pi4Emu) describes Pi4emu as including Pi 4 Studio, HostFS, HostNet, and Control Bridge. The Control Bridge is similar in concept to Andrew Timmins' bridge for RPCEmu. It enables agentic control of the emulated environment so that AI development agents can interact directly with RISC OS for development, debugging, and automated testing, rather than relying solely on cross-compilation and manual testing.

Downloads linked from the forum announcement are the [Windows x64 binary](https://github.com/riscosbits/Pi4Emu/releases/download/v0.1.2/Pi4Emu-v0.1.2-Windows-x64.zip) and the [source archive](https://github.com/riscosbits/Pi4Emu/archive/refs/tags/v0.1.2.zip). The project lives at [github.com/riscosbits/Pi4Emu](https://github.com/riscosbits/Pi4Emu).

In replies on the thread, RISCOSbits stated that Linux versions will follow in due course, and that they are not yet sure about the feasibility of Windows ARM64. David Gee and Chris Gransden noted that Andrew Timmins' RPCEmu Extended Edition has an ARM64 Windows build using MSYS2 with a recompiler; Gransden added that he believes it has not yet been officially released.
