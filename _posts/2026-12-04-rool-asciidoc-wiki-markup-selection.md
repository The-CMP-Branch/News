---
layout: post
title: "ROOL Website Adds AsciiDoc and Lets Wiki Pages Switch Markup"
date: 2026-12-04 17:08:00 +0000
summary: "Andrew Hodgkinson has added AsciiDoc to the RISC OS Open website's common markup code and allowed wiki pages to switch away from Textile on a new page or a new revision."
tags: [rool, website, community]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20699"
source_name: "RISC OS Open Forums"
---

Andrew Hodgkinson has added AsciiDoc support across the RISC OS Open (ROOL) website's common markup code, following the site's earlier [Markdown support](https://www.riscosopen.org/forum/forums/1/topics/20501). He posted a sticky announcement, [AsciiDoc support and Wiki markup selection](https://www.riscosopen.org/forum/forums/1/topics/20699), on 4 December 2026 in the Announcements forum.

Hodgkinson says AsciiDoc is aimed more at technical documentation. It supports admonitions — Note, Tip, Important, Caution and Warning — and stronger footnote support than Textile. It can also build tables from CSV data. His announcement post itself is written in AsciiDoc. He notes that if the coloured admonitions do not appear, a force-refresh is needed so the browser loads the updated stylesheet.

Some AsciiDoc features still need stylesheet and processor tweaks. AsciiDoc tends to assume its output is the only document on a page and uses fixed `id` attributes on certain elements, which has to be fixed up afterwards on forum pages that contain many posts. That work is being done case by case as further fixed-id cases are found.

## Wiki markup selection

The Wiki now lets you change away from Textile. On a new page, or on a new revision of an existing page, you can switch to a different markup language. The same filter pipeline, permissions and CSS support apply as elsewhere on the site.

Jon Abbott replied that a preview feature is the missing piece. Matthew Phillips agreed that a preview would be useful, provided posting from NetSurf with JavaScript turned off is not broken.

The announcement is in the [forum topic](https://www.riscosopen.org/forum/forums/1/topics/20699).
