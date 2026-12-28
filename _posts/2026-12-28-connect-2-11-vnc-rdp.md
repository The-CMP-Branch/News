---
layout: post
title: "Connect 2.11: VNC/RDP remote desktop and AI Control"
date: 2026-12-28 07:53:00 +0000
summary: "RISC OS Technologies has released Connect 2.11 for 32-bit RISC OS and macOS, with Connect 2.00 for the Risc PC, Windows, Linux and FreeBSD, adding VideoX 0.11 sprite plotting, an AI Transfer window with pause and resume, and AI Control for testing from AI clients."
tags: [software, networking]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20750"
source_name: "RISC OS Open Announcements"
---

On Sunday 27 December 2026 at 17:56 UTC, RISC OS Technologies announced [!Connect VNC/RDP with AI Control](https://www.riscosopen.org/forum/forums/1/topics/20750) on RISC OS Open Announcements. Connect is a VNC and RDP remote-desktop application: a RISC OS desktop can be used from another computer, or a remote desktop can be used from RISC OS. The forum post gives the example of opening the Filer, dragging a document into an application, and using Select, Menu and Adjust from a remote viewer.

Downloads and setup are on the RISC OS Technologies [Connect](https://www.riscostechnologies.co.uk/content/downloads/connect/) page, which the forum post links as "Connect downloads and setup".

The announcement offers Connect 2.11 for 32-bit RISC OS and macOS, alongside Connect 2.00 for the Risc PC, Windows, Linux and FreeBSD. The vendor download page also lists Connect 2.11 for 64-bit RISC OS.

## What is new in 2.11

The RISC OS editions include VideoX 0.11 from RISC OS 10 for faster sprite plotting. RISC OS Technologies says it verified the accelerated plotting path on physical 32-bit hardware. The 32-bit module uses scalar code. If an older VideoX is already resident, the version should be checked with `VideoXInfo` after a clean boot.

The AI Transfer window shows percentage copied, transfer speed and estimated time remaining for files, folders and wildcard copies. A job can be paused, resumed or cancelled, including copies handled by !Terminal. Estimates update as data arrives.

## Platforms and downloads

Choose the build for the operating system from the [Connect downloads](https://www.riscostechnologies.co.uk/content/downloads/connect/) page. For RISC OS, extract !Connect and !Terminal together using a ZIP extractor that preserves RISC OS ARC0 file types, then run !Connect and use its icon bar menu to choose the viewer or start sharing.

**Connect 2.11**

- **RISC OS 32-bit** — VNC, RDP, AIControl and !Terminal (`Connect2.11-RISCOS32.zip`, 2.9 MB)
- **RISC OS 64-bit** — VNC, RDP, AIControl and !Terminal (`Connect2.11-RISCOS64.zip`, 3.6 MB), listed on the vendor page
- **macOS** — universal installer for Intel and Apple silicon (`Connect2.11-macOS-Installer.pkg`). RISC OS Technologies says it fixes file permissions that could prevent launch after installation. The installer is Developer ID signed; Apple notarisation is pending and Gatekeeper may block installation
- **AI skill and !Terminal kit** — one Connect control skill for Cursor, Claude Desktop, Claude Code and Codex, with a Python MCP bridge, a setup helper, a first-connection guide and !Terminal for all three RISC OS architectures (`Connect2.11-AI-Skill.zip`, 1.2 MB). No other skills are included. Python 3.10 or later is recommended

**Connect 2.00**

- **Risc PC 26-bit** — legacy VNC edition with interactive AIControl and !Terminal (`Connect2.00-RISCOS26.zip`, 112 KB). RDP and structured command output are unavailable; terminal work uses screenshots and keyboard input
- **Windows x64** — setup program (`Connect2.00-Windows-Setup.exe`) or ZIP (`Connect2.00-Windows.zip`). The installer is unsigned and has not been tested on a native Windows machine
- **Debian and Ubuntu amd64 / arm64** — `.deb` and ZIP packages; use an X11 session for desktop sharing
- **FreeBSD** — source installer for X11 (`Connect2.00-FreeBSD.zip`). Requires a local build; native FreeBSD testing is outstanding

SHA-256 checksums for all downloads are on the same page.

## First connection and AI Control

Start sharing on the computer to be controlled, select the same protocol on the viewer, and enter the address and port shown by the server. The vendor page says VNC normally uses port 5900 and RDP uses 3389, with RDP requiring a login.

AI Control is included so testing from Claude or another AI client is straightforward. Claude or Codex, with the included skill, can connect to a RISC OS machine to test new apps, edit code and do automated testing. Enable AI control in !Connect, extract the kit on the computer running the AI client, and open `connect-integration/references/first-connection.md`. The helper generates settings for the client.

AIControl is optional and uses a separate port, normally 7923. RISC OS Technologies warns that anyone who can reach an unprotected listener can control the machine, and that AIControl and classic VNC should be kept on a trusted private network or protected tunnel, off the public Internet, and stopped when finished.

## RISC OS on Linux

In the forum thread, DownUnderROUser asked whether Connect would work on RISC OS on Linux. Andrew Youll wrote that the RDP part should work, as it is built on his !RDPServer, which he has tested a lot on RISC OS on Linux. RISC OS Technologies replied that it has not been tested on RISC OS Linux, but there is no reason it should not work.
