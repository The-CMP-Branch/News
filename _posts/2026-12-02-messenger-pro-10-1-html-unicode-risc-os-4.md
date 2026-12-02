---
layout: post
title: "Messenger Pro 10.1 Brings HTML Rendering and Unicode to RISC OS 4"
date: 2026-12-02 08:00:00 +0000
summary: "R-Comp has released Messenger Pro 10.1 as a free !Store update for version 10 owners, with a revamped HTML renderer now supported on RISC OS 4.x and Unicode display for most European languages on the older OS."
tags: [software, internet]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20614"
source_name: "RISC OS Open forums"
---

R-Comp has released Messenger Pro 10.1, a free !Store update for anyone who already bought version 10 of its RISC OS email client, with a wide range of improvements and fixes. Andrew Rawnsley of R-Comp announced it on 1 December 2026 in the RISC OS Open Announcements forum, the same topic as [this site's 22 October report of Messenger Pro 10]({{ '/2026/10/22/messenger-pro-10-released/' | relative_url }}). Version 10 is available on !Store with a £20 upgrade; HTML email display then required RISC OS 5, with RISC OS 4 users given a fallback mode and browser-based HTML options.

The headline of 10.1 is a broad set of enhancements to the HTML renderer, now also supported on RISC OS 4.x.

Unicode characters now display on RISC OS 4.xx for most European languages. Foreign-character fonts are supplied to simulate Unicode support on the legacy OS, covering Greek, Czech, Polish, Cyrillic and Georgian. An emoji font is supplied for emoji rendering. On RISC OS 5, EmailEdit can now display Unicode characters — for example when replying to emails that contain Cyrillic — and a new EmailEdit choice sets the format width.

The HTML renderer has been revamped for better accuracy. HTML attachments no longer lose tags when opened, so they look better in NetSurf. Text sizes and named colours are improved, Unicode glyph substitution is in place, and HTML emails can be properly resized. Animated GIFs now animate. Maximising an HTML email maximises it vertically, matching plain-text emails. HTML rendering can be disabled via a "Render HTML emails" option in Advanced Choices.

In three-column view, the columns and main window are now resizeable. A single click views an email in three-column mode; a double click opens a new window. Tooltips have been added. The plain-text version should no longer contain HTML, and its font size uses the correct Choices setting. "Known contacts" includes addresses in sub-folders. Date fields are longer, icons have been updated, and sprites no longer use alpha channels on RISC OS 4.02 and earlier. Attachments are back to double-click to make dragging easier. Horizontal scrollbars have been removed from email windows, with minor StrongHelp manual updates.

R-Comp invites bug reports and feature requests, hinting at a future 10.2.
