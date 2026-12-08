---
layout: post
title: "RISCOSbits Previews Pi Gadgets for the Raspberry Pi"
date: 2026-12-08 07:55:00 +0000
summary: "The Icon Bar's 2026 Advent Calendar features RISCOSbits' Pi Gadgets for the Raspberry Pi — AltBoot, EEPROMUpd, PiBoot, ScreenTwo, ScreenExt and a USB 3 softload driver — described as very close to a beta release."
tags: [hardware, software, raspberry-pi, riscosbits, advent-calendar]
source_url: "https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_RISCOSbits_brings_some_gadgets_to_your_Pi/index2439.html"
source_name: "The Icon Bar"
image: /assets/images/pi-gadgets.jpg
image_alt: "Two RISC OS Filer windows showing Pi Gadgets: AltBoot, EEPROMUpd, PiBoot, ScreenExt, ScreenTwo and a USB 3 folder of modules"
---

The Icon Bar's 2026 RISC OS Advent Calendar continued on 8 December 2026 with [RISC OS 'Advent' Calendar 2026 - RISCOSbits brings some 'gadgets' to your Pi](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_RISCOSbits_brings_some_gadgets_to_your_Pi/index2439.html), posted by Mark Stephens at 07:47. The entry thanks Andy at RISCOSbits for the work. The gadgets are not out yet: Stephens describes them as very close to a beta release. This site noted the calendar's [call for contributions]({{ '/2026/11/22/tib-2026-advent-calendar/' | relative_url }}) on 22 November, and Stephens repeats that it is not too late to send something in.

RISCOSbits has been working on Pi Gadgets over recent weeks, with the help of AI but overseen by an experienced programmer.

[![Two RISC OS Filer windows showing Pi Gadgets: AltBoot, EEPROMUpd, PiBoot, ScreenExt, ScreenTwo and a USB 3 folder of modules]({{ '/assets/images/pi-gadgets.jpg' | relative_url }}){: width="634" height="635" loading="lazy"}]({{ '/assets/images/pi-gadgets.jpg' | relative_url }})

*Pi Gadgets in RISC OS Filer windows, including AltBoot, EEPROMUpd, PiBoot, ScreenExt, ScreenTwo and USB 3. Image: RISCOSbits via The Icon Bar.*

## Boot and EEPROM tools

- **AltBoot** is a small application that lets a Raspberry Pi do a one-off boot with a different ROM, using the Pi's own TRYBOOT flag.
- **EEPROMUpd** updates a Raspberry Pi 4's EEPROM to the latest version from the Raspberry Pi Foundation, or you can drop your own EEPROM image on the application and it will update to that.
- **PiBoot** is a port of Raspberry Pi's rpiboot. It puts a Compute Module 4 into USB gadget mode and exposes the eMMC as a USB device on a RISC OS machine. As with the original tool, it can also update the CM4's EEPROM from another RISC OS machine, without needing a separate operating system.

## Second HDMI: ScreenTwo and ScreenExt

**ScreenTwo** mirrors the main display onto the second HDMI port of a Raspberry Pi 4 or Compute Module 4, from a right click on the Display Manager icon. The Icon Bar notes that this is useful for presentations.

**ScreenExt** extends the desktop onto that second monitor. It uses a primary and secondary display: error messages appear on the primary, rather than sitting on the boundary between the two screens. The secondary monitor can sit to the left or the right of the primary. The icon bar can stay on the primary only, or stretch across both displays. At present ScreenExt can drive two monitors at 1920×1080 and 60Hz; work is under way on larger screen modes.

Both ScreenTwo and ScreenExt use GPU scaling so that the second screen matches the primary display's resolution.

## USB 3 Softload

**USB 3 Softload** is a softloadable Raspberry Pi 4 driver for faster speeds and recognition of "super speed" devices on the two blue USB ports. In practical tests it gave a five-fold increase over the USB 2 driver: a 350MB file transferred between two USB 3 drives in just over 6 seconds, compared with 26 seconds between two USB 2 drives. USB 3 is also to be available as a softboot option, so a machine can boot from a USB 3 drive at USB 3 speeds.

RISCOSbits is separately running its [Twelve Days of Deals]({{ '/2026/12/03/riscosbits-twelve-days-of-deals/' | relative_url }}) promotion through 19 December 2026.

Source: [The Icon Bar](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_RISCOSbits_brings_some_gadgets_to_your_Pi/index2439.html)
