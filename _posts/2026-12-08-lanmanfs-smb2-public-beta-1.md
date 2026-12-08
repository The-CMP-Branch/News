---
layout: post
title: "LanManFS Public Beta 1 Fixes Guest Logons and SMB1 Saves"
date: 2026-12-08 17:05:00 +0000
summary: "RISC OS Open has released Beta 1 of LanManFS, a debug build with two unreleased SMB fixes and a *LMInfo protocol display, for testers of the SMB2/SMB3 bounty."
tags: [software, networking, rool]
source_url: "https://www.riscosopen.org/content/documents/bounties/live-status#LanManBeta1"
source_name: "RISC OS Open"
---

RISC OS Open has released Beta 1 of LanManFS (dated 7 December 2026), the networking filing system being updated under a ROOL bounty for SMB2 and SMB3. This follows the [SMB2/SMB3 nightly beta]({{ '/2026/10/22/lanmanfs-smb2-smb3-support-beta/' | relative_url }}) covered in October. Steve Revill posted on 7 December in the Bounties forum topic [LanManFS update underway](https://www.riscosopen.org/forum/forums/8/topics/20350?page=4) that there is now a new beta release. It is a debug build (module LanManFSD plus a short README) with three changes not yet in the nightly RISC OS builds, used in place of the earlier LanManFSD debug build, loaded and logged the same way with Reporter.

Mounting a share on a Windows 11 PC that needs no password previously reported "Access denied"; with Beta 1 the mount should connect. Revill explained that since Alpha25, LanManFS refused a guest logon to a PC that insists on signed SMB traffic, which Windows 11 24H2 does by default. Bob Latham reported that Beta 1 fixed this for him.

On a server or NAS supporting only SMB1, exporting a PNG bitmap from ArtWorks stopped with "File sharing violation" and left an empty file of the wrong type. Other programs saving the same way could be affected. With Beta 1 the export should complete.

`*LMInfo` now shows the protocol each mount uses after the user name, for example "SMB 3.0.2" or "SMB 1 (NT LM 0.12)". Beta 1 has the same version number as the nightly module, 3.00 (21 Oct 2026), so that line confirms Beta 1 is running.

ROOL asks anyone who saw either of the first two problems to retest with Beta 1 and report back; those fixes are not yet confirmed by everyone who reported them. ROOL fixed an early 406 error on the download link on 8 December. Download [LMBeta1.zip](https://www.riscosopen.org/binaries/LMBeta1.zip) and follow the [live-status page](https://www.riscosopen.org/content/documents/bounties/live-status#LanManBeta1) for instructions.
