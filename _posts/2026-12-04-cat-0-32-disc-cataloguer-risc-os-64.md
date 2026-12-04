---
layout: post
title: "!Cat 0.32 Uses a BASIC Quicksort for RISC OS 64"
date: 2026-12-04 17:04:00 +0000
summary: "Chris Hall has updated !Cat, which shows the content of a disc drive or part thereof, to version 0.32 on !Store, switching large sorts from ArmSort to a BASIC quicksort so it behaves on RISC OS 64."
tags: [software, utilities, release]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/16333"
source_name: "RISC OS Open Forums"
---

Chris Hall has updated !Cat to version 0.32, available from !Store. He announced the release on 4 December 2026 in the RISC OS Open Announcements topic [Update to !Cat](https://www.riscosopen.org/forum/forums/1/topics/16333).

When he opened that thread in March 2021, Hall described !Cat as a program which shows the content of a disc drive or part thereof.

The 0.32 change is in the BASIC runimage file `DiscCat`. A variable `qs%` is now set to use a BASIC quicksort in place of ArmSort, to overcome occasional errors in RISC OS 64 when sorting large arrays — ten nested arrays of over 480,000 elements. Hall notes that this makes it marginally slower when cataloguing a very large disc, or when it is used on a heritage platform that has a slower processor.

The same ArmSort-to-BASIC-quicksort approach appeared in Hall's [!CountDn 0.26]({{ '/2026/11/10/countdn-0-26-64-bit-neutral/' | relative_url }}), covered here in November.

!Cat 0.32 is available from !Store. Discussion is in the [forum announcement](https://www.riscosopen.org/forum/forums/1/topics/16333).
