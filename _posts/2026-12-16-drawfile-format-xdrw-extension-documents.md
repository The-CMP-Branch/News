---
layout: post
title: "Richard Windley Publishes DrawFile Format and XDRW Extension Documents"
date: 2026-12-16 17:00:00 +0000
summary: "Richard Windley of The Really Small Software Company has published two documents covering the RISC OS Draw file format and a proposed XDRW extension. No enhanced DrawFile module has been released; he is seeking design feedback."
tags: [documentation, software, development]
source_url: "https://www.riscosopen.org/forum/forums/5/topics/20674/posts/168785"
source_name: "RISC OS Open Forums"
---

Richard Windley of The Really Small Software Company has published two documents describing the RISC OS Draw file format and a proposed XDRW extension. He posted them on 16 December 2026 in the RISC OS Open General forum thread [Enhanced Draw rendering](https://www.riscosopen.org/forum/forums/5/topics/20674), in a [post](https://www.riscosopen.org/forum/forums/5/topics/20674/posts/168785) headed "DrawFile format and XDRW extension documents published". The documents are in the GitHub repository [ReallySmallSoftware/drawfile](https://github.com/ReallySmallSoftware/drawfile): [DrawFile format](https://github.com/ReallySmallSoftware/drawfile/blob/main/DrawFile/doc/Format.md) and [XDRW](https://github.com/ReallySmallSoftware/drawfile/blob/main/DrawFile/doc/XDraw).

## DrawFile format and XDRW

The DrawFile format document covers the whole file format, from the header through every object type. That includes the standard objects (font table, text, path, sprite, group and tagged), text areas, transformed text and sprites, JPEG, options and grid, and the DrawPlus and Vector objects: library, replicates, instances, masks, radiates, skeletons and patterns. It also lists known objects that the module does not draw.

The XDRW document describes extended objects stored inside a tagged object (tag `&1600`). They add gradients and picture paints; transparency, clipping, masks and group opacity; RGBA images, blend modes and morphs; and multiple strokes and clones. Each XDRW object carries an ordinary Draw object as a fallback, so older software still draws something sensible.

Both documents give exact byte layouts, the maths needed to reproduce the picture, and when a reader should fall back. They do not prescribe how to rasterise. Windley writes that anyone writing a reader, writer or converter should be able to work from them alone.

## Background

The [thread](https://www.riscosopen.org/forum/forums/5/topics/20674) began on 15 November 2026, after Windley's [SVGDraw]({{ '/2026/11/06/svgdraw-svg-to-draw-converter/' | relative_url }}) converter. He showed SVGs converted with SVGDraw: on the left, rendered by an enhanced DrawFile module; in the middle, the same pictures with the standard renderer; and on the right, the enhanced files loaded in !Draw, showing fallback rendering for applications that do not use the DrawFile module.

Matthew Phillips of RiscOSM replied that a specification developed collaboratively would help avoid everyone going off in different directions. He noted that Vector and DrawPlus both enhance the Draw format, that Cerilica Vantage made many enhancements (including colour management), and that ArtWorks already supports transparency, including applying it to a whole group of objects. He also said any enhancements would need to be officially registered, as RiscOSM has done for map metadata objects, in order to guarantee interoperability.

This site previously covered Windley's related [Velarcet]({{ '/2026/12/10/velarcet-vector-drawing-app-risc-os/' | relative_url }}) drawing application, which began as an experiment to extend the Drawfile format.

## Feedback invited — nothing released yet

No enhanced DrawFile module has been released. In a [follow-up the same day](https://www.riscosopen.org/forum/forums/5/topics/20674/posts/168790), Windley told Phillips that nothing has been released yet, although the work is running locally, and that he is seeking comments and feedback on the design of the extensions — including any overlap with existing extensions — before releasing anything.

Discussion continues in the [Enhanced Draw rendering](https://www.riscosopen.org/forum/forums/5/topics/20674) thread.
