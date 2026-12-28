---
layout: post
title: "Acorn Archimedes A3000 emulation arrives on the RP2350 Pimoroni Presto"
date: 2026-12-28 17:06:00 +0000
summary: "The RP2350 8-bit Retro project turns a Pimoroni Presto into a BBC Micro, BBC Master, Commodore 64, ZX Spectrum or Acorn Archimedes A3000; the A3000 joined in v0.9.12, and v0.9.17 is now current."
tags: [software, emulation, hardware, archimedes, retro]
source_url: "https://stardot.org.uk/forums/viewtopic.php?t=34235"
source_name: "StarDot"
image: /assets/images/a3000-presto-hd4-demos.png
image_alt: "RISC OS showing the Demos folder on drive 4, with Apps, a floppy and HardDisk4 on the icon bar"
---

On 25 December 2026 at 09:03, StarDot user anightin posted [[AI] An Archimedes A3000 on the RP2350](https://stardot.org.uk/forums/viewtopic.php?t=34235). The thread title is tagged `[AI]`. anightin wrote that this was a first major project while learning to use Codex, inspired by 8bitkick's BBC Micro port to the Pimoroni Presto, and linked to the GitHub project [andriodious/rp2350-8-bit-retro](https://github.com/andriodious/rp2350-8-bit-retro) (default branch `retro-platform`).

The repository is a fork of [8bitkick/rp2350-bbc-micro](https://github.com/8bitkick/rp2350-bbc-micro) and is licensed GPL-3.0. The README retains that project's Git history, source notices and licences, and credits Andy Nightingale with the touchscreen selector and support for the Commodore 64 and ZX Spectrum 48K. It says the Acorn A3000 came later.

## Five machines on one Presto

[RP2350 8-bit Retro](https://github.com/andriodious/rp2350-8-bit-retro) turns a [Pimoroni Presto](https://shop.pimoroni.com/products/presto) into a BBC Micro Model B, BBC Master 128, Commodore 64, ZX Spectrum or Acorn Archimedes A3000. One download installs all five emulators. It runs one computer at a time; the Presto remembers the choice.

The A3000 joined in [v0.9.12](https://github.com/andriodious/rp2350-8-bit-retro/releases/tag/v0.9.12) (“Acorn Archimedes A3000 joins Presto”), published on 19 December 2026 at 04:31 UTC. [v0.9.13](https://github.com/andriodious/rp2350-8-bit-retro/releases/tag/v0.9.13) (“A3000 Christmas release for Pimoroni Presto”) followed on 20 December 2026 at 22:47 UTC. The current firmware is [v0.9.17](https://github.com/andriodious/rp2350-8-bit-retro/releases/tag/v0.9.17), published on 28 December 2026 at 00:26 UTC.

The v0.9.17 README says the Acorn A3000 now avoids a slowdown in *Star Fighter 3000* after playing *Elite*. The matching GitHub notes describe that as an ARM2 decoder change that checks physical page ownership.

[![RISC OS showing the Demos folder on drive 4, with Apps, a floppy and HardDisk4 on the icon bar]({{ '/assets/images/a3000-presto-hd4-demos.png' | relative_url }}){: width="480" height="480" loading="lazy"}]({{ '/assets/images/a3000-presto-hd4-demos.png' | relative_url }})

*RISC OS showing the Demos folder on drive 4. Image: [RP2350 8-bit Retro on GitHub](https://github.com/andriodious/rp2350-8-bit-retro).*

## RISC OS ROM and discs

The A3000 needs the user's own RISC OS ROM. Put files at the top level of the microSD card. Only the ROM is required for the desktop:

- **`RISCOS.ROM`** — one merged 2 MiB RISC OS 3.11 image, CRC32 `54c0c963`
- **`ELITE.ADF`** — optional; required for Archimedes Elite. A recognised copy starts automatically
- **`HD4.IMG`** — optional writable FileCore hard disc on drive 4 (raw image, 512-byte sectors, up to 512 MiB)

Neither A3000 file is bundled. Floppy software uses 800 KiB E-format ADF images such as *Star Fighter 3000*, chosen with **BOOT → SETTINGS**. The hard disc sits alongside the floppy on drive 0.

## Touch and mouse

On the A3000, one, two and three fingers on the Presto screen give the Acorn mouse buttons Select, Menu and Adjust. A Bluetooth Low Energy mouse is also supported; the README says the A3000 sees a three-button desktop mouse.

## Download

The firmware UF2, checksums and source for v0.9.17 are on the [GitHub Releases](https://github.com/andriodious/rp2350-8-bit-retro/releases/tag/v0.9.17) page. Copy `rp2350-8-bit-retro-presto.uf2` to the RP2350 drive in BOOTSEL mode. An optional Elite Agent plugin is a separate installation.

Sources: [StarDot, “[AI] An Archimedes A3000 on the RP2350”](https://stardot.org.uk/forums/viewtopic.php?t=34235); [andriodious/rp2350-8-bit-retro](https://github.com/andriodious/rp2350-8-bit-retro).
