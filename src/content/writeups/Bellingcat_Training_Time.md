---
title: Training Time
event: Bellingcat
date: 2026-03-10
topics:
  - Event research
  - Geolocation
lang: fr
---

![[20260310153431.png]]

```
Image credit: ARIJ Network

Following the creation of Bellingcat in 2014, the first few years were focused on publishing investigations, and running training sessions.

In December 2017, Christiaan Triebert hosted a workshop as a representative of Bellingcat. The image above shows Christiaan at that event.

**Your task is to identify the name of the room seen in the photo (answer format: The Name Of The Room).**

Puzzle by [Sofia Santos](https://gralhix.com/list-of-osint-exercises/)
```

---

Plusieurs information semblent importantes dans l'énoncé, on nous donne le mois et l'année où la photo a été prise, le cadre de l'évènement et son organisateur.
On cherche donc le lieu où a eu lieu un Workshop organisé par **Christiaan Triebert** en **Décembre 2017**.

En cherchant ces mots clés on tombe rapidement sur [ce site](https://arij10thannualforum2017.sched.com/event/Cf6S/investigating-war-and-conflict-with-digital-information-hosted-by-bellingcat-br-hosted-by-bellingcat-tqswy-wqy-hrwb-wmntq-nz-blmlwmt-lrqmy) qui semble répertorier des événements, et notamment un qui semble nous intéresser: 

![[20260310153915.png]]

En cliquant sur cet évènement, on retrouve le lieu où il se tenait:

![[20260310154025.png|300]]
Le lieu nous est même donné sur Google Maps, mais les coordonnées fournies pointent vers l'Australie, qui semble incohérent. 

![[20260313135940.png|400]]

En voulant en apprendre plus sur le 10ème forum annuel de l'ARIJ, je retombe sur le même site mais cette fois sur un page avec une **Venue Map** :

![[20260310155155.png|300]]

Certaines conférence aurait eu lieu à l'adresse suivante: `Dead Sea Road, Swemeh 11180, Jordan`, donc le forum semble avoir eu lieu en Jordanie.

En cherchant "Al Diwan 1 @ Floor G jordanie", je trombe sur [cette page](https://movenpick.accor.com/en/middle-east/jordan/dead-sea/resort-dead-sea/meeting-rooms/al-diwan.html) du site de l'hôtel Movepick, Al Diwan serait donc le nom d'une des meetings rooms de l'hotel, mais cette réponse n'est pas accepté. En continuant de regarder, le tombe sur [cette autre meeting room](https://movenpick.accor.com/en/middle-east/jordan/dead-sea/resort-dead-sea/meeting-rooms/the-grand-ball-room.html), et là tout semble matcher, de la couleur des murs au pattern de la moquette :

![[20260310163332.png]]

#### FLAGS: `The Grand Ball Room`
