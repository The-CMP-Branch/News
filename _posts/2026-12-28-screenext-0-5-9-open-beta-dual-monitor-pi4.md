---
layout: post
title: "ScreenExt 0.5.9 open beta extends RISC OS across two HDMI monitors"
date: 2026-12-28 16:56:00 +0000
summary: "RISCOSbits has posted the first open beta of ScreenExt 0.5.9, an application that extends the RISC OS desktop across two HDMI monitors on a Raspberry Pi 4 or Pi 400."
tags: [software, hardware, raspberry-pi, riscosbits, release]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20753"
source_name: "RISC OS Open Announcements"
---

On Monday 28 December 2026 at 11:44 UTC, RISCOSbits announced the first “open” beta of [ScreenExt](https://www.riscosopen.org/forum/forums/1/topics/20753) on RISC OS Open Announcements. ScreenExt is an application that lets two independent monitors be connected to a single Raspberry Pi 4 or Compute Module 4 running RISC OS, extending the desktop across two HDMI displays. The GitHub release [v0.5.9](https://github.com/riscosbits/ScreenExt/releases/tag/v0.5.9) was published on 27 December 2026 at 22:48 UTC.

This site previewed ScreenExt among RISCOSbits' [Pi Gadgets]({{ '/2026/12/08/riscosbits-pi-gadgets/' | relative_url }}) on 8 December, when it was described as very close to a beta release. The [RPCEmu 2.0.0.74]({{ '/2026/12/23/riscosbits-rpcemu-2-0-0-74-multicore-risc-os/' | relative_url }}) announcement also noted integration with a ScreenExt beta so RPCEmu can run full screen on a second HDMI monitor.

The forum post says both monitors share the same RISC OS session, so applications work together as they do on a single screen. RISCOSbits' example is leaving a document open on one monitor while using the other to find files or compare a draft, then dragging a picture onto the page. The extended desktop can be turned off from the iconbar without closing applications or restarting.

The announcement's opening paragraph names a Raspberry Pi 4 or Compute Module 4. The 0.5.9 feature list names Raspberry Pi 4 and Pi 400 support, together with compatible RISC OS 5.30 and 5.31 ROMs, and says it works with stock ROOL ROMs.

## Features in 0.5.9

RISCOSbits lists the following in the announcement:

- Extends the RISC OS desktop across two HDMI monitors
- Resolutions up to 2048 × 1152, with work being done to increase that
- Move applications, documents and Filer windows freely between monitors
- Seamless mouse movement between screens
- Extend the desktop to the left or right
- A primary-screen iconbar, or one spanning both monitors
- GPU scaling for monitors with different native resolutions
- EDID and Monitor Definition Files (MDFs)
- Selectable RGB and BRG colour ordering
- Optimised screen updates to reduce CPU usage
- Automatic startup
- Enable or disable the extended desktop from the iconbar
- Settings saved between sessions
- Standard error messages kept on the primary monitor
- Improved Filer window positioning and scrollbar rendering
- Correct positioning of startup banners
- Warnings displayed centrally on the primary monitor
- Built-in diagnostic logging
- Bug reporting and feature requests available

The 8 December preview had given a then-current ceiling of 1920 × 1080 at 60 Hz; 0.5.9 now states 2048 × 1152.

## Window placement

The GitHub [v0.5.9 notes](https://github.com/riscosbits/ScreenExt/releases/tag/v0.5.9) say the release improves window placement on extended desktops. Iris opens its browser window and startup banner on HDMI0, and the Impression Style banner also opens on HDMI0. Impression Style draws the page inside its frame immediately, and its missing-font warning appears on HDMI0 from the first warning, without a separate helper. RISCOSbits says the first warning was confirmed on a physical Pi after a normal restart.

## Download

The complete `!ScreenExt` application and `InstallationGuide.txt` are in [ScreenExt-0.5.9.zip](https://github.com/riscosbits/ScreenExt/releases/download/v0.5.9/ScreenExt-0.5.9.zip). The GitHub notes say to back up any previous copy outside Boot.Tasks, put the new copy in `!Boot.Choices.Boot.Tasks`, run Install inside it and restart RISC OS. The `!Help` file includes instructions for reporting bugs and windows that span both screens. ScreenExt is licensed under Apache 2.0.

Sources: [RISC OS Open Announcements, topic 20753](https://www.riscosopen.org/forum/forums/1/topics/20753); [GitHub ScreenExt v0.5.9](https://github.com/riscosbits/ScreenExt/releases/tag/v0.5.9).
