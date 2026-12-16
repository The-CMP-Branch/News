---
layout: post
title: "The Really Small Software Company Updates !Mermaid, !Markdown and !SQLTool with !MerMan"
date: 2026-12-16 08:00:00 +0000
summary: "Richard Windley has updated !Mermaid, !Markdown and !SQLTool so Mermaid diagrams are a shared resource installed and managed in Configure with the new !MerMan, cutting !Markdown's memory use."
tags: [software, development]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20704"
source_name: "RISC OS Open Forums"
---

Richard Windley of The Really Small Software Company posted a further batch of updates on 15 December 2026 in the RISC OS Open Announcements forum topic [Updates from The Really Small Software Company](https://www.riscosopen.org/forum/forums/1/topics/20704). This follows this site's [earlier report]({{ '/2026/12/08/really-small-software-html-markdown-help/' | relative_url }}) of HTML and Markdown help replacing PDF manuals.

The main changes are to applications that use Mermaid diagrams: !Mermaid, !Markdown and !SQLTool. Mermaid diagrams are now a shared resource, installed and managed in Configure using the new !MerMan.

Windley writes that the installation of these apps becomes more complicated, but that the main driver was to reduce the memory usage of !Markdown by not linking all diagram types up front, as most of his apps now offer it as an option for displaying help.

Discussion continues in the [forum announcement](https://www.riscosopen.org/forum/forums/1/topics/20704).
