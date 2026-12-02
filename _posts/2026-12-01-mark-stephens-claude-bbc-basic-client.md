---
layout: post
title: "The Icon Bar Opens Its 2026 Advent Calendar with Mark Stephens' !Claude"
date: 2026-12-01 17:00:00 +0000
summary: "The Icon Bar has opened its 2026 RISC OS Advent Calendar with Mark Stephens' unofficial !Claude, a vibe-coded BBC BASIC desktop client for Anthropic's Claude on RISC OS 5."
tags: [software, ai, advent-calendar]
source_url: "https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Mark_Stephens_vibe_codes_Claude/index2433.html"
source_name: "The Icon Bar"
image: /assets/images/claude-riscos-desktop.jpg
image_alt: "!Claude conversation and Choices windows on a RISC OS 5 desktop, with a PackMan error screenshot attached"
---

The Icon Bar opened its 2026 RISC OS Advent Calendar on 1 December 2026 with [RISC OS 'Advent' Calendar 2026 - Mark Stephens vibe codes !Claude](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Mark_Stephens_vibe_codes_Claude/index2433.html), posted by Mark Stephens at 07:56. In the teaser he writes that he wanted an experiment to explore the pros and cons of vibe coding, and to be able to use AI on RISC OS. This site noted the calendar's [call for contributions]({{ '/2026/11/22/tib-2026-advent-calendar/' | relative_url }}) on 22 November.

!Claude is an unofficial BBC BASIC desktop client for Anthropic's Claude, written for RISC OS 5. The code is public at [markee174/claude-riscos-client](https://github.com/markee174/claude-riscos-client) under the Apache License 2.0, described there as "A vibe coded Claude client app for RISC OS written in BBC BASIC". It is not affiliated with or endorsed by Anthropic.

[![!Claude conversation and Choices windows on a RISC OS 5 desktop, with a PackMan error screenshot attached]({{ '/assets/images/claude-riscos-desktop.jpg' | relative_url }}){: width="960" height="600" loading="lazy"}]({{ '/assets/images/claude-riscos-desktop.jpg' | relative_url }})

*!Claude on RISC OS 5, with a PackMan error screenshot attached to the conversation. Screenshot: Mark Stephens, [The Icon Bar](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Mark_Stephens_vibe_codes_Claude/index2433.html).*

In the calendar article, Stephens shows the application after he took a screenshot of a message from PackMan and dragged it onto !Claude to ask what it meant. He will talk about the project at WROCC on Wednesday 13 January 2027, as already listed in this site's [December meetings note]({{ '/2026/11/22/risc-os-user-group-meetings-december-2026/' | relative_url }}): *Vibe coding !Claude, a BBC BASIC application for RISC OS*.

## !Claude 0.12

The latest release is [!Claude 0.12](https://github.com/markee174/claude-riscos-client/releases/tag/Claude-0.12) (tag Claude-0.12, 29 November 2026). Attached Sprite, BMP, TIFF or PCX images are converted to JPEG with ChangeFSI in the background before being attached. If ChangeFSI cannot convert a file, !Claude reports what ChangeFSI said.

## What it does

The [README](https://github.com/markee174/claude-riscos-client) describes an icon-bar icon and a conversation window. Requests run through curl in a TaskWindow, so the desktop keeps multitasking while a reply is fetched. There is no streaming: replies appear when they are complete. Markdown is shown as typed, and characters outside Latin-1 appear as `?`.

Saved conversations can be kept with F3. Text can be selected and copied. Save reply and Save code are in the window menu; BBC BASIC from a reply is saved as BASIC text, ready to run. Conversations can also be exported as text. Interactive help is provided.

Files can be attached by dragging them onto the conversation window or the icon-bar icon. Text files are sent in full; JPEG, PNG, GIF, WebP and PDF files are sent as images or documents. Up to eight files and 3MB are allowed per message. A `CLAUDE.md` file holds standing instructions sent with every message. Each reply notes the tokens it used, and a Usage window can estimate the credit left. On start-up, !Claude checks GitHub for a newer release.

## Requirements and download

!Claude needs RISC OS 5. It has been tested on a RISCOSbits FAST and an Elesar Titanium running RISC OS 5.30 and 5.31. It also needs curl with HTTPS (add the riscos.info PackMan source, then install curl), an Anthropic API key from [console.anthropic.com](https://console.anthropic.com) (pay-as-you-go API; Team and Max plans include monthly API credits), about 5.5MB of free memory, and ChangeFSI for image conversion. The README warns that the API key is stored in plain text in Choices.

Download the release zip from the [Releases page](https://github.com/markee174/claude-riscos-client/releases), not the green Code button, so RISC OS file types are kept.
