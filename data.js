/* Contenu du guide. Chaque règle est un résumé rédigé pour ce projet, pas un extrait des livrets.
   w(c) décide si l'élément s'affiche. c.base = 'bp' | 'gh' | 'wd', c.has(id), c.classic, c.wd */
(function (root) {
  const CDN = 'https://cdn.svc.asmodee.net/production-zombicide/uploads/';
  const SITE = 'https://www.zombicide.com/';

  const products = [
    { id: 'bp', name: 'Black Plague', kind: 'core', color: '#8f2f3f', d: 'Ville médiévale, portes, cryptes et nécromanciens en fuite.', src: CDN + 'dl/rulebook-black-plague.pdf' },
    { id: 'gh', name: 'Green Horde', kind: 'core', color: '#47752f', d: 'Orques qui frappent fort, Horde en réserve, trébuchet, haies et trous d’eau.', src: CDN + 'dl/rulebook-zombicide-green-horde-mod.pdf' },
    { id: 'wd', name: 'White Death', kind: 'core', color: '#2c6f96', d: 'Siège d’une cité : gardes, remparts, chaudrons, corruption. Règles de base révisées.', src: CDN + '2026/06/rulebook-zombicide-white-death.pdf' },
    { id: 'wulf', name: 'Wulfsburg', kind: 'big', color: '#6a4a92', d: 'Loups à 3 actions, tours, équipement magique.', src: CDN + 'dl/rulebook-wulfsburg.pdf' },
    { id: 'nrw', name: 'No Rest for the Wicked', kind: 'big', color: '#55606f', d: 'Dragon nécromantique, baliste, spectres et rats.', src: CDN + 'dl/rulebook-zombicide-no-rest-for-the-wicked.pdf' },
    { id: 'ff', name: 'Friends and Foes', kind: 'big', color: '#1f7a72', d: 'Familiers, zombies au sang acide, haies et eau.', src: CDN + 'dl/rulebook-zombicide-friends-and-foes.pdf' },
    { id: 'ee', name: 'Eternal Empire', kind: 'big', color: '#996410', d: 'Chi, glace, ponts et campagne. Conçue pour White Death.', src: CDN + '2026/06/zombicide-eternal-empire-rulebook.pdf' },
    { id: 'hb', name: 'Horde Box', kind: 'pack', color: '#7b5a35', d: 'Dragon sauvage, géants, Fatty Bursters et 9 Abominations.', src: CDN + 'dl/rules-horde-box.pdf' },
    { id: 'boss', name: 'Zombie Bosses', kind: 'pack', color: '#a2452b', d: 'Ablobination, Abominatroll, Abominotaur.', src: CDN + 'dl/rules-Zombie-Bosses-Abomination-Pack-en-170221.pdf' },
    { id: 'rat', name: 'Rat King & Swamp Troll', kind: 'pack', color: '#5d6b2d', d: 'Un nécromancier et ses rats, une Abomination des eaux.', src: CDN + 'dl/rules-Rat-King-Swamp-Troll.pdf' },
    { id: 'crowz', name: 'Murder of Crowz', kind: 'pack', color: '#3d4a63', d: 'Nuées de corbeaux qui ignorent les obstacles.', src: CDN + 'dl/rules-murder-of-crowz.pdf', check: 'Seul le feuillet de la version moderne est en ligne. Vérifiez avec celui de votre boîte.' },
    { id: 'dead', name: 'Deadeye Walkers', kind: 'pack', color: '#74613b', d: 'Archers zombies, portée 0-3.', src: SITE + 'pg/deadeye-walkers/', check: 'Pas de livret officiel en ligne : règle recoupée auprès de sources de joueurs. Vérifiez vos cartes.' },
    { id: 'npc', name: 'Notorious Plagued Characters', kind: 'pack', color: '#8a3f6c', d: 'Walkers célèbres à collectionner contre un artefact.', src: SITE + 'pg/notorious-plagued-characters-1/', check: 'Règle tirée de la fiche produit, sans livret en ligne. Vérifiez vos cartes.' },
    { id: 'cross', name: 'Crossfire Pack', kind: 'pack', color: '#34695a', d: 'Gardes arbalétriers et zombies arbalétriers.', src: 'https://cdn.svc.asmodee.net/production-asmodeees/uploads/2023/12/GUF047_Rulebook_ES.pdf' },
    { id: 'divine', name: 'Divine Beasts', kind: 'pack', color: '#a5382f', d: 'Quatre Abominations successives, quatre récompenses.', src: CDN + '2026/07/rules-GUF045-Divine-Beasts.pdf' },
    { id: 'terra', name: 'Climbers & Terrorcotta', kind: 'pack', color: '#95532f', d: 'Grimpeurs et statues qui se régénèrent.', src: CDN + '2026/07/rules-GUF046-Terrorcotta.pdf' }
  ];

  const sections = [
    { id: 'but', name: 'But du jeu' },
    { id: 'prep', name: 'Mise en place' },
    { id: 'tour', name: 'Déroulé d’un round' },
    { id: 'actions', name: 'Actions' },
    { id: 'combat', name: 'Combat' },
    { id: 'bruit', name: 'Bruit et vision' },
    { id: 'zombies', name: 'Phase des zombies' },
    { id: 'spawn', name: 'Invasion' },
    { id: 'necro', name: 'Nécromanciens' },
    { id: 'niveaux', name: 'Expérience et danger' },
    { id: 'terrain', name: 'Terrain' },
    { id: 'monstres', name: 'Monstres spéciaux' },
    { id: 'allies', name: 'Alliés, engins et pouvoirs' },
    { id: 'modes', name: 'Modes et variantes' }
  ];

  const any = (...ids) => c => ids.some(i => c.has(i));
  const has = id => c => c.has(id);
  const classic = c => c.classic;
  const wd = c => c.wd;
  const all = () => true;
  const water = c => c.has('gh') || c.has('ff');
  const horde = c => c.has('gh') || c.has('ff');

  /* p : boîte d'origine ('base' = boîte de base suivie). x : détail, masqué dans le mode Apprendre.
     e : essentiel, coché d'office dans une invitation. */
  const rules = [
    // BUT
    { e: 1, s: 'but', t: 'Gagner ensemble', w: all, p: 'base', b: ['Jeu coopératif, de 1 à 6 joueurs pour 6 Survivants en général. Tout le monde gagne dès que les objectifs de la quête sont remplis.'] },
    { e: 1, s: 'but', t: 'Perdre', w: classic, p: 'base', b: ['Tous les Survivants sont éliminés.', 'Un Nécromancien s’échappe alors qu’il y a <b>6 jetons d’Invasion</b> sur le plateau.', 'Certaines quêtes ajoutent leur condition, comme la mort d’un seul Survivant.'] },
    { e: 1, s: 'but', t: 'Perdre', w: wd, p: 'base', b: ['<b>Un seul</b> Survivant éliminé suffit (les Gardes ne comptent pas).', 'La Corruption atteint la Balise.', 'Les objectifs ne peuvent plus être remplis.', 'Avoir 6 zones d’Invasion n’est plus une défaite dans cette édition.'] },

    // PREPARATION
    { s: 'prep', t: 'Installer la partie', w: all, p: 'base', b: ['Choisissez une quête, posez les dalles puis les jetons indiqués.', 'Répartissez 6 Survivants entre les joueurs. Chacun reçoit au moins une carte d’équipement de départ ; les équipements offerts par une compétence s’ajoutent.', 'Mettez de côté les armes de Crypte (dos bleu), mélangez les cartes Équipement et Zombie en deux pioches.', 'Curseurs sur 0 blessure et 0 expérience, compétence bleue active, figurines sur la zone de départ.'] },
    { s: 'prep', t: 'Particularités de White Death', w: wd, p: 'wd', b: ['Les zones d’Invasion sont <b>numérotées</b> et se résolvent dans cet ordre.', 'Les armes de Crypte forment une pioche : Abominations et Nécromanciens en laissent une à leur mort.', 'Il n’y a <b>pas de portes</b>, donc pas d’apparition à l’ouverture d’un bâtiment.', 'Les Survivants ont deux compétences bleues, dont une liée aux Gardes.'] },
    { s: 'prep', t: 'Mélanger plusieurs boîtes', w: c => c.sel.length > 1, p: 'base', b: ['Sauf consigne de la quête, mélangez les cartes Équipement et Zombie des boîtes ajoutées à leurs pioches respectives.', 'L’<b>ordre de priorité des cibles</b> suit la boîte de base que vous avez choisie.'] },
    { s: 'prep', t: 'Ajouter un dragon', w: any('nrw', 'hb'), p: c => c.has('nrw') ? 'nrw' : 'hb', b: ['Mélangez ses cartes Zombie à la pioche et ses cartes Vulnérabilité dans une pioche à part.', 'Gardez les cartes Boussole/Gravats à portée de main.', 'Placez une baliste par type de dragon sur la zone de départ.'] },
    { s: 'prep', t: 'Paquets d’Eternal Empire', w: has('ee'), p: 'ee', b: ['Les pioches avancées (départ, équipement, Crypte, zombies) <b>remplacent</b> celles de White Death.', 'Chaque Survivant commence avec 3 jetons Chi.', 'Les Survivants d’autres boîtes peuvent échanger jusqu’à 2 compétences grâce aux cartes Compétence Chi.'] },
    { s: 'prep', t: 'Compétences de Garde pour les autres Survivants', w: wd, p: 'wd', x: 1, b: ['Option : piochez une carte Compétence de Garde pour chaque Survivant qui n’en possède pas. Elle vaut au niveau bleu toute la partie.'] },

    // TOUR
    { e: 1, s: 'tour', t: '1. Phase des joueurs', w: all, p: 'base', b: ['Le premier joueur active tous ses Survivants dans l’ordre voulu, puis on continue dans le sens horaire.', 'Chaque Survivant a <b>3 actions</b> (4 à partir du niveau jaune), plus ses actions gratuites.'] },
    { e: 1, s: 'tour', t: '2. Phase des zombies', w: all, p: 'base', b: ['<b>Activation</b> : chaque zombie attaque s’il partage la zone d’un Survivant, sinon il se déplace.', '<b>Invasion</b> : une carte Zombie par zone d’Invasion active.'] },
    { s: 'tour', t: '3. Phase de fin', w: all, p: 'base', b: ['Retirez les jetons Bruit.', 'Les armes à recharger redeviennent prêtes gratuitement.', 'Le jeton Premier joueur passe à gauche.'] },
    { s: 'tour', t: 'Phase de fin : Gel', w: wd, p: 'wd', x: 1, b: ['Retirez aussi les jetons Gel encore en jeu.'] },

    // ACTIONS
    { e: 1, s: 'actions', t: 'Qu’est-ce qu’une zone ?', w: all, p: 'base', b: ['Dans un bâtiment, une zone est une pièce. Dans la rue, c’est l’espace entre deux lignes au sol, ou entre une ligne et le bord de la dalle.', 'Deux zones se touchent si elles partagent un côté. Un coin ne compte pas.'] },
    { e: 1, s: 'actions', t: 'Se déplacer', w: all, p: 'base', b: ['1 action pour 1 zone, jamais en diagonale ni à travers un mur.', 'Pour <b>quitter</b> une zone occupée, payez 1 action de plus <b>par zombie</b> présent.', 'Entrer dans une zone avec des zombies met fin au déplacement.'] },
    { e: 1, s: 'actions', t: 'Fouiller', w: classic, p: 'base', b: ['Dans une zone de bâtiment sans zombie, hors Crypte. Piochez 1 carte Équipement, puis réorganisez librement votre inventaire.', '<b>Une seule fouille par tour</b> et par Survivant, même avec une action gratuite.', 'Une carte « Aaahh ! » est un piège : le zombie indiqué apparaît dans la zone du Survivant.', 'Pioche vide ? Remélangez la défausse, sans les armes de Crypte.'] },
    { e: 1, s: 'actions', t: 'Fouiller', w: wd, p: 'base', b: ['Dans une zone de bâtiment sans zombie, hors ruines et Corruption. Piochez 1 carte, ou 2 avec une Torche.', '<b>Une seule fouille par tour</b> et par Survivant, même avec une action gratuite.', 'La réorganisation de l’inventaire est gratuite juste après.'] },
    { e: 1, s: 'actions', t: 'Ouvrir une porte', w: classic, p: 'base', b: ['Il faut une arme portant le symbole d’ouverture. Avec un dé dessus, lancez les dés de l’arme et atteignez sa précision ; sans dé, c’est automatique.', 'Aucun bonus de combat ne s’applique. Posez un jeton Bruit si l’arme est bruyante.', 'La première ouverture d’un bâtiment fait apparaître des zombies dans <b>chacune de ses zones</b>.', 'Une porte de couleur attend en général l’objectif correspondant.'] },
    { e: 1, s: 'actions', t: 'Réorganiser et échanger', w: all, p: 'base', b: ['1 action pour ranger son inventaire et échanger librement avec <b>un</b> Survivant de la même zone, qui se réorganise gratuitement.', 'Défausser une carte est toujours gratuit.'] },
    { s: 'actions', t: 'Combattre', w: all, p: 'base', b: ['1 action de Mêlée, à Distance ou de Magie, avec une arme ou un sort <b>en main</b>.'] },
    { s: 'actions', t: 'Lancer un enchantement', w: all, p: 'base', b: ['1 action, carte en main, cible en ligne de vue (soi-même compris).', 'La plupart ne se lancent qu’une fois par tour. Donnée à un allié, la carte peut resservir pendant son tour.'] },
    { e: 1, s: 'actions', t: 'Objectif, bruit, ne rien faire', w: all, p: 'base', b: ['Prendre ou activer un objectif de sa zone : 1 action.', 'Faire du bruit : 1 action, posez un jeton Bruit dans sa zone.', 'Ne rien faire : le tour s’arrête, les actions restantes sont perdues.'] },
    { e: 1, s: 'actions', t: 'Action de Garde', w: any('wd', 'cross'), p: c => c.has('wd') ? 'wd' : 'cross', b: ['<b>Une fois par tour</b>, 1 action pour donner un ordre aux Gardes d’une zone, sans ligne de vue. Détails dans « Alliés, engins et pouvoirs ».'] },
    { e: 1, s: 'actions', t: 'Méditer', w: has('ee'), p: 'ee', b: ['Une fois par tour, 1 action dans une zone sans zombie ni Corruption : la réserve remonte à <b>3 Chi</b>, ou à <b>6</b> près d’une statue de Chi intacte.'] },
    { e: 1, s: 'actions', t: 'Inventaire', w: classic, p: 'base', b: ['8 emplacements : 2 mains, 1 corps, 5 dans le sac.', 'Armes et sorts ne servent qu’en main, l’armure sur le corps.', 'Une carte au symbole Sac agit depuis le sac.', 'Le corps accepte aussi l’arme précise imprimée sur la fiche du Survivant ; elle compte comme en main.', 'Avec une arme sur le corps et deux en main, on n’en utilise que deux à la fois.'] },
    { e: 1, s: 'actions', t: 'Inventaire', w: wd, p: 'base', b: ['8 emplacements : 2 mains, 1 corps, 5 dans le sac.', 'Armes et sorts ne servent qu’en main, l’armure sur le corps.', 'Seules les cartes qui le précisent agissent depuis le sac.', 'Le corps accepte aussi l’arme ou le type d’arme imprimé sur la fiche ; il compte comme en main.'] },

    // COMBAT
    { e: 1, s: 'combat', t: 'Lire une carte d’arme', w: all, p: 'base', b: ['<b>Portée</b> : distance minimale et maximale, en zones. 0 signifie sa propre zone.', '<b>Dés</b> : nombre de dés à lancer.', '<b>Précision</b> : résultat à atteindre sur chaque dé. 4+ signifie 4, 5 ou 6.', '<b>Dégâts</b> : ce qu’inflige chaque dé réussi.', 'Deux symboles de bruit distincts indiquent si l’arme est bruyante pour ouvrir une porte et pour attaquer.'] },
    { e: 1, s: 'combat', t: 'Attaquer en 3 temps', w: all, p: 'base', b: ['Lancez autant de dés que l’indique l’arme.', 'Chaque dé <b>égal ou supérieur à la précision</b> touche.', 'Chaque touche vise une seule cible et inflige les dégâts de l’arme. Les dégâts ne s’additionnent jamais : deux touches à 1 ne tuent pas un zombie qui exige 2.'] },
    { e: 1, s: 'combat', t: 'Mêlée', w: all, p: 'base', b: ['Dans sa propre zone. Le joueur <b>choisit ses cibles</b>, et rater ne blesse aucun allié.'] },
    { s: 'combat', t: 'Armes d’hast', w: wd, p: 'wd', b: ['Elles frappent en mêlée à portée 1 exactement, en ligne de vue, et pas dans sa propre zone (sauf arme de Crypte qui affiche 0-1).'] },
    { e: 1, s: 'combat', t: 'Distance et magie', w: all, p: 'base', b: ['On vise une <b>zone</b> en ligne de vue et à portée, pas un zombie. Les figurines intermédiaires ne gênent pas.', 'Les touches suivent l’<b>ordre de priorité</b> du tableau des zombies, même à portée 0.'] },
    { e: 1, s: 'combat', t: 'Tir ami', w: all, p: 'base', b: ['À distance et en magie, chaque <b>dé raté</b> touche un autre Survivant présent dans la zone visée, au choix des joueurs.', 'Il inflige les dégâts de l’arme. L’armure peut l’annuler. Le tireur ne se blesse jamais lui-même.'] },
    { s: 'combat', t: 'Armes Dual', k: 'Armes jumelées', w: all, p: 'base', b: ['Deux armes ou sorts identiques au symbole Dual s’utilisent en une seule action. À distance, ils visent la même zone. Un seul jeton Bruit au total.'] },
    { s: 'combat', t: 'Recharger', w: all, p: 'base', x: 1, b: ['Certaines arbalètes demandent 1 action de recharge entre deux tirs du même round. Une action recharge une paire. Donner l’arme ne la recharge pas.'] },
    { e: 1, s: 'combat', t: 'Feu de dragon', w: classic, p: 'base', b: ['1 action : défaussez une Bile de dragon <b>en main</b> pour poser une flaque à portée 0-1, en ligne de vue.', '1 autre action : défaussez une Torche <b>en main</b> pour embraser une flaque à portée 0-1, en ligne de vue.', 'Tout ce qui se trouve dans la zone meurt, Survivants compris, sans armure et sans bruit. Un engin de siège y est détruit. Le lanceur de torche gagne toute l’expérience.'] },
    { e: 1, s: 'combat', t: 'Feu de dragon', w: wd, p: 'base', b: ['Une <b>seule</b> action à distance : défaussez Bile et Torche depuis l’inventaire.', 'Zone à portée 1 et en ligne de vue. Tout y meurt, sans armure et sans bruit.'] },
    { s: 'combat', t: 'Feu et eau', w: water, p: c => c.has('gh') ? 'gh' : 'ff', x: 1, b: ['Le feu de dragon n’a aucun effet dans un trou d’eau.'] },
    { e: 1, s: 'combat', t: 'Tuer une Abomination', w: classic, p: 'base', b: ['Il faut 3 dégâts en une touche, ou le feu de dragon. Presque aucune arme de base n’atteint 3 : gardez Bile et Torche.', 'Une compétence de dégâts ou un engin de siège peut aussi faire l’affaire.'] },
    { e: 1, s: 'combat', t: 'Tuer une Abomination', w: wd, p: 'base', b: ['3 dégâts en une touche, feu de dragon ou chaudron.', 'Elle laisse une arme de Crypte dans sa zone, à ramasser pour 1 action.'] },
    { s: 'combat', t: 'Un 1 rate toujours', w: wd, p: 'wd', b: ['Quels que soient les bonus au dé.'] },
    { s: 'combat', t: 'Équipement magique', w: any('wulf', 'gh'), p: c => c.has('wulf') ? 'wulf' : 'gh', b: ['Les gemmes en haut de la carte indiquent les niveaux de danger auxquels elle fonctionne. En dessous, on peut la porter mais pas l’utiliser.', 'Sauf armure, une carte magique ne va pas sur le corps.'] },
    { s: 'combat', t: 'Gel', w: wd, p: 'wd', b: ['Les zombies d’une zone marquée d’un jeton Gel sautent toute leur prochaine activation, puis le jeton est retiré. Un seul jeton par zone.'] },
    { e: 1, s: 'combat', t: 'Dépenser du Chi', w: has('ee'), p: 'ee', b: ['Un seul Chi par action, pour <b>un</b> effet au choix :', 'activer une compétence Chi (une par tour) ;', 'améliorer l’arme utilisée avec ses valeurs marquées Chi ;', 'relancer un enchantement déjà joué ce tour (coûte toujours l’action).', 'Hors de son tour, 1 Chi peut améliorer un jet d’armure.'] },

    // BRUIT
    { e: 1, s: 'bruit', t: 'Ce qui fait du bruit', w: all, p: 'base', b: ['Chaque <b>Survivant</b> compte comme 1 bruit en permanence.', 'Une action avec un équipement bruyant pose 1 jeton, quel que soit le nombre de dés. Une action silencieuse n’en pose aucun.', 'Le jeton reste dans la zone où l’action a eu lieu, jusqu’à la phase de fin.'] },
    { e: 1, s: 'bruit', t: 'Ligne de vue', w: all, p: 'base', b: ['Dans la rue : tout droit, sans limite, jusqu’à un mur. Jamais en diagonale.', 'Dans un bâtiment : les zones reliées par une ouverture, à <b>1 zone</b> de distance.', 'De la rue vers l’intérieur : seulement la première zone.'] },
    { s: 'bruit', t: 'Voir depuis une tour', w: has('wulf'), p: 'wulf', b: ['Depuis une tour, on voit par-dessus les bâtiments, et on y est vu. On ne voit pas à l’intérieur des bâtiments voisins.', 'La zone survolée compte dans la portée.'] },
    { s: 'bruit', t: 'Voir depuis un rempart', w: wd, p: 'wd', b: ['Depuis un chemin de ronde, on voit les rues et les ruines par-dessus les bâtiments, et on y est vu. Jamais l’intérieur des bâtiments.'] },

    // PHASE ZOMBIES
    { e: 1, s: 'zombies', t: 'Les zombies attaquent', w: all, p: 'base', b: ['Tous ceux qui partagent une zone avec des Survivants attaquent, <b>sans jet de dé</b>. Les joueurs répartissent les attaques.', 'Un Survivant est éliminé à <b>3 blessures</b>.', 'Toutes les attaques d’abord, puis tous les déplacements.', 'Le Survivant éliminé quitte le plateau et son équipement est défaussé.'] },
    { e: 1, s: 'zombies', t: 'Les orques frappent plus fort', w: has('gh'), p: 'gh', b: ['Walker 2 blessures, Fatty 3, Runner 1, Abomination 3, Nécromancien 2.', 'On répartit des attaques entières : une attaque de Fatty non parée tue un Survivant.'] },
    { e: 1, s: 'zombies', t: 'Armure', w: all, p: 'base', b: ['Lancez 1 dé par attaque à parer. Chaque dé égal ou supérieur à la valeur d’armure annule une <b>attaque entière</b>.', 'Aucun effet contre les Abominations ni le feu de dragon.'] },
    { s: 'zombies', t: 'Bouclier', w: classic, p: 'base', x: 1, b: ['Seul, il donne un jet d’armure. Avec une armure, il permet une relance complète.'] },
    { e: 1, s: 'zombies', t: 'Les zombies se déplacent', w: classic, p: 'base', b: ['1. Vers la zone <b>visible</b> avec Survivants qui est la plus bruyante.', '2. Sinon, vers la zone la plus bruyante du plateau. La distance ne compte pas.', 'Ils prennent le plus court chemin. Sans passage, ils avancent comme si les portes étaient ouvertes, mais elles les arrêtent.'] },
    { s: 'zombies', t: 'Chemins égaux : le groupe se divise', w: classic, p: 'base', b: ['Deux chemins de même longueur, ou deux zones aussi bruyantes : partagez le groupe en parts égales <b>par type</b>.', 'Si le compte est impair, <b>ajoutez des figurines</b> pour égaliser.', 'Abominations et Nécromanciens ne se divisent pas : les joueurs choisissent leur direction.', 'S’il manque des figurines ici, pas d’activation supplémentaire.'] },
    { e: 1, s: 'zombies', t: 'Les zombies se déplacent', w: wd, p: 'base', b: ['Ordre de choix : <b>vision</b>, puis <b>chemin ouvert</b>, puis <b>bruit</b>.', '1. Survivants visibles et accessibles. 2. Survivants visibles mais inaccessibles. 3. Zone la plus bruyante accessible. 4. Zone la plus bruyante.', 'À chemins égaux, les joueurs choisissent. Les groupes <b>ne se divisent plus</b>.'] },
    { e: 1, s: 'zombies', t: 'Actions supplémentaires', w: all, p: 'base', b: ['Quand tous les zombies ont joué leur première action, les <b>Runners</b> refont une activation complète : attaque ou déplacement.'] },
    { e: 1, s: 'zombies', t: 'Les loups rejouent deux fois', w: has('wulf'), p: 'wulf', b: ['Les loups zombies et la Wolfbomination ont <b>3 actions</b> : une avec tout le monde, une avec les Runners, puis une seuls.'] },

    // SPAWN
    { s: 'spawn', t: 'Faire apparaître', w: classic, p: 'base', b: ['Une carte par zone d’Invasion, toujours en commençant par la même, dans le sens horaire.', 'Lisez la ligne du <b>niveau de danger le plus élevé</b> parmi les Survivants.', 'Les zones bleues et vertes restent inactives jusqu’à l’événement décrit par la quête.', 'Pioche vide ? Remélangez la défausse.'] },
    { s: 'spawn', t: 'Faire apparaître', w: wd, p: 'base', b: ['Une carte par zone, dans l’ordre des numéros, puis la zone du Profanateur en dernier.', 'Lisez la ligne du <b>niveau de danger le plus élevé</b> parmi les Survivants.'] },
    { s: 'spawn', t: 'Dans un bâtiment', w: classic, p: 'base', b: ['À la première ouverture, une carte pour chaque zone du bâtiment, dans l’ordre de votre choix.', 'Jamais dans une Crypte, ni dans un bâtiment ouvert dès le début.'] },
    { s: 'spawn', t: 'Carte Activation supplémentaire', w: all, p: 'base', b: ['Aucun zombie n’apparaît : tous ceux du type indiqué rejouent aussitôt. Sans effet au niveau bleu.'] },
    { s: 'spawn', t: 'Carte Double invasion', k: 'Carte Double apparition', w: has('bp'), p: 'bp', b: ['Rien dans cette zone, mais <b>deux cartes</b> pour la suivante. Si c’était la dernière, on revient à la première.', 'Deux Doubles invasions sur une même zone donnent quatre cartes pour la suivante.'] },
    { s: 'spawn', t: 'Plus assez de figurines', w: classic, p: 'base', b: ['Placez celles qui restent, puis <b>tous les zombies de ce type</b> rejouent.', 'La règle vaut aussi à l’ouverture d’un bâtiment. Plusieurs activations peuvent s’enchaîner.'] },
    { s: 'spawn', t: 'Plus assez de figurines', w: wd, p: 'base', b: ['Placez celles qui restent, puis une <b>Abomination</b> apparaît. S’il y en a déjà une, elle rejoue (une fois au plus par carte).'] },
    { e: 1, s: 'spawn', t: 'La Horde', w: horde, p: c => c.has('gh') ? 'gh' : 'ff', b: ['La Horde est une <b>réserve d’orques</b> posée à côté du plateau. Elle grossit, puis arrive d’un coup.', '<b>Elle grossit</b> : chaque carte au symbole Horde qui fait apparaître des zombies met aussi <b>1 figurine de plus</b> du même type dans la réserve. Une seule, même si la carte en pose 5 sur le plateau.', 'Chaque carte Nécromancien orque, même si elle ne fait que le réactiver, y ajoute 1 Walker, 1 Fatty et 1 Runner orques.', '<b>Elle arrive</b> : quand la carte d’arrivée de la Horde est piochée, toute la réserve apparaît dans la zone de cette carte. L’étape d’Invasion s’arrête là : les zones suivantes ne piochent pas. Dans un bâtiment, les pièces restantes non plus.', 'Ne comptent pas : les Abominations, la carte « Aaahh ! » et le Walker caché derrière une haie.', 'Plus de figurine à mettre en réserve ? Tous les zombies de ce type rejouent aussitôt.'] },
    { s: 'spawn', t: 'Carte Siège', w: wd, p: 'wd', b: ['Les zombies indiqués apparaissent dans <b>chaque zone de Corruption</b>.', 'Ensuite, les zombies au pied d’un rempart qui bloque leur route y grimpent.'] },
    { s: 'spawn', t: 'Zone d’Invasion orange', k: 'Zone d’Apparition orange', w: has('ee'), p: 'ee', b: ['Elle s’active dès qu’un Survivant atteint le niveau orange, après les zones 1 à 4 et avant celle du Profanateur.'] },

    // NECRO
    { s: 'necro', t: 'Il arrive avec du renfort', w: classic, p: 'base', b: ['Posez un jeton d’Invasion supplémentaire dans sa zone d’entrée et piochez aussitôt une carte pour lui. Cette zone reste active.', 'Chaque nouvelle carte Nécromancien fait rejouer ceux déjà présents.'] },
    { e: 1, s: 'necro', t: 'Il s’enfuit', w: classic, p: 'base', b: ['Il attaque s’il partage la zone d’un Survivant. Sinon, il avance vers la zone d’Invasion <b>active</b> la plus proche, autre que la sienne, sans se soucier des Survivants.', 'S’il s’active sur cette zone, il s’échappe et <b>son jeton devient permanent</b>.', 'S’il s’échappe alors qu’il y a <b>6 jetons d’Invasion</b> sur le plateau, le sien compris, la partie est perdue.'] },
    { s: 'necro', t: 'Le tuer', w: classic, p: 'base', b: ['Retirez du plateau <b>une zone d’Invasion de votre choix</b>. Si son jeton reste, remplacez-le par un jeton standard.'] },
    { s: 'necro', t: 'Cabale', w: classic, p: 'base', x: 1, b: ['Pour jouer plusieurs Nécromanciens, remplacez les 6 cartes standard par la combinaison de votre choix.', 'Deux Nécromanciens à portée 0-1 l’un de l’autre en fin de phase des zombies s’échappent tous les deux.', 'Les pouvoirs propres à chacun figurent sur ses cartes.'] },
    { e: 1, s: 'necro', t: 'Le Profanateur corrompt la ville', w: wd, p: 'base', b: ['Il ne bouge pas et pose une Corruption dans sa zone d’entrée, avec sa propre zone d’Invasion.', 'Au lieu de se déplacer, il pousse la <b>zone d’Invasion numérotée</b> d’où il vient d’une case vers la Balise, à travers les murs, en laissant une Corruption.', 'S’il attaque un Survivant de sa zone, il ne pousse rien.'] },
    { s: 'necro', t: 'La Balise', w: wd, p: 'base', b: ['Si la Corruption l’atteint, la partie est perdue.', 'Dans une quête sans Balise, placez-la sur la zone de départ.', 'Un objectif touché par la Corruption est défaussé.'] },
    { s: 'necro', t: 'Le tuer', w: wd, p: 'base', b: ['Retirez sa zone d’Invasion ; la zone numérotée reste où elle est. Il laisse une arme de Crypte.'] },
    { s: 'necro', t: 'Roi des rats', k: 'Rat King', w: has('rat'), p: 'rat', b: ['Remplacez des cartes Nécromancien par les siennes, comme pour une Cabale.', 'Il arrive avec des nuées de rats, en nombre selon le niveau de danger.', 'Chaque fois qu’il rejoue, il ajoute une nuée dans sa zone, puis toutes les nuées rejouent.'] },

    // NIVEAUX
    { e: 1, s: 'niveaux', t: 'Les quatre niveaux', w: all, p: 'base', b: ['<span class="lv b">Bleu, 0 à 6</span> compétence de départ', '<span class="lv y">Jaune, 7 à 18</span> +1 action', '<span class="lv o">Orange, 19 à 42</span> 1 compétence sur 2', '<span class="lv r">Rouge, 43 et plus</span> 1 compétence sur 3'] },
    { e: 1, s: 'niveaux', t: 'Gagner des points', w: all, p: 'base', b: ['1 point par zombie, 5 par Abomination, et souvent 5 par objectif selon la quête.', 'Le plus avancé fixe la difficulté pour tous : répartissez les victimes.'] },
    { s: 'niveaux', t: 'On parle d’adrénaline', w: wd, p: 'wd', x: 1, b: ['Les points d’expérience s’appellent points d’adrénaline. Le fonctionnement est identique. La nourriture peut en donner.'] },

    // TERRAIN
    { s: 'terrain', t: 'Cryptes', k: 'Caveaux', w: classic, p: 'base', b: ['Les portes d’une même couleur mènent à la même Crypte, qui sert de raccourci à tous.', 'Aucune ligne de vue entre la Crypte et l’extérieur. On n’y fouille pas et rien n’y apparaît.', 'Prendre un artefact coûte 1 action, sans compter comme une fouille.'] },
    { s: 'terrain', t: 'Tours et remparts', w: has('wulf'), p: 'wulf', b: ['On ne traverse pas un rempart de tour, mais on voit et on tire à travers.'] },
    { e: 1, s: 'terrain', t: 'Haies', w: water, p: c => c.has('gh') ? 'gh' : 'ff', b: ['Elles bloquent la <b>vue</b>, pour tout le monde, mais pas le passage.', 'Un Survivant traverse une haie et <b>personne ne voit</b> la zone d’arrivée ? Lancez 1 dé : sur un <b>1</b>, un Walker orque y apparaît.', 'Pour éviter ce jet, placez d’abord un allié qui voit la zone d’arrivée.', 'Depuis une tour (Wulfsburg), on voit par-dessus.'] },
    { e: 1, s: 'terrain', t: 'Trous d’eau', w: water, p: c => c.has('gh') ? 'gh' : 'ff', b: ['Ce sont des zones de rue. <b>Y entrer</b> est normal pour tous, même par un rebord. C’est en sortir qui coûte :', '<b>Par une berge</b> (bord clair, progressif) : aucun surcoût, pour personne.', '<b>Par un rebord</b> (bord sombre et droit) : 1 action de plus pour un Survivant. <b>Impossible pour un zombie</b>, qui doit faire le tour.', '<b>Vers un autre trou d’eau</b> : 1 action de plus pour un Survivant, normal pour un zombie.', 'L’enchantement Vitesse annule ces surcoûts.', 'Le feu de dragon n’y a aucun effet, et un engin de siège y est détruit.'] },
    { e: 1, s: 'terrain', t: 'Barrières', w: has('gh'), p: 'gh', b: ['Elles bloquent le <b>passage</b>, pas la vue : on peut tirer et lancer des sorts à travers.', 'Un Survivant ne les franchit pas en se déplaçant, mais une compétence comme Saut le permet.', 'Les zombies font le tour. S’ils n’ont <b>aucun autre chemin</b>, ceux qui sont à côté la détruisent gratuitement, puis avancent.', 'La quête peut ajouter ses propres règles.'] },
    { s: 'terrain', t: 'Chemins de ronde', w: wd, p: 'wd', b: ['On y monte par un escalier ou une échelle de corde.', 'Les zombies utilisent les escaliers ou une carte Siège, et peuvent <b>sauter en bas</b> sans dommage.', 'Les Abominations ignorent les remparts.'] },
    { s: 'terrain', t: 'Échelles de corde', w: wd, p: 'wd', b: ['1 action pour ramasser, 1 action pour poser entre sa zone et un rempart. Réservées aux Survivants. N’occupent pas d’emplacement.'] },
    { e: 1, s: 'terrain', t: 'Corruption', w: wd, p: 'wd', b: ['La zone devient une rue ordinaire et perd ses propriétés. Les murs entre deux zones corrompues sont ignorés.'] },
    { s: 'terrain', t: 'Ruines', w: wd, p: 'wd', b: ['Zones de bâtiment qu’on ne peut pas fouiller. Depuis un rempart, on voit dedans et au travers.'] },
    { s: 'terrain', t: 'Glace', w: has('ee'), p: 'ee', b: ['On ne peut que s’y déplacer ou y prendre un objectif ou une arme de Crypte, jamais y combattre.', 'Un Survivant encore dessus à la <b>phase de fin</b> est éliminé, sans armure. Les zombies n’y craignent rien.'] },
    { s: 'terrain', t: 'Ponts', w: has('ee'), p: 'ee', b: ['Zones de rue au-dessus de la glace, accessibles seulement par leurs deux extrémités.'] },

    // MONSTRES
    { s: 'monstres', t: 'Dragons : arrivée', w: any('nrw', 'hb'), p: c => c.has('nrw') ? 'nrw' : 'hb', b: ['Dès le niveau jaune, il se pose au <b>centre de la dalle</b> où sa carte a été piochée.', 'Les zombies de la zone meurent sans donner d’expérience.', 'Chaque Survivant et engin est repoussé d’une zone au hasard. S’il reste sur place : 2 blessures sans armure, ou engin détruit.', 'En bâtiment, la zone devient des gravats : ni vue, ni fouille, ni entrée.', 'Révélez une carte Vulnérabilité.'] },
    { e: 1, s: 'monstres', t: 'Dragons : les vaincre', w: any('nrw', 'hb'), p: c => c.has('nrw') ? 'nrw' : 'hb', b: ['Seules comptent la baliste, ou une arme à 2 dégâts du type montré par la carte Vulnérabilité.', 'Touché, il s’envole : 1 point et une arme de Crypte. À la <b>5e carte</b>, il est mort pour de bon.', 'Visible de partout. Un seul dragon en jeu : piocher un autre fait rejouer le premier.'] },
    { s: 'monstres', t: 'Dragon nécromantique', w: has('nrw'), p: 'nrw', b: ['Il attaque la zone la plus peuplée à portée 0-1, diagonales comprises, en y faisant <b>apparaître une carte Zombie</b>. Ces zombies n’agissent pas ce round.', 'Sinon, il vole d’une dalle vers sa cible et s’y pose comme à l’arrivée.'] },
    { s: 'monstres', t: 'Dragon sauvage', w: has('hb'), p: 'hb', b: ['Il crache du feu sur la zone la plus peuplée à portée 0-1 : les zombies meurent, les Survivants sont repoussés au hasard. Ceux qui restent subissent 2 blessures sans armure.', 'Il épargne les trous d’eau. S’il n’attaque pas, il vole d’une dalle.'] },
    { s: 'monstres', t: 'Walkers spectraux', k: 'Spectral Walkers', w: has('nrw'), p: 'nrw', b: ['Ne craignent que les <b>sorts de combat</b>, les armes de Crypte ou magiques, la baliste et le feu de dragon.', 'Les activations supplémentaires des Walkers ne les concernent pas.'] },
    { s: 'monstres', t: 'Nuées de rats', w: any('nrw', 'rat'), p: c => c.has('nrw') ? 'nrw' : 'rat', b: ['1 action, mais jusqu’à <b>2 zones</b> par déplacement, sans changer de cible en route.', 'Seuls murs et portes fermées les arrêtent. Chaque carte Rats fait rejouer toutes les nuées.'] },
    { e: 1, s: 'monstres', t: 'Zombies souillés', k: 'Zombies souillés (Tainted)', w: has('ff'), p: 'ff', b: ['En tuer un <b>dans sa propre zone</b> blesse le tueur : 2 blessures pour un Walker (armure permise), 3 pour l’Abomination (sans armure). Tuez-les à distance.', 'Les Walkers souillés alimentent la Horde.'] },
    { e: 1, s: 'monstres', t: 'Fatties explosifs', k: 'Fatty Bursters', w: has('hb'), p: 'hb', b: ['Ils <b>explosent</b> dès qu’un Survivant partage leur zone, ou quand un Survivant les tue : 2 dégâts à tous dans la zone, sans armure.', 'Chaque carte fait d’abord rejouer les Fatties explosifs présents.', 'Un tir bien placé rapporte tous les zombies soufflés.'] },
    { s: 'monstres', t: 'Géant zombie', w: has('hb'), p: 'hb', b: ['2 actions. Il voit par-dessus les bâtiments et frappe tous les Survivants d’une zone à portée 0-1 (armure permise).', 'Au début de la phase des zombies, il lance un zombie de sa zone vers les Survivants.', 'Le tuer donne aussi une arme de Crypte.'] },
    { s: 'monstres', t: 'Abominations de la Horde Box', w: has('hb'), p: 'hb', b: [
      '<b>Abominabunny</b> : tue tous les Survivants de sa zone. Seul le feu de dragon l’arrête.',
      '<b>Chromatiz</b> : 3 actions et 3 blessures ; 2 actions si elle voit une Survivante, 2 blessures si elle voit un Survivant masculin.',
      '<b>Gorgomination</b> : apparaît dans un bâtiment et traverse les murs.',
      '<b>Vault Warden</b> : laisse une arme de Crypte à son tueur.',
      '<b>Horde Brother</b> : 3 blessures ; ajoute une Abomination à la Horde.',
      '<b>Swamp Lurker</b> : intouchable tant qu’il est dans l’eau.',
      '<b>Siege Breaker</b> : vise d’abord les engins de siège et les détruit.',
      '<b>Werezombie</b> : à sa mort, une autre Abomination la remplace.',
      '<b>Magenta Covfefe</b> : se déplacer en la voyant coûte 1 action de plus, sauf dans sa zone.'] },
    { e: 1, s: 'monstres', t: 'Zombie Bosses', w: has('boss'), p: 'boss', b: [
      '<b>Abominotaur</b> : 2 blessures ; défonce murs et portes, ce qui peut ouvrir un bâtiment.',
      '<b>Abominatroll</b> : 3 actions s’il voit un Survivant. Seul le feu de dragon le tue.',
      '<b>Ablobination</b> : frappe toutes les zones visibles à portée 0-1 en même temps.'] },
    { s: 'monstres', t: 'Troll des marais', k: 'Swamp Troll', w: has('rat'), p: 'rat', b: ['2 blessures sans armure. Il surgit du trou d’eau le plus proche de la zone la plus bruyante, ou à défaut de la zone d’Invasion la plus proche.'] },
    { s: 'monstres', t: 'Corbeaux', w: has('crowz'), p: 'crowz', b: ['1 action, mais jusqu’à <b>3 zones</b> par déplacement, sans changer de cible en route.', 'Ils ignorent tous les obstacles, murs et portes compris.'] },
    { e: 1, s: 'monstres', t: 'Walkers archers', k: 'Deadeye Walkers', w: has('dead'), p: 'dead', b: ['S’ils voient un Survivant à portée 0-3, ils <b>tirent</b> au lieu d’avancer, sans jet de dé.', 'Cible : la zone avec le plus de Survivants, puis la plus bruyante, puis au choix.'] },
    { e: 1, s: 'monstres', t: 'Walkers arbalétriers', k: 'Deadbolt Walkers', w: has('cross'), p: 'cross', b: ['Ils tirent à portée 0-3 et en ligne de vue : <b>2 blessures, sans armure</b>.', 'Cible : la zone avec le plus de Survivants, puis la plus bruyante, puis au choix.', 'Cartes 577 à 579 : version plus facile. 580 à 582 : plus dure.'] },
    { s: 'monstres', t: 'Personnages célèbres', w: has('npc'), p: 'npc', b: ['Ce sont des Walkers. Gardez ceux que vous tuez : 5 sculptures différentes s’échangent contre une arme de Crypte.'] },
    { e: 1, s: 'monstres', t: 'Bêtes divines : principe', w: has('divine'), p: 'divine', b: ['Elles viennent l’une après l’autre : oiseau, tigre, tortue, puis dragon. Chacune pioche une carte Action au début de la phase des zombies.', 'La tuer rapporte 5 points et une compétence jusqu’à la fin de la partie. Si sa pioche se vide, elle part sans récompense et la suivante arrive.', 'Le dragon, lui, remélange sa pioche.'] },
    { s: 'monstres', t: 'Bêtes divines : les tuer', w: has('divine'), p: 'divine', b: [
      '<b>Oiseau</b> (gain : Sprint) : 2 touches à distance en une action. Fait bouger les zombies de sa zone.',
      '<b>Tigre</b> (gain : Soif de sang : Combat) : 2 touches de mêlée en une action. Fait attaquer les zombies à portée 1.',
      '<b>Tortue</b> (gain : Peau de fer) : 2 touches d’arme de Crypte en une action. Les zombies proches exigent 2 dégâts.',
      '<b>Dragon</b> (gain : Chanceux) : 3 dégâts, chaudron ou feu. Blesse tous ceux qu’il voit à portée 2.'] },
    { e: 1, s: 'monstres', t: 'Walkers Terrorcotta', k: 'Terrorcotta Walkers', w: has('terra'), p: 'terra', b: ['Au début de la phase des zombies, tout groupe de 1 à 4 <b>remonte à 5</b>, puis tous rejouent. Éliminez un groupe entier d’un coup.'] },
    { s: 'monstres', t: 'Grimpeurs', k: 'Climbers', w: has('terra'), p: 'terra', b: ['Ils franchissent remparts, barrières et rebords, et montent sur les chemins de ronde sans escalier.'] },
    { s: 'monstres', t: 'Brutes gardiennes', k: 'Warden Brutes', w: has('ee'), p: 'ee', b: ['Chaque carte qui fait apparaître des Brutes en ajoute une.', 'Tant qu’il y en a une en jeu, <b>aucun zombie ne meurt</b> sans dépenser de Chi dans l’attaque (chaudron et feu de dragon exceptés). Les Gardes sont donc inefficaces, sauf compétence dédiée.'] },
    { s: 'monstres', t: 'Mangeur de dieux', k: 'God-Eater', w: has('ee'), p: 'ee', b: ['Chaque carte tirée fait perdre 1 Chi à chaque Survivant.', 'Il marche vers la statue de Chi la plus proche et la détruit en une attaque.'] },

    // ALLIES
    { e: 1, s: 'allies', t: 'Trébuchet', w: has('gh'), p: 'gh', b: ['Il faut être dans sa zone. Chaque usage coûte <b>3 actions d’un coup</b>, dans le même tour.', '<b>Le déplacer</b> : le Survivant et l’engin avancent ensemble d’une zone, selon les règles normales de déplacement mais sans bonus de compétence.', 'Il est détruit par le feu de dragon, ou s’il entre dans un trou d’eau.'] },
    { e: 1, s: 'allies', t: 'Trébuchet : tirer', w: has('gh'), p: 'gh', b: ['1. Visez n’importe quelle zone à <b>portée 2 ou plus</b>, même dans un bâtiment. Pas besoin de la voir.', '2. Choisissez la munition : <b>6 dés à 1 dégât</b>, <b>3 dés à 2 dégâts</b> ou <b>1 dé à 3 dégâts</b>. Les trois sont toujours disponibles.', '3. Touche sur <b>4+</b>, ou <b>3+</b> si au moins un Survivant voit la zone visée.', 'L’ordre de priorité des cibles et le tir ami s’appliquent. Le tir ne fait pas de bruit.', 'Ce n’est pas une action de combat : vos compétences et équipements de combat ne l’améliorent pas.'] },
    { s: 'allies', t: 'Trébuchet : viser la Horde', w: has('gh'), p: 'gh', b: ['Le trébuchet peut tirer sur la réserve, pour la réduire avant qu’elle arrive.', 'Traitez-la comme une seule zone que personne ne voit : touche sur 4+, avec l’ordre de priorité habituel.'] },
    { s: 'allies', t: 'Baliste', w: any('nrw', 'hb'), p: c => c.has('nrw') ? 'nrw' : 'hb', b: ['<b>2 actions</b> pour la déplacer d’une zone, ou pour tirer.', 'Le trait traverse toutes les zones en ligne droite jusqu’à un mur : 3 dés à 4+ par zone (3+ si un Survivant la voit). Toute touche tue.', 'Priorité des cibles et tir ami s’appliquent.'] },
    { e: 1, s: 'allies', t: 'Familiers', w: has('ff'), p: 'ff', b: ['Une carte Familier dans le sac fait de vous son maître. Chacun peut commencer avec un familier.', 'Il compte comme un Survivant, meurt à la première blessure et en inflige alors 1 à son maître, sans armure.', 'Dans la même zone, il partage ses compétences de maître (Handler) et vous suit gratuitement.', 'Pour 1 de vos actions : 3 zones de déplacement, une attaque de mêlée, du bruit, ou une fouille s’il en a la compétence.'] },
    { e: 1, s: 'allies', t: 'Gardes', w: wd, p: 'wd', b: ['Un ordre par Survivant et par tour, à tous les Gardes choisis d’une zone : se déplacer, attaquer en mêlée ou à distance, 1 dé chacun. Vous gagnez l’expérience.', 'Un Garde compte comme un bruit, meurt à la première blessure, et ne reçoit pas d’enchantement.', 'Avec 3 Gardes, un seul ordre suffit à déplacer ou verser un chaudron.'] },
    { s: 'allies', t: 'Gardes arbalétriers', w: has('cross'), p: 'cross', b: ['Portée 1-3, 1 dé chacun, 4+, 1 dégât. Pas de mêlée.', 'Ordre spécial : prenez une carte de tir différé, à défausser pendant la phase des zombies suivante pour faire tirer une zone d’arbalétriers.'] },
    { s: 'allies', t: 'Gardes hors de White Death', w: c => c.classic && c.has('cross'), p: 'cross', b: ['Placez-en jusqu’à 2 par zone d’objectif. Ils comptent comme Survivants, meurent à 1 blessure et obéissent à un ordre par Survivant et par tour.', 'La partie devient plus facile. Pour compenser, décidez que perdre un Garde fait perdre la partie.'] },
    { s: 'allies', t: 'Chaudrons', w: wd, p: 'wd', b: ['<b>3 actions</b> pour le déplacer d’une zone, ou 1 ordre avec 3 Gardes.', 'Depuis un rempart, même coût pour le verser dans une zone voisine en contrebas : tout y meurt, Abominations comprises.'] },
    { s: 'allies', t: 'Finarton le géant', w: has('hb'), p: 'hb', x: 1, b: ['Survivant qui voit par-dessus les bâtiments (et y est vu), frappe en mêlée à portée 0-1 et peut lancer une figurine à portée 1-2 une fois par tour. Pas d’armure.'] },

    // MODES
    { s: 'modes', t: 'Mode Ultrarouge : au-delà du rouge', k: 'Au-delà du rouge (Ultrared)', w: c => c.has('gh') || c.has('wulf') || c.wd, p: c => c.wd ? 'wd' : c.has('gh') ? 'gh' : 'wulf', b: ['Au niveau rouge, ramenez le curseur à 0 en restant rouge. Repasser les paliers débloque vos compétences non choisies, puis n’importe quelle compétence aux paliers orange et rouge.'] },
    { s: 'modes', t: 'Jouer à plus de 6 Survivants', w: classic, p: 'base', b: ['1 équipement de départ de plus par Survivant supplémentaire.', '7-8 Survivants : +1 jeton d’Invasion, limite 7. 9-10 : +2, limite 8. 11-12 : +3, limite 9.'] },
    { s: 'modes', t: 'Jouer à plus de 6 Survivants', w: wd, p: 'base', b: ['1 équipement de départ de plus par Survivant supplémentaire.', '1 carte Zombie de plus par tranche de 2 Survivants supplémentaires, en reprenant l’ordre des zones.'] },
    { s: 'modes', t: 'Plusieurs Abominations', w: wd, p: 'wd', b: ['Formez une pioche avec une carte par Abomination et tirez-en une à chaque apparition. S’il y en a déjà une, elle rejoue.', 'Variante Festival d’Abominations : toutes rejouent, <b>puis</b> une nouvelle arrive.'] },
    { s: 'modes', t: 'Plusieurs Nécromanciens', w: wd, p: 'wd', x: 1, b: ['Le Profanateur arrive toujours en premier. Ensuite, il rejoue et un autre Nécromancien est pioché.', 'Les autres marchent vers la Balise en corrompant leur chemin, et font perdre s’ils l’atteignent. Les Cabales ne s’utilisent pas.'] },
    { e: 1, s: 'modes', t: 'KO plutôt que mort', w: has('ee'), p: 'ee', b: ['À 3 blessures, le Survivant tombe et perd son équipement. Un allié a jusqu’à la fin du <b>round suivant</b> pour le ramasser comme un objectif.', 'Sauvé, il revient à la prochaine quête. Sinon, il quitte la campagne.'] },
    { s: 'modes', t: 'Campagne', w: has('ee'), p: 'ee', b: ['+1 point de campagne pour : quête réussie, premier passage au niveau orange, tous les Gardes en vie, toutes les statues intactes.', 'Les paliers donnent au choix une action bonus par quête ou une compétence de campagne.', 'Fin de quête : lancez autant de dés que la valeur de conservation (Keep) de chaque carte. <b>Un seul 1</b> et elle est perdue. Sans cette valeur, elle est défaussée.'] },
    { s: 'modes', t: 'Cartes Objectif', w: has('ee'), p: 'ee', x: 1, b: ['Elles remplacent les jetons Objectif. Lisez-les à voix haute seulement quand on les prend.'] }
  ];

  /* n nom, p boîte, wo blessures, a actions, k dégâts pour tuer, x points, r rang [classique, White Death], w filtre */
  const zombies = [
    { n: 'Walker', p: ['bp', 'wd'], wo: 1, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Fatty', p: ['bp'], wo: 1, a: 1, k: 2, x: 1, r: [4, 1] },
    { n: 'Brute', p: ['wd'], wo: 1, a: 1, k: 2, x: 1, r: [4, 1] },
    { n: 'Runner', p: ['bp', 'wd'], wo: 1, a: 2, k: 1, x: 1, r: [5, 3] },
    { n: 'Abomination', p: ['bp'], wo: '1, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Nécromancien', p: ['bp'], wo: 1, a: 1, k: 1, x: 1, r: [7, 4] },
    { n: 'Abomination Khan', en: 'Khan Abomination', p: ['wd'], wo: '1, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Nécromancien profanateur', en: 'Defiler Necromancer', p: ['wd'], wo: 1, a: 1, k: 1, x: 1, r: [7, 4] },
    { n: 'Walker orque', p: ['gh'], wo: 2, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Fatty orque', p: ['gh'], wo: 3, a: 1, k: 2, x: 1, r: [4, 1] },
    { n: 'Runner orque', p: ['gh'], wo: 1, a: 2, k: 1, x: 1, r: [5, 3] },
    { n: 'Abomination orque', p: ['gh'], wo: '3, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Nécromancien orque', p: ['gh'], wo: 2, a: 1, k: 1, x: 1, r: [7, 4] },
    { n: 'Loup zombie', en: 'Zombie Wolfz', p: ['wulf'], wo: 1, a: 3, k: 1, x: 1, r: [6, 3] },
    { n: 'Wolfbomination', p: ['wulf'], wo: '1, sans armure', a: 3, k: 3, x: 5, r: [4, 1] },
    { n: 'Walker souillé', en: 'Tainted Walker', p: ['ff'], wo: 2, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Abomination souillée', en: 'Tainted Abomination', p: ['ff'], wo: '3, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Walker spectral', en: 'Spectral Walker', p: ['nrw'], wo: 1, a: 1, k: '1, magie ou Crypte', x: 1, r: [3, 2] },
    { n: 'Nuée de rats', en: 'Swarm of Ratz', p: ['nrw', 'rat'], wo: 1, a: 1, k: 1, x: 1, r: [2, 2] },
    { n: 'Dragon nécromantique', en: 'Necromantic Dragon', p: ['nrw'], wo: 'Voir règle', a: 1, k: '2, selon vulnérabilité', x: 1, r: [1, 1] },
    { n: 'Dragon sauvage', en: 'Feral Dragon', p: ['hb'], wo: 'Voir règle', a: 1, k: '2, selon vulnérabilité', x: 1, r: [1, 1] },
    { n: 'Géant zombie', en: 'Zombie Giant', p: ['hb'], wo: 1, a: 2, k: 3, x: 5, r: [1, null] },
    { n: 'Fatty explosif', en: 'Fatty Burster', p: ['hb'], wo: '2, sans armure', a: 1, k: 2, x: 1, r: [4, 1] },
    { n: 'Abominabunny', p: ['hb'], wo: 'Mort', a: 1, k: 'Feu de dragon', x: 5, r: [4, 1] },
    { n: 'Chromatiz', p: ['hb'], wo: '2 ou 3, sans armure', a: '2 ou 3', k: 3, x: 5, r: [4, 1] },
    { n: 'Horde Brother', p: ['hb'], wo: '3, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Autres Abominations de la Horde Box', p: ['hb'], wo: '1, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Abominotaur', p: ['boss'], wo: '2, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Abominatroll', p: ['boss'], wo: '1, sans armure', a: '3 s’il voit', k: 'Feu de dragon', x: 5, r: [4, 1] },
    { n: 'Ablobination', p: ['boss'], wo: '1, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Roi des rats', en: 'Rat King', p: ['rat'], wo: 1, a: 1, k: 1, x: 1, r: [7, 4] },
    { n: 'Troll des marais', en: 'Swamp Troll', p: ['rat'], wo: '2, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Nuée de corbeaux', en: 'Murder of Crowz', p: ['crowz'], wo: 1, a: 1, k: 1, x: 1, r: [2, 2] },
    { n: 'Walker archer', en: 'Deadeye Walker', p: ['dead'], wo: 1, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Personnage célèbre', p: ['npc'], wo: 1, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Walker arbalétrier', en: 'Deadbolt Walker', p: ['cross'], wo: '2, sans armure', a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Walker Terrorcotta', en: 'Terrorcotta Walker', p: ['terra'], wo: 1, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Grimpeur', en: 'Climber', p: ['terra'], wo: 1, a: 1, k: 1, x: 1, r: [3, 2] },
    { n: 'Brute gardienne', en: 'Warden Brute', p: ['ee'], wo: 1, a: 1, k: '2 avec Chi', x: 1, r: [4, 1] },
    { n: 'Mangeur de dieux', en: 'God-Eater', p: ['ee'], wo: '1, sans armure', a: 1, k: 3, x: 5, r: [4, 1] },
    { n: 'Oiseau vermillon', en: 'Vermillion Bird', p: ['divine'], wo: '1, sans armure', a: 'Carte', k: '2 touches à distance', x: 5, r: [99, 99] },
    { n: 'Tigre blanc', en: 'White Tiger', p: ['divine'], wo: '2, sans armure', a: 'Carte', k: '2 touches de mêlée', x: 5, r: [99, 99] },
    { n: 'Tortue noire', en: 'Black Tortoise', p: ['divine'], wo: '1, sans armure', a: 'Carte', k: '2 touches de Crypte', x: 5, r: [99, 99] },
    { n: 'Dragon d’azur', en: 'Azure Dragon', p: ['divine'], wo: '2, sans armure', a: 'Carte', k: 3, x: 5, r: [4, 1] }
  ];

  /* Nom anglais (clé de noms.js, affiché en français) + effet résumé. w limite à une édition. */
  const skills = [
    ['+1 Damage', '+1 dégât pour le type d’action indiqué.'],
    ['+1 Die', '+1 dé par arme pour le type indiqué, donc +2 avec une paire.'],
    ['+1 to Dice Roll', 'Ajoute 1 à chaque dé, 6 au maximum.'],
    ['+1 Free Action (type)', 'Une action gratuite du type indiqué. La limite d’une fouille par tour reste valable.'],
    ['+1 Max Range', 'Portée maximale +1 pour armes à distance et sorts.'],
    ['+1 Zone per Move', 'Une zone de plus à chaque déplacement.'],
    ['Ambidextrous', 'Toutes ses armes comptent comme Dual.'],
    ['Barbarian', 'En mêlée, peut lancer autant de dés que de zombies dans la zone.'],
    ['Battle Rage', 'Chaque mêlée qui tue donne 1 dé de plus aux mêlées suivantes du tour, en cumulant.', c => c.has('gh') && c.classic],
    ['Blitz', 'Un déplacement gratuit après avoir tué le dernier zombie d’une zone.', classic],
    ['Bloodlust', '1 action : avance de 2 zones au plus jusqu’à des zombies, puis attaque gratuite du type indiqué.'],
    ['Born Leader', 'Offre 1 action gratuite à un allié, à utiliser à son prochain tour.', classic],
    ['Born Leader', 'Offre 1 action gratuite à un allié, jouée immédiatement.', wd],
    ['Break-in', 'Ouvre les portes sans dé, sans outil et sans bruit, avec une action gratuite dédiée.', classic],
    ['Brother in Arms', 'Avec un allié dans sa zone, tous y profitent de l’effet indiqué.'],
    ['Charge', 'Gratuit et sans limite : avance de 2 zones au plus jusqu’à des zombies.', classic],
    ['Charge', 'Gratuit, une fois par tour : avance de 2 zones au plus jusqu’à des zombies.', wd],
    ['Collector', 'Expérience doublée sur le type de zombie indiqué.', classic],
    ['Combat Reflexes', 'Attaque gratuite quand des zombies apparaissent à portée 0-1.', wd],
    ['Destiny', 'Une fois par tour, remplace une carte Équipement piochée.'],
    ['Escalation', '+1 dé cumulable tant qu’il enchaîne le même type d’action dans son tour.', wd],
    ['Free Reload', 'Recharge gratuitement.'],
    ['Freeze', 'Pose un jeton Gel dans la zone visée, que l’attaque touche ou non.', wd],
    ['Frenzy', '+1 dé par arme et par blessure subie, pour le type indiqué.', classic],
    ['Guards: (effet)', 'Les Gardes commandés profitent de l’effet pour cet ordre.', wd],
    ['Hit & Run', 'Après une attaque qui tue, déplacement gratuit sans pénalité de zombies.'],
    ['Hold Your Nose', 'Fouille gratuite, n’importe où, s’il a tué un zombie ce round.', classic],
    ['Hold Your Nose', 'Pioche un équipement quand le dernier zombie de sa zone est éliminé.', wd],
    ['Iron Hide', 'Armure 5+ naturelle, ou +1 aux jets avec une armure.'],
    ['Iron Rain', 'À distance, peut lancer autant de dés que de zombies visés.'],
    ['Ironclad', 'Ignore les blessures du type de zombie indiqué.'],
    ['Is That All You’ve Got?', 'Défausse un équipement par blessure à annuler.'],
    ['Jump', '1 action, une fois par tour : saute de 2 zones en ligne de vue.'],
    ['Lifesaver', 'Une fois par tour, tire gratuitement des alliés hors d’une zone infestée à portée 1.'],
    ['Lock It Down', '1 action pour refermer une porte. La rouvrir ne fait rien apparaître.', c => c.has('bp') && c.classic],
    ['Loud', 'Une fois par tour, rend sa zone la plus bruyante jusqu’à son prochain tour.', c => c.has('bp') && c.classic],
    ['Low Profile', 'Ne subit pas le tir ami. Feu et chaudron le touchent toujours.'],
    ['Lucky', 'Relance une fois tous les dés de chaque action ou armure.'],
    ['Mana Rain', 'En magie, peut lancer autant de dés que de zombies visés.'],
    ['Marksman', 'Choisit ses cibles à distance et en magie, sans tir ami.'],
    ['Matching Set', 'S’il fouille une arme Dual, prend aussitôt la seconde.'],
    ['Medic', 'En phase de fin, soigne 1 blessure à chacun dans sa zone.', wd],
    ['Point-Blank', 'Tire dans sa propre zone en choisissant ses cibles, sans tir ami.'],
    ['Reaper', 'Une touche tue un zombie identique supplémentaire, une fois par action.'],
    ['Regeneration', 'Récupère toutes ses blessures en fin de round.'],
    ['Roll 6: +1 Die', 'Chaque 6 donne un dé de plus, en chaîne.'],
    ['Rotten', 'S’il finit son tour sans combat ni bruit, les zombies l’ignorent.', classic],
    ['Scavenger', 'Fouille aussi dans la rue.'],
    ['Shove', 'Une fois par tour, repousse gratuitement tous les zombies de sa zone d’une zone.'],
    ['Slippery', 'Quitte une zone infestée sans payer d’actions en plus.', classic],
    ['Slippery', 'Quitte et traverse les zones infestées sans pénalité.', wd],
    ['Spellbook', 'Les sorts de l’inventaire comptent comme en main.'],
    ['Spellcaster', 'Une action gratuite de magie ou d’enchantement.'],
    ['Sprint', 'Une fois par tour, un déplacement de 2 ou 3 zones.'],
    ['Steady Hand', 'Ses tirs ratés épargnent les alliés.'],
    ['Super Strength', 'Ses armes de mêlée infligent 3 dégâts.'],
    ['Swordmaster', 'Toutes ses armes de mêlée comptent comme Dual.'],
    ['Tactician', 'Joue quand il veut pendant la phase des joueurs.'],
    ['Taunt', 'Une fois par tour, attire à lui les zombies d’une zone visible, qui rejouent.'],
    ['Tough', 'Ignore la première blessure d’un zombie à chaque phase des zombies.', classic],
    ['Tough', 'Ignore la première blessure de chaque étape d’attaque et du tir ami.', wd],
    ['Zombie Link', 'Joue un tour de plus à chaque carte Activation supplémentaire.', classic],
    ['Zombie Link', 'Joue un tour de plus à chaque carte Siège.', wd],
    ['Bridge Walker', 'Entre et sort des ponts par les côtés.', has('ee')],
    ['Ice Walker', 'Un déplacement gratuit par tour depuis la glace.', has('ee')],
    ['Ice Warrior', 'Peut combattre sur la glace.', has('ee')],
    ['2 ou 3 Zones per Move', 'Avance de 1 à 2 zones (ou 3) pour une action de déplacement.'],
    ['Double Casting', 'Chaque enchantement peut viser une cible de plus, gratuitement.', c => c.has('gh') || c.wd],
    ['Search: +1 Card', 'Pioche une carte de plus en fouillant.', classic],
    ['Search: 2 Cards', 'Pioche 2 cartes en fouillant. Ne se cumule pas avec la Torche.', wd],
    ['Starts with (équipement)', 'Commence la partie avec la carte indiquée.'],
    ['Transmutation', '1 action, sans limite : défausse un équipement pour en piocher un autre. Ce n’est pas une fouille.', c => c.has('gh') || c.wd],
    ['Trick Shot', 'Avec une paire à distance ou en magie, peut viser deux zones différentes.', classic],
    ['Bird’s-Eye View', 'Voit et attaque par-dessus les bâtiments et les haies, mais pas à l’intérieur.', has('ff')],
    ['Can Search More than Once', 'Peut fouiller plusieurs fois par tour, 1 action chacune.', wd],
    ['Close-Quarter Master', 'Utilise aussi ses armes d’hast dans sa propre zone.', wd],
    ['Corruption Searcher', 'Peut fouiller dans une zone de Corruption.', wd],
    ['Corruption Walker', 'Un déplacement gratuit par tour depuis une zone de Corruption.', wd],
    ['Dual Expert', 'Une action de combat gratuite avec sa paire d’armes Dual.', wd],
    ['Ghost Sight', 'Voit à travers portes, murs et remparts, sans limite de distance dans les bâtiments.', wd],
    ['Hoard', 'Porte 2 cartes de plus, considérées comme dans le sac.', wd],
    ['Improvised Weapon', 'Une attaque gratuite par tour, avec les valeurs imprimées sur la compétence.', wd],
    ['Range 2+: (compétence)', 'Profite de la compétence indiquée à portée 2 ou plus.', wd],
    ['Reach', 'Frappe en mêlée à portée 0-1.', wd],
    ['Ruin Searcher', 'Peut fouiller dans les ruines.', wd],
    ['Ruin Sight', 'Voit à travers les ruines comme dans une rue.', wd],
    ['Safe Search', 'Une fois par tour, annule une carte « Aaahh ! » et en pioche une autre.', wd],
    ['Starts with 2 AP', 'Commence avec 2 points d’adrénaline.', wd],
    ['Vault Picker', 'Ramasse les armes de Crypte à portée 1, en vue et par un chemin ouvert.', wd],
    ['Wall Climber', 'Monte sur les remparts et en descend sans escalier ni échelle.', wd],
    ['+2 Dice (Chi)', 'Peut dépenser 1 Chi pour lancer 2 dés de plus.', has('ee')],
    ['Inner God', 'Ne perd pas de Chi quand une carte Mangeur de dieux est piochée.', has('ee')]
  ].map(([en, d, w]) => ({ n: root.NOMS.fr(en), en, d, w: w || all })).sort((a, b) => a.n.localeCompare(b.n, 'fr'));

  const notices = [
    { w: c => c.has('ee') && !c.wd, t: 'Eternal Empire est conçue pour White Death. Choisissez White Death comme boîte de base pour jouer ses quêtes.' },
    { w: c => c.has('wulf') && !c.has('bp'), t: 'Les quêtes de Wulfsburg utilisent des dalles de Black Plague. Sans cette boîte, servez-vous des loups et de l’équipement dans vos propres quêtes.' },
    { w: c => c.has('ff') && !c.has('gh'), t: 'Friends and Foes : les quêtes 5 à 10 demandent Green Horde.' },
    { w: c => c.has('ff') && !c.has('bp'), t: 'Friends and Foes : les quêtes 1 à 4 demandent Black Plague.' },
    { w: c => c.wd && (c.has('bp') || c.has('gh')), t: 'White Death n’a ni portes ni Cryptes. Pour jouer une quête de Black Plague ou de Green Horde, choisissez plutôt cette boîte comme base.' },
    { w: c => c.wd && c.has('boss'), t: 'Le livret de White Death écarte les Abominations dont les règles touchent aux murs : laissez l’Abominotaur de côté.' },
    { w: c => c.wd && c.has('hb'), t: 'Le livret de White Death écarte les Abominations dont les règles touchent aux murs : laissez la Gorgomination de côté.' },
    { w: c => !c.wd && c.has('wd'), t: 'Vous suivez les règles classiques avec du matériel White Death. Les Brutes sont classées ici comme des Fatties ; les livrets ne précisent pas ce cas.' },
    { w: c => c.has('hb') && !horde(c), t: 'Le Horde Brother a besoin des règles de Horde de Green Horde.' }
  ];

  function context(base, extra) {
    const sel = [base, ...extra.filter(i => i !== base)];
    const set = new Set(sel);
    return { base, sel, has: i => set.has(i), wd: base === 'wd', classic: base !== 'wd' };
  }
  const owner = (r, c) => { const p = typeof r.p === 'function' ? r.p(c) : r.p; return p === 'base' ? c.base : p; };

  // Clé courte d'une règle dans un lien d'invitation. Une règle renommée garde son ancien titre dans k : les liens déjà envoyés restent valables.
  function key(r) {
    let h = 7;
    for (const ch of r.s + (r.k || r.t)) h = (h * 31 + ch.charCodeAt(0)) % 1679616;
    return h.toString(36).padStart(4, '0');
  }

  function resolve(base, extra) {
    const c = context(base, extra);
    return {
      c,
      rules: rules.filter(r => r.w(c)).map(r => ({ ...r, key: key(r), owner: owner(r, c), added: typeof r.p === 'function' || r.p !== 'base' ? owner(r, c) !== c.base : false })),
      zombies: zombies.filter(z => z.p.some(c.has)).map(z => ({ ...z, rank: z.r[c.wd ? 1 : 0], owner: z.p.includes(c.base) ? c.base : z.p.find(c.has) }))
        .sort((a, b) => (a.rank ?? 98) - (b.rank ?? 98)),
      skills: skills.filter(s => s.w(c)),
      notices: notices.filter(n => n.w(c)).map(n => n.t)
        .concat(products.filter(p => p.check && c.has(p.id)).map(p => p.name + ' : ' + p.check))
    };
  }

  root.GUIDE = { products, sections, rules, zombies, skills, resolve, key };
})(globalThis);
