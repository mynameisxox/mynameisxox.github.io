---
title: My World
event: Midnight CTF 2026
date: 2026-03-16
topics:
  - Image metadata
  - Username pivot
lang: en
---

![[20260315193022.png|400]]

```
This image contains crucial information for an online note left by the killer.
```

---

We are given an image and told that information is hidden inside it. First reflex: use Exiftool/Jimpl to check the metadata — and we quickly find a comment hidden in the image:
```
> exiftool Downloads/planet.png
ExifTool Version Number         : 13.50
File Name                       : planet.png
[...]
Comment                         : Qv0101Ad
[...]
```

##### `Qv0101Ad`

We now have the information hidden in the image. All that remains is to figure out what to do with it. This is where it's important to keep the exercise context in mind: "crucial information for an online note left by the killer". We need to find a note left by the killer on an online note-sharing service.

After a bit of research, we find Pastebin, a platform where each note has an identifier that allows it to be retrieved if you have the key. Let's try accessing **<https://pastebin.com/Qv0101Ad>**:

![[20260315193858.png|500]]

Let's continue our investigation with this new pivot: `0xForSure`. This string looks like a username, so let's try using **User-Scanner/Sherlock**:

![[20260315194242.png|300]]

YouTube and Pinterest appear to be false positives, but interestingly, a Roblox account seems to exist — and indeed it does:

![[20260315194350.png|300]]

Nothing in the biography, but every Roblox player has an inventory, and this one appears to be public. Browsing through it, we come across a rather unusual item:

![[20260315194519.png|200]]

#### FLAG: `MCTF{R0BL0X_0N_T0P_0S1NT_M0D3}`
