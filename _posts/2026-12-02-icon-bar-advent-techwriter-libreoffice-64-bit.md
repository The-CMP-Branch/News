---
layout: post
title: "Icon Bar Advent Day 2: TechWriter and LibreOffice Side by Side on 64-bit RISC OS"
date: 2026-12-02 16:55:00 +0000
summary: "Day 2 of The Icon Bar's 2026 Advent Calendar, with thanks to Andrew Rawnsley, shows a legacy 32-bit TechWriter running under compatibility on 64-bit RISC OS next to a native LibreOffice port that uses RISC OS menus, save boxes and an iconbar icon."
tags: [software, advent-calendar, risc-os-64, risc-os-10]
source_url: "https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Techwriter_goes_64_bit/index2435.html"
source_name: "The Icon Bar"
image: /assets/images/techwriter-libreoffice-riscos64.jpg
image_alt: "A legacy 32-bit TechWriter window and a LibreOffice Writer window showing the same equations document on the 64-bit RISC OS desktop"
---

The Icon Bar's 2026 RISC OS Advent Calendar continued on 2 December 2026 with [RISC OS 'Advent' Calendar 2026 - Techwriter goes 64 bit](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Techwriter_goes_64_bit/index2435.html), posted by Mark Stephens at 13:00. The entry thanks Andrew Rawnsley for "some ARM 64 updates", and this site covered [day 1's !Claude]({{ '/2026/12/01/mark-stephens-claude-bbc-basic-client/' | relative_url }}) yesterday.

The screenshot shows two word processors on the same 64-bit RISC OS desktop: a legacy 32-bit version of TechWriter displaying a document of example mathematical equations, and the same document after it has been saved into LibreOffice. According to the article, both are running on 64-bit RISC OS, with TechWriter running under compatibility and LibreOffice running natively.

[![A legacy 32-bit TechWriter window and a LibreOffice Writer window showing the same equations document on the 64-bit RISC OS desktop]({{ '/assets/images/techwriter-libreoffice-riscos64.jpg' | relative_url }}){: width="2560" height="1440" loading="lazy"}]({{ '/assets/images/techwriter-libreoffice-riscos64.jpg' | relative_url }})

*Legacy 32-bit TechWriter (left) and native LibreOffice (right) with the same document on 64-bit RISC OS. Screenshot: [The Icon Bar](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Techwriter_goes_64_bit/index2435.html), with thanks to Andrew Rawnsley.*

## LibreOffice as a RISC OS application

The article points out that LibreOffice has no menu bar on RISC OS. Its menus appear as a pop-up menu, as in a normal RISC OS application, and it has an iconbar icon. Files can be loaded by drag and drop or by double-clicking, and documents are saved through RISC OS save boxes.

## Ported in under 48 hours

The Icon Bar says the LibreOffice port was made possible by the 64-bit OS's support for POSIX extensions, such as threading, memory handling and sockets, which makes it possible to bring large applications across more easily without complete overhauls. LibreOffice was initially ported in less than 48 hours — the article adds that it was possibly less than 24 — and ran well "out of the box".

This site [reported on 26 November]({{ '/2026/11/26/risc-os-10-waterfox-native-browser/' | relative_url }}) that RISC OS Technologies was showing a LibreOffice development build alongside Waterfox on its RISC OS 10 pages. RISC OS Developments revealed the 64-bit RISC OS 10 at the London Show in October; see this site's [ROUGOL November meeting report]({{ '/2026/11/17/rougol-november-meeting-risc-os-10/' | relative_url }}) for more background.

The Icon Bar is still inviting contributions to the calendar. Its [call for entries]({{ '/2026/11/22/tib-2026-advent-calendar/' | relative_url }}) covers anything from a first BBC BASIC program to larger hardware and software projects.

Source: [The Icon Bar](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Techwriter_goes_64_bit/index2435.html)
