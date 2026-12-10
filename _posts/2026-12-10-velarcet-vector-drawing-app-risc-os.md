---
layout: post
title: "Richard Windley Introduces Velarcet, a New Vector Drawing Application for RISC OS"
date: 2026-12-10 17:05:00 +0000
summary: "Richard Windley of The Really Small Software Company has introduced Velarcet, a new native RISC OS vector drawing application that began as an experiment to extend the Drawfile format. No release date has been announced."
tags: [software, graphics, advent-calendar]
source_url: "https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Richard_Windley_introduces_Velarcet/index2440.html"
source_name: "The Icon Bar"
image: /assets/images/velarcet.png
image_alt: "Several Velarcet drawing windows on a RISC OS desktop, including a red MG Midget illustration and smaller windows of shapes, fills and colour"
---

The Icon Bar's 2026 RISC OS Advent Calendar continued on 10 December 2026 with [RISC OS 'Advent' Calendar 2026 - Richard Windley introduces Velarcet](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Richard_Windley_introduces_Velarcet/index2440.html), posted by Mark Stephens at 09:00. Richard Windley of The Really Small Software Company describes Velarcet as a new vector drawing application for RISC OS, which began as an experiment to extend the Drawfile format.

No release date has been announced. Windley hopes to make an initial release available "soon-ish". The first release will use standard Drawfiles while the proposed Drawfile extensions are open for community feedback.

[![Several Velarcet drawing windows on a RISC OS desktop, including a red MG Midget illustration and smaller windows of shapes, fills and colour]({{ '/assets/images/velarcet.png' | relative_url }}){: width="1680" height="1050" loading="lazy"}]({{ '/assets/images/velarcet.png' | relative_url }})

*Velarcet. Image: Richard Windley / The Icon Bar.*

Velarcet is meant to include all of Draw's existing functionality, plus editable shapes and paths, layers, grids and guides. It will import SVG, Vector and WMF files, and export SVG and sprites. It has been built from the ground up as a native RISC OS application, with memory efficiency and RISC OS conventions in mind. Many features are implemented as plugins, so third-party developers can add their own tools.

Devin AI assisted development, alongside manual code review, hands-on testing and thousands of automated tests.

## Drawfile extensions and plugins

The proposed Drawfile extensions already support gradient and picture fills, transparency, clipping, masks, blend modes and text on paths. Velarcet also has live effects such as drop shadows and perspective, and shape generators for spirals, gears and more. Plugins provide ArtWorks import and limited PDF import.

Where possible, advanced objects include a fallback so that standard Drawfile renderers can still display them. A flattened copy of a whole drawing can also be saved as a standard Drawfile.

Once the extensions are ready, an updated Drawfile module will be released with full source code, so other applications that use the module can take advantage of the new features. There is already a plugin that brings support to Ovation Pro.

## Testing

Most testing has been on RISC OS 6 under RPCEmu, and on RISC OS 5 on an original Raspberry Pi Model B. A native 64-bit build is also planned.

This site previously covered Windley's [SVGDraw]({{ '/2026/11/06/svgdraw-svg-to-draw-converter/' | relative_url }}) converter, and the calendar's [call for contributions]({{ '/2026/11/22/tib-2026-advent-calendar/' | relative_url }}).

Source: [The Icon Bar](https://www.iconbar.com/articles/RISC_OS_Advent_Calendar_2026_-_Richard_Windley_introduces_Velarcet/index2440.html)
