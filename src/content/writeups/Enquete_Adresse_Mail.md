---
title: D'une adresse mail anonyme à une identité
event: Enquête perso
date: 2026-07-10
topics:
  - Email
  - Username pivot
  - Social media
lang: fr
---

```
Un ami me donne comme point de départ une adresse Gmail sans nom ni prénom.
Objectif: me mettre en situation et retrouver autant d'informations que possible.
```

---

Pendant un cours, un ami a voulu voir ce que j'étais capable de trouver sur lui en faisant de l'OSINT. Il m'a donc donné son adresse mail, qui utilise un pseudonyme. Cet article montre les différentes étapes d'investigation qui m'ont permis de revenir vers lui une heure plus tard avec une photo de toute sa famille.

Pour des raisons évidentes, le pseudo est remplacé dans ce writeup par `kxlmor` (et ses variantes), les captures sont floutées, et d'autres sont volontairement omises car elles montrent la personne ou des membres de sa famille.

Mon point de départ est donc l'adresse `kxlmor@gmail.com`. Premier réflexe avec une adresse mail: regarder sur quels sites elle est inscrite. **User-Scanner** permet de le vérifier sans que la personne ne reçoive quoi que ce soit:

![[20260311115153.png|500]]

Des comptes X, Pinterest et Facebook existent avec cette adresse. Mais surtout, l'adresse elle-même nous donne un pseudo: `kxlmor`. Tentons donc **Sherlock** avec:

![[20260311114758.png|500]]

Beaucoup de résultats, mais la plupart des comptes sont vides. Le GitLab ne contient rien, à part un nom d'affichage: `Kxlm0r`, une première variante du pseudo. À ce moment, c'est un élément anodin qui va me permettre de pivoter: le compte X `kxlmor` a une bannière intéressante:

![[20260311111708.png|500]]

Sur le poignet, on peut lire "Je t'aime" suivi d'un prénom (flouté ici) qui ressemble beaucoup au pseudo: `Kalmor`. On a donc trois variantes à creuser.

Relançons Sherlock sur les variantes:

![[20260311115327.png|500]]

Avec `Kalmor`, on tombe sur des comptes GitHub, Codeforces et LeetCode. Et LeetCode affiche directement le prénom et le nom de la personne. À partir de là, l'adresse n'est plus anonyme du tout.

Le nom complet mène à un profil LinkedIn: une école d'ingénieurs en informatique, avec l'année de promo. En cherchant ce nom sur Google, on trouve ensuite:

- le compte rendu d'une finale de concours d'informatique;
- un classement de challenge de programmation entre écoles;
- la liste des membres du BDE de son école;
- une page de son ancienne université;
- des PDF de résultats de la Fédération Française des Échecs.

![[20260311115913.png|500]]

Ces PDF sont les plus intéressants: les classements d'échecs donnent le club de chaque joueur. Il y est inscrit depuis au moins 2013, ce qui donne la ville où il a sans doute grandi.

Dernière étape: le nom de famille est rare. En le cherchant sur LinkedIn et Facebook, je retrouve deux frères (avec leur ville), des photos de famille publiques, le nom de sa mère, un cousin, et même les résultats du brevet de l'un des frères dans un PDF publié par son collège.

Bilan: en une heure, une adresse Gmail sans nom ni prénom donne un nom complet, une école, la ville où il a grandi et une bonne partie de sa famille.
