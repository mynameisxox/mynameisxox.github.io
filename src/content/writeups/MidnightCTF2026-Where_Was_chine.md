---
title: Where Was Chine
event: Midnight CTF 2026
date: 2026-03-15
topics:
  - Social media
  - Strava
lang: en
---

```
A Chinese student who had been living in France for a year to study French recently returned to her home country for a short one-week vacation. A few days later, her body was found lifeless in a park in China. Local authorities are struggling to understand what happened to her. Before her disappearance, the young woman was very active on social media. Your mission is to retrace her steps and discover which park her body was found in. The victim’s name was Lin Xiayu, and she used the username LinXiayu35170 on social media. Flag format: MCTF{Xxxx_Xxxx}
```

---

Several important pieces of information can be exploited here, the most important being her username on social media. With tools such as **sherlock** or **user-scanner**, you quickly find an X account:

![[20260315191357.png|400]]

This account has several posts, including one with a reply from a suspicious account:

![[20260315191530.png|400]]

A GitHub account exists with the same username as this account, namely **@heaprunner**.

![[20260315192214.png|300]]

On this GitHub account, you can find a repository. In the commit history of that repository, two important commits can be found: the first was used to delete coordinates (latitude, longitude), the second replaces `athlete = "lulu kicourt"` with `self.runner = "lulu kicourt"`. The coordinates point to the Congtai district, located in China, which gives us a first clue. But it is the second commit that allows us to move on to the next step.

"Runner" — this word immediately makes us think of **Strava**, an app commonly used in OSINT since runners' profiles are very often public. And indeed, by searching "lulu kicourt", we come across a profile whose latest activity is located in China!

![[20260315192705.png|200]]

All that remains is to find the parks located along the account's route, and the flag is ours.

#### FLAG: `MCTF{Zhaoyuan_Park}`
