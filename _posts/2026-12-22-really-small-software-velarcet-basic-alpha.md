---
layout: post
title: "The Really Small Software Company Announces Velarcet Basic Alpha Release"
date: 2026-12-22 08:05:00 +0000
summary: "Richard Windley of The Really Small Software Company has announced an alpha release of Velarcet, a new native RISC OS vector illustration application built around the Drawfile format, initially featuring Velarcet Basic."
tags: [software, graphics, release]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20734"
source_name: "RISC OS Open Announcements"
---

On 22 December 2026 at 07:27 UTC, Richard Windley of The Really Small Software Company announced an alpha release of Velarcet on the RISC OS Open Announcements forum. The announcement is post 168943 in [topic 20734](https://www.riscosopen.org/forum/forums/1/topics/20734). This follows this site's [preview on 10 December]({{ '/2026/12/10/velarcet-vector-drawing-app-risc-os/' | relative_url }}), when no release date had been announced.

The alpha contains the Velarcet Basic feature set only. Windley notes that thorough testing is not yet complete and help documentation is still being finalised, and invites user feedback.

Velarcet is built around the Drawfile format. Drawings remain readable in any Drawfile application, though they may not be editable there.

## Velarcet Basic

The announced Basic features are:

- Pen, Closed pen and Freehand tools with precise point editing
- Live rectangles, ellipses, polygons and stars
- Arc and four-point curve tools
- Path operations: Union, Difference, Intersection, Exclusion and Stroke to path
- Flat colours, swatches and a Dropper
- Line widths, joins, caps and dashes
- Text, text areas and tables
- Sprites and JPEGs
- Layers, grids, guides, aligning, distributing and transforming
- Import of Vector, WMF and DrawJSON files
- Export of SVG, sprites and text
- Printing of files

## Velarcet Pro

Velarcet Pro is outlined as a future full extended edition and is not included in this Basic alpha. It will add extended Drawfile features drawn by an enhanced DrawFile renderer whose module and format specification will be released as open source.

Features listed for Pro include gradients and picture fills; opacity for fills, lines and groups; clips, masks and fades; blend modes; morphs; several lines on a path; text on a path; repeats, radiates and clones; PNG pictures kept compressed; live effects (shadows, distortions, text styles and colour effects); spirals, spirographs, gears, graph paper and polar grids; trace (converting images into editable paths in black and white, greys or full colour); and ArtWorks and PDF import.

The announcement is in [ROOL topic 20734](https://www.riscosopen.org/forum/forums/1/topics/20734). Windley linked his [Velarcet product page](https://www.reallysmall.co.uk/Pages/categories/riscos/graphics/velarcet.php).
