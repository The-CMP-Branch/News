---
layout: post
title: "GitHub's Linguist to Recognise ARM Assembly and BBC BASIC, Thanks to Ben Avison"
date: 2026-11-29 16:55:00 +0000
summary: "Ben Avison's pull request adding ARM Assembly and BBC BASIC to GitHub Linguist was merged on 26 November 2026. The languages will appear on GitHub after the next Linguist release is deployed; RISC OS Open says the same change should later fix language statistics on its GitLab."
tags: [development, rool]
source_url: "https://github.com/github-linguist/linguist/pull/8337"
source_name: "GitHub Linguist"
---

GitHub's language detector, [Linguist](https://github.com/github-linguist/linguist), will recognise ARM Assembly and BBC BASIC. Ben Avison ([bavison](https://github.com/bavison)) opened pull request [Add ARM Assembly and BBC BASIC languages](https://github.com/github-linguist/linguist/pull/8337) on 14 November 2026; it was merged on 26 November.

The syntax highlighting grammars come from his [language-riscos](https://github.com/bavison/language-riscos) repository. Its licence is MIT, with the copyright line "Copyright (c) 2019-2026 Ben Avison". The grammars are ports of the Rouge lexers he contributed earlier for the same languages (`armasm` and `bbcbasic`).

## The two languages

**ARM Assembly** is the syntax accepted by Arm's own assemblers — SDT, ADS, RVCT, Keil MDK and Arm Compiler 5 `armasm` — and by the RISC OS ObjAsm assembler. Linguist currently treats `.s` files as GNU assembly. The new language sits in the Assembly group, alongside Unix Assembly and Motorola 68K Assembly.

**BBC BASIC** is the dialect that began on the BBC Micro and is still maintained on RISC OS, Brandy/Matrix Brandy, BBC BASIC for Windows/SDL, and the Agon Light. Plain-text sources commonly use `.bas`.

Heuristics only claim a file when it contains constructs unique to the language:

- `.s` files become ARM Assembly if a line uses the `AREA`, `ROUT` or `GET` directive in the opcode field
- `.bas` files become BBC BASIC if they contain `DEFPROC`/`ENDPROC`, one of the keywords `ADVAL`, `GCOL`, `OSCLI` or `VDU`, `BGET#`/`BPUT#`, or the inline assembler (`[OPT`)

Avison writes that existing `.s`/`.S` and `.bas` samples keep their current classification.

## CMHG not included

The pull request supersedes [#8318](https://github.com/github-linguist/linguist/pull/8318). That earlier request, and an earlier form of #8337, also covered CMHG. Linguist's maintainer asked for CMHG to be removed because its usage on GitHub did not meet the project's requirements. It is not in the merged change.

## Not on GitHub yet

The languages will not appear on GitHub until the next Linguist release has been made and deployed. The latest release is [v9.7.0](https://github.com/github-linguist/linguist/releases/tag/v9.7.0), published on 26 August 2026.

## ROOL GitLab

GitLab also uses Linguist. On 29 November 2026, James Byrne posted in RISC OS Open's [GitLab Server](https://www.riscosopen.org/forum/forums/1/topics/20625) announcements topic that ROOL's GitLab can no longer be customised to recognise BBC BASIC and ARM assembler, so language statistics are wrong for many projects for now. He said the fix has been accepted upstream by Linguist and should eventually reach a future GitLab release, but that may be some months away.

This site previously covered the [GitLab server upgrade]({{ '/2026/11/06/rool-gitlab-server-upgraded-after-security-flaw/' | relative_url }}) announced in the same topic.

Byrne also said the ROOL GitLab is fully operational and will in future be kept strictly up to date, with more frequent updates. If the server returns a 503, an update is probably running and it should be back in 5–10 minutes. ROOL is now using Anubis for protection against abusive scrapers; the Anubis logo may appear briefly on a first visit. Problems should be reported to RISC OS Open's Code Submissions email address.
