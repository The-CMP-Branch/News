---
layout: post
title: "Archicast Adds Experimental RISC OS 3.71 Support on the Sega Dreamcast"
date: 2026-11-30 07:55:00 +0000
summary: "Richard Stokes's Archicast, which recompiles Acorn's ROM to run RISC OS natively on the Dreamcast, now boots RISC OS 3.71 too: to the desktop in about 35 seconds on a real console, with 16- and 32-bit colour and 16-bit sound. It is still a proof of concept."
tags: [software, emulation, hardware]
source_url: "https://github.com/richstokes/Archicast"
source_name: "GitHub"
image: /assets/images/archicast-riscos371-flycast.png
image_alt: "RISC OS 3.71 running under Archicast in the Flycast emulator, with !Ping getting replies and !Web behind it"
---

Richard Stokes's [Archicast](https://github.com/richstokes/Archicast), which this site [first covered on 8 November]({{ '/2026/11/08/archicast-risc-os-dreamcast/' | relative_url }}) running RISC OS 3.11 on the Sega Dreamcast, now runs RISC OS 3.71 as well. The project's description on GitHub now reads "RISC OS 3.11 and 3.71 running natively on the Sega Dreamcast".

As before, RISC OS is not emulated and there is no JIT. Archicast recompiles Acorn's ARM ROM code ahead of time into C and then into the Dreamcast's SH-4 code; software without a recompiled block falls back to a built-in ARM interpreter.

[![RISC OS 3.71 running under Archicast in the Flycast emulator, with !Ping getting replies and !Web behind it]({{ '/assets/images/archicast-riscos371-flycast.png' | relative_url }}){: width="1198" height="798" loading="lazy"}]({{ '/assets/images/archicast-riscos371-flycast.png' | relative_url }})

*RISC OS 3.71 in the Flycast emulator. Image: Richard Stokes / [Archicast on GitHub](https://github.com/richstokes/Archicast).*

## How it got here

The repository's commit history shows the work moving quickly. On 20 November Stokes booted RISC OS 3.70 to the desktop in his host test harness, recompiled the RISC OS 3.7 ROMs with Archicast's shared recompiler, and built a Dreamcast version that passed its self test. A commit on 26 November records RISC OS 3.71's first runs on a real Dreamcast. On 30 November he added 16- and 32-bit colour, 16-bit sound and a shim so that Archimedes games which program the old VIDC1 video chip work on RISC OS 3.71's newer one.

## What works

According to the [README](https://github.com/richstokes/Archicast#risc-os-371-experiment), RISC OS 3.71 boots to the desktop in Flycast in about 27 seconds, and on a real Dreamcast under dcload in about 35 seconds, where it read an SD card and pinged the gateway. Stokes describes it as "still a PoC": five scripted console runs, which wrote to the SD card and drew in 16- and 32-bit colour, but nothing yet operated by hand.

- **Hard disc**: an SD card appears as ADFS `:4`, as on 3.11, with the project's software archive mounted beside it.
- **Network**: comes up by itself with a Broadband Adapter.
- **Apps**: all ten bundled applications are in the Apps folder, with Lander and Tertis running as native code as on 3.11. On real hardware only Ping has been tried so far.
- **Colours**: 32 thousand colours at 640×480 and 16 million colours up to 640×352, chosen from the Display Manager.
- **Sound**: 8-bit, or 16-bit stereo after `*Configure SoundSystem 16bit` and a reset.
- **Games**: Lemmings, Gods and Pac-Mania run.
- **Not there yet**: the floppy drive.

RISC OS 3.7 only ran on the Risc PC, so Archicast gives it its own machine layer; the recompiler, interpreter, network stack, bundled applications and other parts are shared with the 3.11 build. The README still leads with RISC OS 3.11, noting that 3.71 "has had much less time on real hardware".

As with 3.11, Acorn's RISC OS ROM is not part of the repository. Source, build notes and architecture documentation are in the [Archicast GitHub repository](https://github.com/richstokes/Archicast).
