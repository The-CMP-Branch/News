---
layout: post
title: "Bluetooth 1.49 development build for RISC OS 5"
date: 2026-12-28 07:56:00 +0000
summary: "RISC OS Technologies has posted Bluetooth 1.49 as a development build for 32-bit RISC OS 5, widening adapter recognition and improving input and connection reliability, while extra chipset loaders and the Raspberry Pi 4/400/CM4 built-in radio still need testing on physical hardware."
tags: [software, hardware, raspberry-pi]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20749"
source_name: "RISC OS Open Announcements"
---

On Sunday 27 December 2026 at 17:32 UTC, RISC OS Technologies posted [Bluetooth 1.49 for RO5](https://www.riscosopen.org/forum/forums/1/topics/20749) on RISC OS Open Announcements. This is a **development build**, not a finished release. The download is [Bluetooth-1.49-dev.zip](https://www.riscostechnologies.co.uk/downloads/Bluetooth-1.49-dev.zip).

The announcement states that the release widens adapter recognition and improves input and connection reliability. The additional chipset loaders and the Raspberry Pi built-in radio path have passed host simulations but still need testing on physical RISC OS hardware. Adapter recognition does not guarantee that every device or feature will work.

This site previously covered [Bluetooth 1.03]({{ '/2026/11/18/bluetooth-1-03-pi4-cm4-radio/' | relative_url }}), which added built-in radio support on the Raspberry Pi 4, Pi 400 and CM4.

## What it does

The stack can play the computer's sound through Bluetooth speakers and headphones using A2DP and SBC. It can connect classic and Low Energy Bluetooth mice and keyboards, and use supported game-controller axes and keyboard volume and mute controls. The Devices window supports scanning, pairing, connections, reconnection and reported Low Energy battery levels.

## Machines and adapters

The build requires 32-bit RISC OS 5. It supports standard Bluetooth USB adapters on systems with a suitable USB stack, including Titanium. Pinebook Pro's built-in Bluetooth remains supported.

Experimental built-in Bluetooth support is included for the Raspberry Pi 4, Pi 400 and CM4; its throughput and audio and mouse performance still need physical testing.

USB adapters:

- The TP-Link UB400 (CSR8510) was tested on a CM4
- Realtek RTL8761B support includes firmware for adapters such as the UB4A and UB500
- Experimental firmware paths cover selected additional Realtek RTL8723, RTL8761, RTL8821, RTL8822, RTL8851, RTL8852 and RTL8922 USB controllers, selected Intel controllers, Atheros AR3011, and Broadcom BCM20703A1

Whether a device can start depends on the exact USB identity, controller revision and available firmware. These additional paths have not yet been verified on physical RISC OS hardware.

Experimental recognition of further Broadcom BCM20702 adapters is listed by USB ID. Adapter-specific firmware is not included; some may need a legally obtained HCD matched to the exact adapter and board, placed in `BootResources:!Bluetooth.Firmware` with file type Data (`&FFD`). Version 1.49 adds the four recently recognised Broadcom firmware filenames to the installer ReadMe.

Version 1.48 also fixes the white backgrounds behind scanned-device text and rejects truncated discovery and pairing events safely.

RISC OS Technologies added that IMX6 Revision D Wi-Fi drivers will be coming soon.

## Download

[Bluetooth-1.49-dev.zip](https://www.riscostechnologies.co.uk/downloads/Bluetooth-1.49-dev.zip) is linked from the forum post. Bluetooth downloads are also listed on the RISC OS Technologies [miscellaneous downloads](https://www.riscostechnologies.co.uk/content/downloads/miscellaneous) page.
