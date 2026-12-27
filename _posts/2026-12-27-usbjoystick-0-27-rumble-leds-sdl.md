---
layout: post
title: "USBJoystick 0.27 Adds Rumble, Player LEDs and SDL-Friendly SWIs"
date: 2026-12-27 08:05:00 +0000
summary: "Richard Walker has released USBJoystick 0.27 for RISC OS 5, adding rumble effects, player LEDs, light-bar settings, exported C headers, a refreshed JoySetup configure plug-in and early SDL-friendly SWI changes, while seeking testers with Xbox 360, PS3 and PS4 controllers."
tags: [usbjoystick, release, driver, usb, gaming, open-source]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20747"
source_name: "RISC OS Open Announcements"
---

On Saturday 26 December 2026 at 22:18 UTC, Richard Walker announced USBJoystick 0.27 on RISC OS Open Announcements in [topic 20747](https://www.riscosopen.org/forum/forums/1/topics/20747) (post 169105). USBJoystick is an open-source USB joystick driver for RISC OS 5, licensed under the Apache License 2.0.

## What is new in 0.27

The announcement lists these changes:

- Rumble effects
- Player LEDs
- Light-bar settings
- Improved device descriptor parsing
- C headers exported for SWIs
- Re-worked how hat devices are modelled
- Start of an SDL-friendly approach to SWIs/behaviour
- New icon and functionality for the Boot/Configure plug-in (JoySetup)

## Download and source

Walker posted a [download link on the JASPP forum](https://forums.jaspp.org.uk/forum/viewtopic.php?p=6286). Full driver source is on ROOL GitLab at [gitlab.riscosopen.org/rwalker/usbjoystick](https://gitlab.riscosopen.org/rwalker/usbjoystick). Full JoySetup configuration plug-in source is at [gitlab.riscosopen.org/rwalker/joysetup](https://gitlab.riscosopen.org/rwalker/joysetup).

## Testers wanted

Walker asks anyone with more modern controllers than he has — such as Xbox 360, PS3 or PS4 controllers — to try the update. He welcomes feedback on the new SWIs and on the SDL support direction. He intends to add support for later Xbox and PS5 controllers, relying on owners with that hardware to help test.

Walker previously announced an assembler-free [LineEditor module rewrite]({{ '/2026/12/22/richard-walker-assembler-free-lineeditor-module/' | relative_url }}) on 22 December 2026.
