![[20260315193022.png|400]]

```
This image contains crucial information for an online note left by the killer.
```

On nous donne une image et on nous informe qu'une information est contenue dedans. Premier réflexe, utiliser Exiftool/Jimpl pour regarder les métadonnées: et on trouve rapidement un commentaire caché dans l'image:

```
> exiftool Downloads/planet.png
ExifTool Version Number         : 13.50
File Name                       : planet.png
[...]
Comment                         : Qv0101Ad
[...]
```

##### `Qv0101Ad`

Nous possédons donc l'information cachée dans l'image, il ne nous reste plus qu'à trouver ce qu'il faut en faire. C'est à ce moment là qu'il faut bien avoir en tête le contexte de l'exercice: "crucial information for an online note left by the killer". On doit trouver une note laissée par le tueur sur un service de note en ligne.

Après un peu de recherches, on trouve Pastebin, qui est une plateforme où chaque note possède un identifiant qui permet de la retrouver si on possède la clé. Tentons donc d'accéder à **<https://pastebin.com/Qv0101Ad>**:

![[20260315193858.png|500]]

Continuons donc notre recherche avec ce nouveau pivot: `0xForSure`. Cette chaîne de caractères peut s'assimiler à un nom d'utilisateur, alors tentons d'utiliser **User-Scanner/Sherlock**:

![[20260315194242.png|300]]

YouTube et Pinterest semblent être des faux positifgs, mais curieusement, il semble exister un compte Roblox, et en effet, il existe:

![[20260315194350.png|300]]

Rien dans la biographie, mais par contre chaque joueur Roblox possède un inventaire, et le sien semble publique, en naviguant à l'intérieur, on tombe sur un item assez particulier:

![[20260315194519.png|200]]

#### FLAG: `MCTF{R0BL0X_0N_T0P_0S1NT_M0D3}`

