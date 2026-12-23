---
layout: post
title: "RISC OS Technologies Cancels 32-Bit RiscMT Release After MWC 1.18 Beta Launch"
date: 2026-12-23 08:05:00 +0000
summary: "Hours after previewing RiscMT—a soft-loadable threading package intended to bring LibreOffice to RISC OS 5—RISC OS Technologies announced it would not release it for 32-bit systems following Andrew Youll's MWC 1.18 beta launch, choosing instead to focus on 64-bit RISC OS 10."
tags: [software, multicore, risc-os-5, risc-os-10, community]
source_url: "https://www.riscosopen.org/forum/forums/5/topics/20738"
source_name: "RISC OS Open General Forum"
image: /assets/images/riscmt-imx6-libreoffice.png
image_alt: "LibreOffice running on RISC OS 5 on an i.MX6 Quad A9 processor, posted by RISC OS Technologies"
---

On 22 December 2026 at 20:03 UTC, RISC OS Technologies posted an update in the RISC OS Open General forum topic [RiscMT and LibreOffice](https://www.riscosopen.org/forum/forums/5/topics/20738), previewing software hoped to arrive over Christmas. The post introduced RiscMT, a soft-loadable threading package intended to let RISC OS 5 applications — such as LibreOffice and Iris 2.00 — use additional CPU cores without kernel changes. A screenshot showed LibreOffice running on an i.MX6 board using its Quad A9 processor.

[![LibreOffice running on RISC OS 5 on an i.MX6 Quad A9 processor, posted by RISC OS Technologies]({{ '/assets/images/riscmt-imx6-libreoffice.png' | relative_url }}){: width="1913" height="1074" loading="lazy"}]({{ '/assets/images/riscmt-imx6-libreoffice.png' | relative_url }})

*LibreOffice running on RISC OS 5 on an i.MX6 Quad A9 processor, posted with the initial RiscMT announcement on 22 December 2026. Image: RISC OS Technologies.*

Roughly two hours later, at 22:09 UTC on 22 December 2026, Andrew Youll independently released MWC 1.18 beta (MultiWorkerCores) in the RISC OS Open Announcements topic [Multicore Support - Multi-Worker Cores - BETA Release](https://www.riscosopen.org/forum/forums/1/topics/20739). MWC is an open-source (MIT-licensed) module that lets RISC OS 5 programs on Raspberry Pi 4 and i.MX6 (ARMX6) hardware, as well as RISC OS on Linux, offload worker threads to secondary cores.

At 22:23 UTC, forum user DownUnderROUser noted the overlap, asked whether the two solutions would be mutually exclusive, and encouraged collaboration.

At 22:29 UTC, RISC OS Technologies stated it would not release RiscMT for 32-bit RISC OS: "I'm not about to enter a competition for 32bit, so i won't be releasing RiscMT. Focus will be 64Bit." The account added that earlier emails sent to Youll months ago had gone unanswered.

At 22:50 UTC, Andrew Youll asked RISC OS Technologies not to hold RiscMT back on his account, stating that MWC was not meant as competition and that LibreOffice on RISC OS 5 was great to see. He apologised for the missed emails, explaining he had checked after reading the post and found them in his spam folder. He noted they were about V3D on the Pi 4, so he had not known about RiscMT. He pointed out that he had been working on MWC for a few months and had mentioned it previously, including in the [EtnaRender thread](https://www.riscosopen.org/forum/forums/1/topics/20719) on 15 December. He noted that MWC is MIT-licensed on GitHub with a developer guide, confirmed that only one multicore module could be loaded at a time, and mentioned he had built a very basic GTK3-based LibreOffice port a few months earlier.

At 23:29 UTC, RISC OS Technologies reiterated the decision not to release RiscMT for 32-bit RISC OS, to avoid incompatible solutions. The account explained that RiscMT was intended as a backport of the 64-bit threading system in RISC OS 10, using matching SWIs, and referred to past networking fragmentation on RISC OS.

This site previously covered LibreOffice as a development build on RISC OS 10 in a [26 November report]({{ '/2026/11/26/risc-os-10-waterfox-native-browser/' | relative_url }}).
