---
layout: post
title: "RISC OS 10 Adds System-Wide Transparency, Emoji and Print to PDF"
date: 2026-12-06 07:55:00 +0000
summary: "RISC OS Technologies posted another RISC OS 10 update on 5 December 2026, listing system-wide transparency, a more unified TaskManager, emoji support, and a modern printer system with Print to PDF."
tags: [software, risc-os-10, risc-os-64, development]
source_url: "https://www.riscosopen.org/forum/forums/13/topics/20621"
source_name: "RISC OS Open Forums"
image: /assets/images/risc-os-10-progress-2026-12-05.png
image_alt: "RISC OS 10 desktop showing the new transparency option, Task Manager and printer windows"
---

On 5 December 2026, around 15:31 UTC, the RISC OS Technologies account posted "Another Update from RISC OS 10!" in the RISC OS Open 64-bit forum topic [RISC OS 64](https://www.riscosopen.org/forum/forums/13/topics/20621). The update lists system-wide transparency as an option — described as making RISC OS "look as its never looked before" — a more unified TaskManager, emoji support, and a new modern printer system with Print to PDF support. A screenshot accompanied the post, and a second screenshot showing emoji was posted later that day.

[![RISC OS 10 desktop showing the new transparency option, Task Manager and printer windows]({{ '/assets/images/risc-os-10-progress-2026-12-05.png' | relative_url }}){: width="2818" height="1581" loading="lazy"}]({{ '/assets/images/risc-os-10-progress-2026-12-05.png' | relative_url }})

*The RISC OS 10 desktop with the new transparency option, TaskManager and printing. RISC OS Technologies later said this screenshot was a slightly older build. Image: RISC OS Technologies.*

## Printer system

In replies the same day, Andrew Youll asked whether the printer system was based on CUPS or automated IPP discovery. RISC OS Technologies said it is a combination of both: any printer seen on the network is automatically added to the printer system with the correct protocol, for example raster or PostScript 3. Older print systems are still supported for compatibility, but printing is now part of the OS rather than a separate application. Asked about borderless printing, they said it is supported, and compatibility mode uses the old printer definition files if you want them.

This site's [4 December coverage]({{ '/2026/12/04/risc-os-10-impression-26-bit-os-level-printing/' | relative_url }}) reported a separate RISC OS Developments update in which Andrew Rawnsley said printing was being rebuilt as an OS-level feature. David Gee had hoped PDF generation would remain possible.

## Desktop look

Chris Gransden replied that the look was like "a mashup between RISC OS 4 and Windows 10". RISC OS Technologies said task monitors tend to look similar across systems, and later added that the screenshot was a slightly older build, the task monitor shown was contributed by a different programmer, and those two windows have since been replaced by a newer version combining the information.

[![Emoji support in RISC OS 10, with colour emoji windows and a character picker]({{ '/assets/images/risc-os-10-emoji-2026-12-05.png' | relative_url }}){: width="1913" height="1074" loading="lazy"}]({{ '/assets/images/risc-os-10-emoji-2026-12-05.png' | relative_url }})

*Emoji support in RISC OS 10. Image: RISC OS Technologies.*

## 32-bit, 64-bit and older machines

On 3 December 2026 in the same topic, RISC OS Technologies said they have the OS in both 32-bit and 64-bit builds for testing, as RISC OS 10 was compiled for both from the beginning. On 5 December they also said RISC OS 10 is backwards compatible and they had been testing it on older platforms including a Titanium machine (dual-core, with NVMe support).

This site earlier covered [Waterfox as a native browser]({{ '/2026/11/26/risc-os-10-waterfox-native-browser/' | relative_url }}) on RISC OS 10.

RISC OS 10 is still an alpha, developed with community testers.
