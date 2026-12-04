---
layout: post
title: "RISC OS 10: Impression Running, Printing Becoming an OS Feature"
date: 2026-12-04 17:00:00 +0000
summary: "Andrew Rawnsley of RISC OS Developments reports that Impression Style and Publisher now run on 64-bit RISC OS 10 without imposing memory limits on the rest of the system, and that printing is being rebuilt as an OS-level feature."
tags: [risc-os-10, 64-bit, risc-os-developments, development]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20627"
source_name: "RISC OS Open Forums"
---

Andrew Rawnsley of RISC OS Developments (ROD) has posted a progress update on 64-bit RISC OS 10 in the RISC OS Open Announcements topic [Formal announcement of 64bit RISC OS projects](https://www.riscosopen.org/forum/forums/1/topics/20627). The 4 December 2026 reply follows ROD's posts of 25 and 27 October, after the system was unveiled at the London Show on 24 October 2026. That demonstration was still at alpha level, on a Raspberry Pi Compute Module 5. ROD said the next six months or more would be spent on bug fixing, testing and developer feedback, and that the software would be free and open source.

## Legacy software

Rawnsley writes that legacy software continues to improve. Impression Style and Publisher, among others, are now running fine without imposing memory limits on the rest of the system. Other 26-bit software is running too: the Sibelius demo works, though he notes that is "a far cry from the full version". This site's [ROUGOL November meeting report]({{ '/2026/11/17/rougol-november-meeting-risc-os-10/' | relative_url }}) had already noted a 26-bit Impression at that demonstration.

ROD is not intending to do the level of hardware emulation that ADFFS provides, but would welcome something like that as an extension. Rawnsley also says ADFFS' floppy disc image handling would be a useful addition generally.

## Printing as an OS feature

ROD is revising the printing system to be compliant with modern standards and better integrated with the OS. Printing is now considered an OS-level feature, so it should just work without loading !Printers. The first time Rawnsley powered on his machine, it detected two printers without any intervention, ready to use. There is more work blending old with new.

In a reply, David Gee said he hoped PDF generation would remain possible.

Discussion continues in the [forum thread](https://www.riscosopen.org/forum/forums/1/topics/20627).
