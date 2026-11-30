---
layout: post
title: "Jeffrey Lee Asks for Comments on Nanosecond Timer Support for RISC OS"
date: 2026-11-30 07:50:00 +0000
updated: 2026-11-30
update_note: "Jeffrey Lee reports that RISC OS 10's nanosecond timer is based on his API proposals, and that he will submit a SWI allocation request if there are no objections by the end of the week."
summary: "Jeffrey Lee has published a proposal on the RISC OS Open wiki for a 64-bit, nanosecond-resolution timer system, with new SWIs including OS_ReadMonotonicTime64 and OS_TimerControl. He now reports that RISC OS 10's nanosecond timer is based on those proposals."
tags: [development, rool]
source_url: "https://www.riscosopen.org/forum/forums/3/topics/11109/posts/168236"
source_name: "RISC OS Open forums"
---

Jeffrey Lee has returned to his long-running work on high-resolution timing for RISC OS. On 22 November 2026 he posted in the [ARM generic timer](https://www.riscosopen.org/forum/forums/3/topics/11109/posts/168236) topic in RISC OS Open's Code review forum that, "in an attempt to get this work finished", he had written up the proposed changes on the ROOL wiki as [Proposed Nanosecond Resolution Time Support](https://www.riscosopen.org/wiki/documentation/show/Proposed%20Nanosecond%20Resolution%20Time%20Support). He asked developers to read it and report any concerns or comments.

## Why change the timer?

The document explains that RISC OS has traditionally driven all of its timing — `OS_ReadMonotonicTime`, `TickerV`, `OS_CallAfter` and so on — from a timer that interrupts 100 times a second. If interrupts are disabled for more than a centisecond, ticks can be lost and time runs slow, and there is no good way to schedule a one-off event more precisely than `OS_CallAfter` allows. HAL timers beyond the one the OS uses can only serve one client at a time, with no API to claim them, and some machines may have none spare.

## The proposal

The new system is modelled on the ARM Generic Timer: a 64-bit counter that counts up from zero and effectively never wraps, can be read at any time, and can be programmed to raise an interrupt at a specific time stamp. The hardware timer is expected to run at 1 MHz or more; the kernel scales it to a 1 GHz rate for the rest of the OS and applications. On multi-core systems the counter must be shared between cores, with interrupts programmable per core. The HAL exposes the timer through a new HAL device.

Programs would see it through new APIs:

- **`OS_ReadMonotonicTime64`** returns the 64-bit, 1 GHz time.
- **`OS_TimerControl`** schedules and removes single-shot or repeating events using 64-bit time stamps, much like `OS_CallAfter`, `OS_CallEvery` and `OS_RemoveTickerEvent`. It also allows fine-tuning of the time rate (intended for system components such as the RTC module) and direct, low-overhead reads of the hardware timer's frequency and value.
- A new **`OS_Word 14`** sub-reason reads the real-time clock as a 64-bit, 1 GHz time.

The existing centisecond timers would be rebuilt on top of the new timer, so old and new APIs stay in step, and the kernel would no longer lose ticks when interrupts are left disabled: it would catch up instead. The document notes that this has to be done carefully because IOMD and Tungsten machines only have two hardware timers, one of which is currently left free for user software.

## Discussion so far

Lee left one open question: how software should detect whether the new `OS_Word` reason code is implemented. Sprow pointed to the `Service_UKWord` route used by NetTime; Lee replied on 24 November that he thought checking whether the output buffer had changed was simpler, especially for application code.

André Timmermans objected to the idea that the new SWIs could simply wrap the old centisecond ones where no better timer exists, since that would defeat the purpose for code timing sub-centisecond intervals. Lee agreed to remove that suggestion and let each program decide what to do when higher-resolution time is not available. Asked whether RISC OS Developments' RISC OS 10 work uses the same API, he said he did not know and would contact ROD to see whether common APIs should be agreed.

Lee said the code is not in the nightly builds, but all of it has been pushed to ROOL's GitLab and is linked from [Kernel merge request 63](https://gitlab.riscosopen.org/RiscOS/Sources/Kernel/-/merge_requests/63); a placeholder definition for the new `OS_Word 14` reason code in HdrSrc is still missing, so anyone building it will hit an error there.

Feedback can be given in the [forum topic](https://www.riscosopen.org/forum/forums/3/topics/11109).

*Update (30 Nov 2026):* Jeffrey Lee [replied](https://www.riscosopen.org/forum/forums/3/topics/11109/posts/168446) in the same topic that, having heard back from RISC OS Developments, RISC OS 10's nanosecond timer system is based on his API proposals. The differences that concern developers are `OS_ReadSysInfo` 69 (a provisional RISC OS 10-only API, now superseded by the provisional `OS_ReadMonotonicTime64` matching his proposal) and the threading SWIs, which RISC OS 5 does not have. He says all the important parts match, so there should not be compatibility issues between the two OS versions. If there are no objections by the end of the week he will submit an allocation request for `OS_ReadMonotonicTime64`, `OS_TimerControl` and the new `OS_Word` 14 sub-reason; there may still be tweaks afterwards.
