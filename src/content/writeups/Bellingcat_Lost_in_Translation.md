---
title: Lost in Translation
event: Bellingcat
date: 2026-03-13
topics:
  - Audio
  - Translation
lang: en
---

![[d0a255a6-22c4-4bb4-8487-49876934d4b2.wav]]

```
Some conversations can be difficult to understand when you don't speak the language. Even if you do, without context, it can be hard to track down.

**In which city was this audio recorded?**

Puzzle by [Merel and Galen, Bellingcat](https://www.bellingcat.com/)
```

---

We are given a 30-second audio clip of several people speaking Russian. The first step is to transcribe it in order to translate what's being said. I used ElevenLabs, and here is the transcription:
```
В последнее время вы сейчас проводите очень активную внешнеполитическую деятельность. 
Я подумал, что лучше всего, чтобы встретиться с вами не в Пхеньяне здесь, потому что вы можете немного отдохнуть здесь. И еще вот вы являетесь первым иностранным гостем для нашего города, и он-- мне очень приятно, что здесь мы встречаемся с вами. 
Первым был посол.
[смех]
```

Which translates to:
```
You have been very active in foreign policy lately.
I thought it would be best to meet you here, and not in Pyongyang, because you can relax a little more here. You are also the first foreign guest to visit our city, and I am very pleased that we are meeting here.
The ambassador was the first.
[laughter]
```

Some versions of the transcription replace *"city"* with *"hotel complex"*.

The speakers are clearly close to the political world, the meeting appears to take place in North Korea since Pyongyang was mentioned as an alternative location, and one of the men is a foreigner who seems connected to an ambassador, presumably a Russian one, who had already visited the city previously, unlike the current guest.

I first searched `north korea russian ambassador visits city`, then, recalling the alternative transcription, replaced *"city"* with *"hotel complex"*. This returned several interesting results, including [this one](https://www.themoscowtimes.com/2025/06/26/north-korea-targets-russian-tourists-with-new-beach-resort-a89577):

![[20260313140428.png]]

This reveals that the Russian ambassador attended the inauguration of a hotel complex in the city of Wonsan during the summer of 2025.

#### FLAG: `Wonsan`
