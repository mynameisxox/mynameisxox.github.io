
```
A Chinese student who had been living in France for a year to study French recently returned to her home country for a short one-week vacation. A few days later, her body was found lifeless in a park in China. Local authorities are struggling to understand what happened to her. Before her disappearance, the young woman was very active on social media. Your mission is to retrace her steps and discover which park her body was found in. The victim’s name was Lin Xiayu, and she used the username LinXiayu35170 on social media. Flag format: MCTF{Xxxx_Xxxx}
```

Plusieurs informations importantes sont ici exploitables, la plus importante étant son nom d'utilisateur sur les réseaux sociaux. Avec des outils tels que **sherlock** ou **user-scanner**, on trouve vite un compte X:

![[20260315191357.png|400]]

Ce compte possède plusieurs posts, dont un qui possède une réponse de la part d'un compte suspect: 

![[20260315191530.png|400]]

Un compte GitHub existe avec le même nom d'utilisateur que ce compte, à savoir **@heaprunner**. 
![[20260315192214.png|300]]

Sur ce compte GitHub, on peut trouver un repository, dans les commit de ce repository, on peut trouver deux commits importants: le premier a servi a supprimé des coordonnées (latitudes, longitudes), le deuxième remplace `athlete = "lulu kicourt"` par `self.runner = "lulu kicourt"`. Les coordonnées pointent vers le district de Congtai, situé en chine, ce qui nous donne un premier indice. Mais c'est le deuxième commit qui permet de passer à l'étape suivante.

"Runner", ce mot nous fait tout de suite penser à **Strava**, une application souvent utilisé en OSINT car les profils des coureurs sont très souvent publics. Et en effet, en tapant "lulu kicourt", on tombe sur un profil, dont la dernière activité est située en chine !

![[20260315192705.png|200]]

Il ne reste plus qu'à trouver les parcs situés autour de l'itinéraire du compte, et voilà le flag entre nos mains.

#### FLAG: `MCTF{Zhaoyuan_Park}`
