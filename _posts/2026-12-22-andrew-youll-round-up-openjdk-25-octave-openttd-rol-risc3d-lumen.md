---
layout: post
title: "Andrew Youll round-up: OpenJDK 25 1.2, GNU Octave, OpenTTD 16.0, RISC OS on Linux firewall & VPN, RISC3D 0.47 and Lumen 0.0.49"
date: 2026-12-22 08:00:00 +0000
summary: "A combined round-up of Andrew Youll's RISC OS updates from 19–21 December 2026: OpenJDK 25.0.5-riscos1.2, GNU Octave riscos10 and riscos11, OpenTTD 16.0 with Pi 4 MultiWorkerCores, RISC OS on Linux firewall and VPN Configure plug-ins, RISC3D 0.47 GPU video interface, and Lumen 0.0.49."
tags: [andrew-youll, round-up, software, development]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20657/posts/168910"
source_name: "RISC OS Open Announcements"
---

This is a combined round-up of Andrew Youll's updates from 19–21 December 2026, grouped by project. The announcements were posted in the RISC OS Open Announcements forum, with matching GitHub releases. It follows this site's [round-up of 17–18 December]({{ '/2026/12/19/andrew-youll-round-up-openjdk-25-octave-risc3d-rol/' | relative_url }}).

## OpenJDK 25 for RISC OS

Posted on 19 December in [OpenJDK 25 for RISC OS](https://www.riscosopen.org/forum/forums/1/topics/20725/posts/168873), with a GitHub release for [25.0.5-riscos1.2](https://github.com/adyoull/riscos-openjdk/releases/tag/v25.0.5-riscos1.2). The downloads are `OpenJDK-riscos-25.0.5-riscos1.2.zip` (48 MB, including `!OpenJDK` and `!RiscJAR`) and `OpenJDK-User-Guide-25.0.5-riscos1.2.zip` (1.3 MB).

This release fixes Java GUI programs failing with "Wimp_Initialise failed" when launched from a TaskWindow, by adding `javaw`, which launches the program as its own desktop task. Output goes to `<Wimp$ScrapDir>.OpenJDK.javaw0_out` and `_err` (numbered 0 to 7). Running `java` in a TaskWindow now tells users to use `javaw`.

RiscJAR 0.14 records its helper's messages in `<Wimp$ScrapDir>.OpenJDK.RiscJAR` when it cannot read a JAR. The release also fixes an intermittent start-up failure with "insufficient memory … committing reserved memory".

JDKLink 1.2 lets other programs such as GNU Octave call Java in a separate task. `OpenJDKLink` sleeps when idle (about 2% of a core rather than a full core), responds in under half a millisecond, logs clients in `<Wimp$ScrapDir>.OpenJDK.Link_log`, quits automatically two minutes after the last client closes, prompts before quitting if a program is using it, adds "Quit OpenJDKLink" to `!OpenJDK`'s menu (and shows active clients in Java details), and prevents a duplicate server from starting while one is already running.

The zip archive now includes proper RISC OS filetypes. Earlier zips unpacked via SparkFS as Data files with `,xxx` suffixes.

## GNU Octave 11.3.0

Posted in [GNU Octave 11.3.0 for RISC OS: first release](https://www.riscosopen.org/forum/forums/1/topics/20714/posts/168874), with GitHub releases for [riscos10](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos10) and [riscos11](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos11).

[riscos10](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos10) (19 December) adds Java support (`javaObject`, `javaMethod`, `javaArray`, `javaaddpath` and related functions) when `!OpenJDK 25.0.5-riscos1.2` or later is installed. Calls are routed to `!OpenJDK`'s `OpenJDKLink` task, starting it on first call and leaving the desktop responsive (about 15 ms per cross-task call on a Raspberry Pi 4; Java cannot call back into Octave yet). Without `!OpenJDK`, Octave behaves as before and Java calls report that Java isn't available. It needs `!MesaLibs` (riscos-mesa 20.3.5-27 or later), AcornSSL for HTTPS, MWC for multi-core maths, and `!OpenJDK` for Java. The download is about 49 MB with a user guide.

[riscos11](https://github.com/adyoull/riscos-octave/releases/tag/v11.3.0-riscos11) (20 December), in a [follow-up post](https://www.riscosopen.org/forum/forums/1/topics/20714/posts/168887), fixes spreadsheet reading with `xlsread` following Norman Lawrence's report. Filenames without extensions now work (for example `xlsread ('square', 'Sheet1', 'A2:A9')` finds `square/xlsx`), and sheet names match case-insensitively. `pkg load io` and `xlsread` no longer start Java/OpenJDKLink unnecessarily; `io` now checks a `Java` folder inside the Octave folder and starts Java only if JAR files are present there.

## OpenTTD for RISC OS

Posted on 19 December in [!OpenTTD 14.1 Port](https://www.riscosopen.org/forum/forums/1/topics/20560/posts/168880), with a GitHub release for [16.0.1](https://github.com/adyoull/riscos-openttd/releases/tag/16.0.1). Through PackMan it shows as OpenTTD 16.0.0.1-1.

The port moves up to upstream OpenTTD 16.0 (released 19 December), bringing features such as trains driving backwards, multiplayer companies allowing anyone to join without an invite, improved map generation, subsidies for cargo using cargo distribution, text filters in drop-down lists, and a single window for new-vehicle preview offers.

On a Raspberry Pi 4 with MWC (MultiWorkerCores, from `!Cores`) loaded, the game loop, cargo distribution and saving run on another core alongside drawing. Single-core operation can be forced with `Set OpenTTD$MWC 0` in `!Run`.

The release also fixes a fatal "Unexpected sprite" NewGRF error seen in 15.3-riscos1 (for example with OpenGFX+ Airports), caused by a bug in the port's faster file reading.

It is built with `riscos-crossdev 1.16` (GCC 16.2, UnixLib 5.0.3.14). The `OpenTTD-OpenSFX` and `OpenTTD-OpenMSX` packages are unchanged. It loads saves from 14.1 and 15.3, though older versions cannot load 16.0 saves.

## RISC OS on Linux

Posted on 21 December in the [Updated RISC OS on Linux topic](https://www.riscosopen.org/forum/forums/1/topics/20657/posts/168910), with release notes for [1.0.0020](https://github.com/adyoull/RISCOSonLinux/blob/main/releases/1.0.0020.md). The update is available via Configure > Updates; a restart is required for the new kernel and RISC OS.

Two new Configure plug-ins are included.

**Linux firewall** uses Debian's `nftables` to block inbound traffic unless allowed (file sharing, Windows sharing, web server, VNC, SSH, FTP) and optionally restrict outbound traffic (web, email, news, FTP, sharing, time). Options include answering pings, trusting the local network, logging blocked traffic, and an advanced custom rules table, custom nftables rules and an active rules viewer.

**Linux VPN** accepts dragged OpenVPN profiles (including NordVPN service credentials), with a kill switch so traffic only leaves via the VPN (local network printers and sharing optionally remaining reachable). DNS lookups are routed through the VPN, and protection prevents profiles from running arbitrary programs. TUN support is added to the Pi kernel. It has been tested under QEMU and Linux test networks, but not yet on a Raspberry Pi, Windows Dev Kit, or against live NordVPN servers.

The same update also adds 2, 4 and 16 colour screen modes at classic resolutions (640×256, 320×256, 640×500, 640×512) for MODE 0, 1 and 2; fixes NewsHound non-blocking `connect()` errors; fixes LanManFS finding servers regardless of interface name (such as `ppp0` or native driver names); speeds up frequent processor-mode/interrupt switching (which accounted for about 8% of Quake 3 level loading); fixes a crash when querying lazy task swapping (as MWC does); moves processor stacks to native RISC OS 5 locations (allowing Aemulor past its start-up check, though it does not run yet); and adds groundwork for MWC.

## RISC3D 0.47

Posted on 21 December in the [RISC3D topic](https://www.riscosopen.org/forum/forums/1/topics/20678/posts/168916) and [EtnaRender: GPU 3D for the i.MX6 (ARMX6), in RISC3D](https://www.riscosopen.org/forum/forums/1/topics/20719/posts/168917), with a GitHub release for [RISC3D 0.47](https://github.com/adyoull/riscos-risc3d/releases/tag/v0.47). It is distributed as `RISC3D-0.19-1.zip` (PackMan package `RISC3D`).

The release adds a GPU video presentation and conversion interface (RISC3D 0.19 interface, client library 0.17-1). `RISC3D_Present` accepts YUV frames (I420 and NV12) with BT.601 or BT.709 colour and scaling. `RISC3D_Convert` (`&5AF91`) converts frames to RGB for OpenGL, as a building block for riscos-mesa YUV EGL images. `RISC3D_GPUCaps` reports supported formats and options. Cross-program and cross-core GPU fences are included, and `RISC3D_CPURead` (`&5AF90`) makes GPU-drawn frames safe for CPU reads.

**EtnaRender 0.30** (ARMX6 / i.MX6) uses the GC320 2D-only GPU core (around 6 ms per frame at 720p from VPU buffers, about 20 ms at 1080p). It is off by default, via Configure > RISC3D "Use the 2D core for video". It yields the GC320 if R-Comp's Turbo Graphics module is loaded, so players fall back gracefully while 3D acceleration stays unaffected.

**V3DRender 0.64** (Raspberry Pi 4) uses the Pi's TFU for NV12 frames at around 6 ms for 1080p.

## Lumen 0.0.49

Posted on 21 December in the [Lumen topic](https://www.riscosopen.org/forum/forums/1/topics/20646/posts/168931), with a GitHub release for [Lumen 0.0.49](https://github.com/adyoull/riscos-lumen/releases/tag/v0.0.49). It is available via PackMan or `Lumen-0.0.49.zip` (about 26 MB, with a user guide). The plug-ins are unchanged: LumenRaw 1.7, LumenHEIF 1.4, LumenWebP 1.0 and LumenLens 1.0.

Fixes: clicking Taken or Location in the Info tab no longer crashes Lumen; re-selecting stack frames while stacking no longer corrupts memory; failed stacked or exported writes (for example a full disc or a network share error) now close and delete half-written files; and stacking checks free space beforehand.

New in this release: a live pixel values readout (`N`, or View > Pixel values, showing before and after adjustments in 0–255, percent, or 0–1 linear); Compare at 100%, a synced side-by-side view with labels; a crop size tooltip while cropping; clicking File in the Info tab opens the photo's directory; a darks library for stacking that matches the nearest master dark across exposures, gains and temperatures (from FITS headers or DWARF dark names); and translucent tips and notes over the photo.
