---
layout: post
title: "SJ Research !UserMan RISC OS App Preserved and Patched for RISC OS 5"
date: 2026-12-19 17:00:00 +0000
summary: "StarDot user mozes has shared what may be the only surviving copy of SJ Research's RISC OS User Manager (!UserMan), including a patched build that they report runs under RISC OS 5 on a Raspberry Pi 4."
tags: [software, preservation, networking]
source_url: "https://stardot.org.uk/forums/viewtopic.php?t=34177"
source_name: "StarDot"
---

StarDot user mozes has shared a copy of SJ Research's RISC OS User Manager (`!UserMan`) in the thread [SJ Research File Server !UserMan RISC OS app](https://stardot.org.uk/forums/viewtopic.php?t=34177), posted on 19 December 2026 in the "Econet and other Acorn specific networking" forum.

mozes bought version 2 of the SJ Research MDFS file server software back in the day and received the RISC OS version of User Manager with it. As far as they can tell, theirs may be the only surviving copy: they have not found any mention of the RISC OS version online, let alone a copy available to download.

The attached archive (`SJ_UserMan.zip`) contains two versions of User Manager:

1. The original RISC OS application.
2. A patched copy that mozes had AI patch to fix 26-bit issues so it runs under RISC OS 5. They tested it on a Raspberry Pi 4 and report that it seems to work fine so far.

mozes notes that they tried using User Manager as a kid with their home MDFS and never quite figured it out, and that trying it again 31 years later they still found it pretty unintuitive.

## MDFS virtualisation project

As part of an MDFS virtualisation project, mozes is currently recreating all the management tools from the `SYSADM` menu on macOS. The work is an Econet client and filer over AUN, implementing commands such as `*CV` and `*STATIONS`, with plans to bring the tools to Linux and Windows too. Much further down the line, they intend to reimplement them in BASIC V under RISC OS so they are portable to native Acorn machines.

One workflow detail they shared: they created the ZIP using SparkFS on their Risc PC, transferred it to the 65 MB disc on their virtual MDFS v2 implementation running on Linux, and accessed it from their Mac using their new macOS Econet client.

mozes invited anyone who would like to add the copies to their collection or host them on their own site for posterity to do so, and asked to hear from anyone who remembers using User Manager back in the day.
