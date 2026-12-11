---
layout: post
title: "MusicBox 1.19 Brings a Music Library, Internet Radio and Media Servers to RISC OS 5"
date: 2026-12-11 17:05:00 +0000
summary: "RISC OS Technologies has released MusicBox 1.19 for 32-bit RISC OS 5, a desktop music player with an album-art library, playlists, internet radio, DLNA/UPnP media server browsing and a 10-band equaliser."
tags: [software, music, audio]
source_url: "https://www.riscosopen.org/forum/forums/1/topics/20713"
source_name: "RISC OS Open Announcements"
image: /assets/images/musicbox-1-19-riscos5.png
image_alt: "MusicBox on RISC OS showing an album grid with cover art, the player bar at the top and the Audio settings window with the equaliser"
---

RISC OS Technologies has released MusicBox 1.19 for 32-bit RISC OS 5, a desktop music player that brings together a local music library, internet radio and network media servers. The release was announced on 11 December 2026 in the RISC OS Open Announcements forum topic [MusicBox for RISC OS 5](https://www.riscosopen.org/forum/forums/1/topics/20713), where it is described as part of RISC OS Developments' RISC OS Renaissance releases from the 64-bit work.

[![MusicBox on RISC OS showing an album grid with cover art, the player bar at the top and the Audio settings window with the equaliser]({{ '/assets/images/musicbox-1-19-riscos5.png' | relative_url }}){: width="1400" height="786" loading="lazy"}]({{ '/assets/images/musicbox-1-19-riscos5.png' | relative_url }})

*MusicBox 1.19 on RISC OS 5, showing the album grid, the player bar and the Audio settings window. Image: RISC OS Technologies.*

## Library and playback

Users point MusicBox at their music folders and can then browse by artist, album, song, genre or folder. Albums are shown in a grid with cover artwork, and search and sorting help find a track quickly. Music can be added to a play queue or to playlists, and M3U or PLS playlists can be dragged in. Local playback supports MP3, FLAC, Ogg Vorbis, WAV and AIFF, with gapless playback and an optional crossfade.

## Radio and media servers

MusicBox can tune in to internet radio stations and keep a list of favourites, and it can browse DLNA/UPnP media servers on the local network. It can use artwork stored in music files or alongside them, and can fetch cover art where it is available.

## Controls and sound

The player bar puts transport controls, volume, track information, seeking and a visualiser within reach, and a mini player is available for a smaller window. Audio settings include a 10-band equaliser, bass boost and surround modes, and changes can be heard immediately.

## Download

MusicBox 1.19 for 32-bit RISC OS 5 can be downloaded as a [ZIP file](https://www.riscostechnologies.co.uk/downloads/MusicBox-1.19-RISCOS5-32bit.zip). The ZIP includes the application, help, source code and licence notices; the announcement notes that the source is released under the Apache 2.0 licence. Internet radio and network media servers need the RISC OS Internet module, and HTTPS radio stations also need SecureSockets2.
