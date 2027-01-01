---
layout: post
title: "CocoGnut 2.0.0 Brings Gnutella File Sharing Back to RISC OS"
date: 2027-01-01 08:00:00 +0000
summary: "Marc Warne has released CocoGnut 2.0.0, the first new version of the Gnutella file-sharing client for the RISC OS desktop since 2005, with rewritten network code, multi-source downloads and magnet links."
tags: [software, networking]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20761"
source_name: "RISC OS Open Announcements"
image: /assets/images/2027-01-01-cocognut-search.png
image_alt: "The CocoGnut 2.0.0 search window listing sample files with sizes and hosts; the first result shows three sources"
---

Marc Warne of Alpha Programming has released CocoGnut 2.0.0, the first new version since 2005. He posted the news on 31 December 2026 in the RISC OS Open Announcements topic [CocoGnut 2.0.0 released (p2p filesharing client)](https://www.riscosopen.org/forum/forums/1/topics/20761).

CocoGnut is a file-sharing program for the RISC OS desktop that uses the Gnutella network. Most of the network code has been rewritten so it works with today's network. It can download from several people at once, encrypt connections, check files for damage and open magnet links. The window can now be resized. It is free and open source, and it shares nothing until you choose a folder.

[![The CocoGnut 2.0.0 search window listing sample files with sizes and hosts; the first result shows three sources]({{ '/assets/images/2027-01-01-cocognut-search.png' | relative_url }}){: width="640" height="425" loading="lazy"}]({{ '/assets/images/2027-01-01-cocognut-search.png' | relative_url }})

*The search window in version 2.0.0, with example results. The first file has three sources. Screenshot: Marc Warne / [alpha-programming.co.uk](https://alpha-programming.co.uk/software/cocognut/).*

The [product page](https://alpha-programming.co.uk/software/cocognut/) has the [CocoGnut 2.0.0](https://alpha-programming.co.uk/software/files/riscos/cocognut200.zip) download (2.1 MB, for RISC OS 3.50 or later), a [manual](https://alpha-programming.co.uk/software/cocognut/manual/), and [source on GitHub](https://github.com/alphaprogramminguk/CocoGnut). Open the archive on RISC OS with SparkFS or similar so filetypes are kept, copy the CocoGnut directory to the hard disc, then double-click `!CocoGnut`. The page says version 2.0.0 is released under the MIT licence.

Warne says it needs RISC OS 3.50 or later, plus a couple of modules that PackMan can install. The product page lists SharedUnixLibrary 1.07, CryptRandom 0.12 and MimeMap 0.10, or later; RISC OS 5 already has MimeMap, and PackMan can install the SharedUnixLibrary and CryptRandom packages. He has tested it on RISC OS 5.30 in emulators (RPCEmu and QEMU on the product page) and in a virtual machine on a Raspberry Pi 4, but not on a machine running RISC OS directly, and asks anyone who tries it on native hardware to let him know how they get on.
