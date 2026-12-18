---
layout: post
title: "RISCOSbits introduces AndroLink for wireless Android control on RISC OS"
date: 2026-12-18 08:00:00 +0000
summary: "AndroLink from RISCOSbits lets an Android 11 or later phone be viewed and operated wirelessly from the RISC OS desktop on a Raspberry Pi 4 or Compute Module 4, with no Android companion app to install."
tags: [software, hardware, raspberry-pi, riscosbits, advent-calendar]
source_url: "https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_RISCOSbits_introduces_AndroLink/index2448.html"
source_name: "The Icon Bar"
image: /assets/images/androlink-risc-os.jpg
image_alt: "AndroLink RISC OS window titled Android desktop SM-A346B, showing an Android desktop with Gallery, Calendar, My Files and other app icons on a curved colour wallpaper"
---

The Icon Bar's 2026 RISC OS Advent Calendar continued on 18 December 2026 with [RISC OS 'Advent' Calendar 2026 - RISCOSbits introduces AndroLink](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_RISCOSbits_introduces_AndroLink/index2448.html), posted by Mark Stephens at 07:08. The entry is introduced by Andy of RISCOSbits. This site noted the calendar's [call for contributions]({{ '/2026/11/22/tib-2026-advent-calendar/' | relative_url }}) on 22 November, and previously covered RISCOSbits' [Pi Gadgets]({{ '/2026/12/08/riscosbits-pi-gadgets/' | relative_url }}) on 8 December.

AndroLink lets users connect an Android device (Android 11 or above) wirelessly to a RISC OS Raspberry Pi 4 or Compute Module 4 (CM4) system to view and operate the phone directly from the RISC OS desktop. A Pi 4 or CM4 is required for graphics decoding support. Depending on the phone model, it can invoke Android's "desktop mode" so the device behaves more like an Android computer than a phone, as shown in the screenshot. There is no Android companion app to install.

[![AndroLink RISC OS window titled Android desktop SM-A346B, showing an Android desktop with Gallery, Calendar, My Files and other app icons on a curved colour wallpaper]({{ '/assets/images/androlink-risc-os.jpg' | relative_url }}){: width="1042" height="615" loading="lazy"}]({{ '/assets/images/androlink-risc-os.jpg' | relative_url }})

*AndroLink showing Android desktop mode in a RISC OS window. Image: Andy / RISCOSbits via The Icon Bar.*

## Display and desktop

Live Android screen mirroring appears in a native RISC OS window. An independent Android desktop lets you continue using the phone at the same time. Portrait and landscape are supported, as are resizable windows and full-screen operation. A pixel-perfect 1:1 display mode is available for sharper text and graphics.

## Android control

Mouse and keyboard are supported, so you can type directly in RISC OS onto the mobile. Touch gestures can be emulated with the mouse, and the scroll wheel is supported. Back, Home and Recent Apps controls are integrated. An application launcher on the navigation bar lets you browse, search by name, and launch installed Android apps.

## File management

File management uses a familiar RISC OS Filer-style interface, with two-way drag-and-drop file transfers. You can browse internal storage and accessible SD cards, with quick access to Downloads, Documents, Pictures and Camera. Supported Android documents can be opened in RISC OS by double-clicking. Transfers show progress indicators and overwrite protection, and common file types are recognised automatically.

## Connectivity

AndroLink uses a direct network connection between RISC OS and Android. Supported Android 11+ devices can use six-digit wireless pairing. Connections are encrypted over WiFi/TLS. Legacy ADB TCP/IP is also supported. Modern wireless pairing does not need an intermediary PC. Up to eight device profiles can be saved, with automatic reconnection and persistent pairing credentials.

## Performance and personalisation

Economy, Standard, High and Maximum performance presets are available, along with custom resolution, frame rate and bitrate controls. Android animations can optionally be disabled, and are automatically restored on a normal disconnection. A keep-awake option prevents idle sleep. Display and performance preferences are stored per device.

## Native RISC OS integration

AndroLink is a standard RISC OS iconbar application. It has bidirectional RISC OS clipboard integration and RISC OS Filer integration.

Source: [The Icon Bar](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_RISCOSbits_introduces_AndroLink/index2448.html)
