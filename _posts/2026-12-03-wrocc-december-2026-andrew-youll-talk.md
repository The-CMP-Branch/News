---
layout: post
title: "Andrew Youll Talks AI-Assisted Porting at WROCC's December Meeting"
date: 2026-12-03 17:00:00 +0000
summary: "Andrew Youll gave his first WROCC talk on 2 December 2026, covering how he uses AI tools such as Claude to port software to RISC OS, from Mesa and GTK to Folio, RISC OS on Linux and RISC3D. The Icon Bar's report also mentions a WebKit-based browser playing YouTube video and work on 0 A.D."
tags: [community, events, user-groups, wrocc, andrew-youll]
source_url: "https://www.iconbar.com/articles/WROCC_December_2026_meeting_-_Andrew_Youll/index2438.html"
source_name: "The Icon Bar"
---

The Wakefield RISC OS Computer Club (WROCC) held its December meeting on Zoom on Wednesday 2 December 2026. The guest speaker was Andrew Youll, who was giving his first talk to the club. Mark Stephens has written up the evening for The Icon Bar.

According to the report, Andrew first used RISC OS at primary school, and later used Acorn machines for design projects at high school. He works as an engineer, and he came back to RISC OS through the Raspberry Pi and the community forums.

### Porting with AI help

Much of the talk was about how Andrew uses AI coding tools, mainly Claude, to build and port software. He told the club that he began by using Claude to add features he was missing from remote desktop software. From there he moved on to fixing the build environment, and then to porting Mesa and OpenGL so he could get Warzone running on RISC OS. The report says the port took four days, mostly because of UnixLib issues, and that he now keeps his own fork. He also uses a second AI tool, such as Codex, to review the code.

Next came GTK, along with hardware acceleration for the Raspberry Pi. Andrew said he wants anything he ports to feel as native to RISC OS as possible, and he showed AbiWord to demonstrate this. He described his own role as being more like a project manager for a team of AI programmers.

### Projects shown

Andrew went through several of his own projects:

- **Folio**, his PDF and document viewer for the RISC OS desktop, built on MuPDF.
- **Photography**, which is one of his main interests, so he is keen to use RISC OS for working with pictures.
- **RISC OS on Linux**, which he works on to help with development and testing. One aim is to get the Iris web browser running on it. He also explained that he runs Claude on a Mac and connects it to RISC OS over SSH.
- His latest work on 3D CAD and **RISC3D**, his GPU acceleration layer.

The report also mentions two things that haven't been formally released yet. One is 0 A.D., the open-source 3D real-time strategy game. The other is a browser built on a recent version of WebKit, which Andrew showed playing a YouTube video. He also said he has been building on Jeffrey Lee's work to get several CPU cores running under RISC OS using UnixLib pthreads.

The talk ended with questions from the audience. WROCC's next meeting is on 13 January 2027, the second Wednesday of the month, when Mark Stephens will talk about vibe coding his !Claude application.

For the full write-up, see [The Icon Bar's report](https://www.iconbar.com/articles/WROCC_December_2026_meeting_-_Andrew_Youll/index2438.html). Details of WROCC's talks are on the [WROCC website](https://www.wrocc.org.uk/).
