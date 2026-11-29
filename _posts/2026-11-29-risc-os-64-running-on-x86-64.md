---
layout: post
title: "RISC OS Technologies Shows RISC OS 64 Running on x86-64"
date: 2026-11-29 08:00:00 +0000
summary: "RISC OS Technologies has posted a screenshot of RISC OS 64 with every visible process listed as x86-64, without naming hardware, how it was run, or any release plans."
tags: [risc-os-64, risc-os-10, x86]
source_url: "https://x.com/riscostech/status/2124336985745604787"
source_name: "RISC OS Technologies on X"
image: /assets/images/riscos64-x86-taskmonitor.png
image_alt: "RISC OS Task monitor on the Processes tab, listing Filer, TaskMon, Task Manager, Display Manager and Banner with x86-64 in the Code column"
---

On 22 November 2026 at 02:59 UTC, RISC OS Technologies posted on X from [@riscostech](https://x.com/riscostech/status/2124336985745604787): "No your eyes do not deceive you, it is RISC OS 64 running on Intel #RISCOS". The [post](https://x.com/riscostech/status/2124336985745604787) included a single screenshot.

## What the screenshot shows

The screenshot is of a RISC OS-style Task monitor window, open on its Processes tab. Under Apps (2) it lists Filer and TaskMon. Under Background processes (10) it lists Task Manager, Display Manager and Banner; other background processes are cut off. The Code column shows x86-64 for every visible entry.

[![RISC OS Task monitor on the Processes tab, listing Filer, TaskMon, Task Manager, Display Manager and Banner with x86-64 in the Code column]({{ '/assets/images/riscos64-x86-taskmonitor.png' | relative_url }}){: width="736" height="351" loading="lazy"}]({{ '/assets/images/riscos64-x86-taskmonitor.png' | relative_url }})

*The Task monitor Processes tab, with x86-64 in the Code column. Image: RISC OS Technologies, via X.*

## No further details yet

The company has not given more details yet. The post did not name the machine, say whether RISC OS 64 was running natively or under emulation or virtualisation, or mention any release plans. There is no claim here that this is a product, a public release, or that RISC OS 10 will ship on x86.

RISC OS Technologies and RISC OS Developments teamed up on the 64-bit RISC OS 10 ("Carbon"), unveiled at the RISC OS London Show on 24 October 2026. It has so far been shown on the Raspberry Pi 5 and Compute Module 5, both 64-bit ARM. The [formal RISC OS Developments announcement](https://www.riscosopen.org/forum/forums/1/topics/20627) said "Other platforms being investigated". This site previously covered a [ROUGOL November meeting report]({{ '/2026/11/17/rougol-november-meeting-risc-os-10/' | relative_url }}) on RISC OS 10, and later [native Waterfox on the 64-bit alpha]({{ '/2026/11/26/risc-os-10-waterfox-native-browser/' | relative_url }}).
