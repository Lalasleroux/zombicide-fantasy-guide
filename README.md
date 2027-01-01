# Grimoire de table

**En ligne : https://lalasleroux.github.io/zombicide-fantasy-guide/**

Guide des règles pour la gamme fantasy de Zombicide. On coche ses boîtes, la page n'affiche que les règles qui s'appliquent.

- **Apprendre** : les règles dans l'ordre où on les explique à table.
- **Consulter** : tout le contenu, avec recherche, tableau des zombies et compétences.
- **Inviter** : compose un lien à envoyer aux joueurs, avec le nom de la partie, la date, un message et seulement les règles à connaître (l'essentiel est coché d'office). Tout est contenu dans le lien, rien n'est stocké en ligne.
- **Personnages et compétences** (`survivants.html`) : les 17 Survivants de Black Plague, Green Horde et Hero Box 1, et toutes les compétences de ces deux boîtes de base. PDF à imprimer dans `pdf/`.
- La sélection est dans l'adresse. Exemple : `index.html#bp+gh+boss` (la première boîte est la base suivie).

## Boîtes couvertes

Bases : Black Plague (`bp`), Green Horde (`gh`), White Death (`wd`).
Extensions : Wulfsburg, No Rest for the Wicked, Friends and Foes, Eternal Empire.
Packs : Horde Box, Zombie Bosses, Rat King & Swamp Troll, Murder of Crowz, Deadeye Walkers, Notorious Plagued Characters, Crossfire, Divine Beasts, Climbers & Terrorcotta.

Les Survivants des Hero Box et Special Guest Box n'ajoutent pas de section : leurs pouvoirs sont sur leurs cartes.

## Fonctionnement

HTML, CSS et JavaScript sans dépendance ni compilation. Ouvrir `index.html` suffit ; GitHub Pages peut servir le dossier tel quel.

- `data.js` : règles, zombies, compétences, et la condition d'affichage de chacun.
- `app.js` : interface.
- `survivors.js` : Survivants et textes détaillés des compétences.
- `impression.html` : source des PDF (`#competences` et `#fiches`), à réexporter en A4 sans marges après une modification.
- `node test.js` : vérifie toutes les combinaisons de boîtes.

## Sources et limites

Les noms français des compétences sont dans `noms.js`. Un `*` signale une traduction du projet, faute de source dans l'édition française : à corriger avec les livrets.

Règles résumées et reformulées d'après les livrets publiés par l'éditeur, liés en bas de page selon la sélection. À vérifier avec le matériel physique : Deadeye Walkers, Murder of Crowz et Notorious Plagued Characters, dont le livret fantasy n'est pas en ligne.

Les compétences de chaque Survivant viennent du wiki Zombicide et d'un tableur de joueurs, qui concordent. Seule Seli a pu être comparée au livret officiel.

Projet non officiel, sans lien avec les ayants droit de Zombicide.
