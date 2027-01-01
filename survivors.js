/* Survivants et compétences des règles classiques (Black Plague, Green Horde).
   Textes rédigés pour ce projet. {t} est remplacé par le type d'action de la compétence. */
(function (root) {
  const boxes = { bp: 'Black Plague', gh: 'Green Horde', hb1: 'Hero Box 1' };

  // Le texte et le nom de chaque type d'action
  const types = {
    Combat: 'd’attaque (mêlée, distance ou magie)', Melee: 'de mêlée', Ranged: 'à distance', Magic: 'de magie'
  };
  const typeNames = { Combat: 'Combat', Melee: 'Mêlée', Ranged: 'À distance', Magic: 'Magie' };

  const skills = [
    ['+1 Action', 'Une action de plus à chaque tour, à utiliser comme vous voulez. Tout le monde la gagne au niveau jaune.'],
    ['+1 Damage: [type]', 'Chaque touche inflige 1 dégât de plus lors d’une action {t}.'],
    ['+1 Damage with [Equipment]', 'Chaque touche inflige 1 dégât de plus avec cet équipement.'],
    ['+1 die: [type]', 'Lancez 1 dé de plus lors d’une action {t}. Avec une paire Dual, chaque arme ou sort gagne 1 dé, donc 2 dés en tout.'],
    ['+1 free Combat Action', 'Une action gratuite par tour, seulement pour attaquer en mêlée, à distance ou en magie.'],
    ['+1 free Enchantment Action', 'Une action gratuite par tour, seulement pour lancer un enchantement.'],
    ['+1 free Magic Action', 'Une action gratuite par tour, seulement pour attaquer avec un sort de combat.'],
    ['+1 free Melee Action', 'Une action gratuite par tour, seulement pour attaquer en mêlée.'],
    ['+1 free Move Action', 'Une action gratuite par tour, seulement pour se déplacer.'],
    ['+1 free Ranged Action', 'Une action gratuite par tour, seulement pour attaquer à distance.'],
    ['+1 free Search Action', 'Une action gratuite par tour, seulement pour fouiller. La limite d’une fouille par tour reste valable.'],
    ['+1 max Range', 'La portée maximale de vos armes à distance et de vos sorts de combat augmente de 1.'],
    ['+1 to dice roll: [type]', 'Ajoutez 1 au résultat de chaque dé lors d’une action {t}. Le maximum reste 6.'],
    ['+1 Zone per Move', 'Avancez d’une zone de plus à chaque déplacement. Se cumule avec les autres bonus. Entrer dans une zone avec des zombies vous arrête.'],
    ['2 Zones per Move Action', 'Pour 1 action, avancez de 1 ou 2 zones. Entrer dans une zone avec des zombies vous arrête.'],
    ['Ambidextrous', 'Toutes vos armes et tous vos sorts de combat comptent comme Dual. Il faut toujours deux cartes identiques en main.'],
    ['Barbarian', 'En mêlée, vous pouvez remplacer le nombre de dés de l’arme par le nombre de zombies dans la zone. Les bonus de dés s’ajoutent ensuite.'],
    ['Battle rage', 'Chaque action de mêlée qui tue au moins 1 zombie donne 1 dé de plus à vos mêlées suivantes. Le bonus se cumule jusqu’à la fin de votre tour.'],
    ['Blitz', 'Quand vous tuez le dernier zombie d’une zone, faites aussitôt 1 déplacement gratuit.'],
    ['Bloodlust: [type]', 'Pour 1 action : avancez de 2 zones au plus jusqu’à une zone avec au moins 1 zombie, puis faites aussitôt et gratuitement 1 action {t}.'],
    ['Born leader', 'Pendant votre tour, donnez 1 action gratuite à un autre Survivant. Il doit l’utiliser à son prochain tour, sinon elle est perdue.'],
    ['Break-in', 'Ouvrez les portes sans dé, sans outil et sans bruit. Cela coûte toujours 1 action, mais vous en avez 1 gratuite par tour, réservée aux portes. Les portes de couleur gardent leur condition.'],
    ['Brother in arms: [effect]', 'Dès qu’un autre Survivant est dans votre zone, tous les Survivants de la zone, vous compris, profitent de l’effet indiqué.'],
    ['Charge', 'Gratuit, autant de fois que vous voulez à votre tour : avancez de 2 zones au plus jusqu’à une zone avec au moins 1 zombie. Quitter une zone infestée coûte toujours des actions.'],
    ['Collector: [Zombie type]', 'Expérience doublée pour chaque zombie tué du type indiqué.'],
    ['Destiny', 'Une fois par tour, quand vous piochez une carte Équipement : défaussez-la sans effet et piochez-en une autre.'],
    ['Double casting', 'Chaque enchantement que vous lancez peut viser une cible de plus, gratuitement. Choisissez les deux cibles, puis appliquez l’effet à l’une et à l’autre.'],
    ['Free reload', 'Vos armes à recharger se rechargent sans dépenser d’action.'],
    ['Frenzy: [type]', 'Vos armes et sorts gagnent 1 dé par blessure que vous avez subie lors d’une action {t}. Avec une paire Dual, chacun gagne ces dés.'],
    ['Hit & run', 'Juste après une attaque qui tue au moins 1 zombie, faites 1 déplacement gratuit, sans payer pour les zombies présents dans la zone quittée.'],
    ['Hold your nose', 'Une fois par tour, si vous avez tué un zombie pendant ce round, fouillez gratuitement, même dans la rue ou une Crypte. La limite d’une fouille par tour reste valable.'],
    ['Iron hide', 'Vous avez une armure de 5+ même sans armure. Si vous en portez une, ajoutez 1 à chacun de vos dés d’armure (6 au maximum).'],
    ['Iron rain', 'À distance, vous pouvez remplacer le nombre de dés de l’arme par le nombre de zombies dans la zone visée. Les bonus de dés s’ajoutent ensuite.'],
    ['Ironclad: [Zombie type]', 'Ignorez toutes les blessures infligées par les zombies du type indiqué. « Walker » compte aussi pour les Walkers orques.'],
    ['Is that all you’ve got?', 'Quand vous allez être blessé, défaussez 1 carte Équipement de votre inventaire par blessure à annuler.'],
    ['Jump', 'Une fois par tour, pour 1 action : atteignez une zone visible à 2 zones de distance, en ignorant tout ce qui se trouve entre les deux. Les zombies de votre zone de départ se paient comme d’habitude.'],
    ['Lifesaver', 'Une fois par tour, gratuit : choisissez une zone à portée 1 avec au moins 1 zombie et ramenez-en les Survivants voulus dans la vôtre. Le passage doit être libre : ni mur, ni porte fermée, ni Crypte. Un Survivant peut refuser.'],
    ['Lock it down', 'Pour 1 action, fermez une porte ouverte de votre zone. La rouvrir ne fera pas apparaître de zombies.'],
    ['Loud', 'Une fois par tour : la zone où vous l’utilisez devient la plus bruyante du plateau jusqu’à votre prochain tour.'],
    ['Low profile', 'Les tirs et sorts des autres Survivants ne vous touchent jamais. Le feu de dragon et les engins de siège, si.'],
    ['Lucky', 'À chaque action ou jet d’armure, vous pouvez relancer une fois tous les dés. Le nouveau résultat remplace l’ancien.'],
    ['Mana rain', 'En magie, vous pouvez remplacer le nombre de dés du sort par le nombre de zombies dans la zone visée. Les bonus de dés s’ajoutent ensuite.'],
    ['Marksman', 'À distance et en magie, vous choisissez librement vos cibles. Vos ratés ne touchent pas les Survivants.'],
    ['Matching set!', 'Si vous fouillez et piochez une carte au symbole Dual, prenez aussitôt la même dans la pioche, puis mélangez-la.'],
    ['Point-blank', 'Tirez et lancez vos sorts dans votre propre zone, même si l’arme a une portée minimale. Vous y choisissez vos cibles et vos ratés ne touchent pas les Survivants.'],
    ['Reaper: [type]', 'Une fois par action {t}, une de vos touches tue un zombie identique de plus dans la même zone. Vous gagnez aussi son expérience.'],
    ['Regeneration', 'À la fin de chaque round, retirez toutes vos blessures. Sans effet si vous êtes éliminé.'],
    ['Roll 6: +1 die [type]', 'Chaque 6 obtenu lors d’une action {t} donne 1 dé de plus à lancer, et ainsi de suite tant que vous faites des 6. Faites d’abord vos relances.'],
    ['Rotten', 'Si vous finissez votre tour sans avoir attaqué, tiré au trébuchet ni fait de bruit, les zombies vous ignorent et vous ne comptez plus comme un bruit. L’effet cesse dès que vous faites l’un des trois. Quitter une zone infestée coûte toujours des actions.'],
    ['Scavenger', 'Vous pouvez fouiller dans n’importe quelle zone sans zombie, même dans la rue.'],
    ['Search: +1 card', 'Piochez 1 carte de plus quand vous fouillez.'],
    ['Shove', 'Une fois par tour, gratuit : repoussez tous les zombies de votre zone vers une zone à portée 1. Le passage doit être libre, sans mur ni porte fermée. Haies, barrières et trous d’eau ne gênent pas.'],
    ['Slippery', 'Quittez une zone infestée sans payer d’action en plus. Entrer dans une zone avec des zombies vous arrête toujours.'],
    ['Spellbook', 'Les sorts et enchantements de votre sac comptent comme s’ils étaient en main. Vous n’utilisez quand même que 2 sorts de combat Dual à la fois.'],
    ['Spellcaster', 'Une action gratuite par tour, pour attaquer en magie ou lancer un enchantement.'],
    ['Sprint', 'Une fois par tour, pour 1 action de déplacement : avancez de 2 ou 3 zones. Entrer dans une zone avec des zombies vous arrête.'],
    ['Starts with a [Equipment]', 'Vous recevez la carte indiquée à la mise en place, en plus de l’équipement de départ.'],
    ['Steady hand', 'À distance et en magie, vos ratés épargnent les Survivants de votre choix. Le feu de dragon les tue toujours.'],
    ['Super strength', 'Vos armes de mêlée infligent 3 dégâts : assez pour une Abomination.'],
    ['Swordmaster', 'Toutes vos armes de mêlée comptent comme Dual. Il faut toujours deux cartes identiques en main.'],
    ['Tactician', 'Jouez votre tour quand vous voulez pendant la phase des joueurs, avant ou après n’importe quel Survivant.'],
    ['Taunt', 'Une fois par tour, gratuit : choisissez une zone que vous voyez. Tous ses zombies jouent aussitôt et viennent vers vous, en ignorant les autres Survivants.'],
    ['Tough', 'À chaque phase des zombies, ignorez la première blessure reçue d’un zombie.'],
    ['Transmutation', 'Pour 1 action, autant de fois que vous voulez : défaussez une carte Équipement et piochez-en une autre, puis rangez votre inventaire. Ce n’est pas une fouille.'],
    ['Trick shot', 'Avec une paire Dual à distance ou en magie, vous pouvez viser deux zones différentes dans la même action.'],
    ['Zombie link', 'À chaque carte Activation supplémentaire piochée, jouez un tour de plus, avant les zombies concernés.']
  ].map(([en, d]) => ({ en, n: root.NOMS.fr(en), d })).sort((a, b) => a.n.localeCompare(b.n, 'fr'));

  // b : bleu, o : orange, r : rouge. Jaune = +1 Action pour tous. k : carte permise sur l'emplacement Corps
  const survivors = [
    { n: 'Ann', box: 'bp', i: 'Court au contact et multiplie les attaques.', b: 'Bloodlust: Melee', o: ['+1 free Magic Action', '+1 free Melee Action'], r: ['+1 free Combat Action', '+1 to dice roll: Combat', 'Roll 6: +1 die Combat'], k: 'Dague' },
    { n: 'Baldric', box: 'bp', i: 'Le spécialiste de la magie.', b: 'Spellcaster', o: ['+1 free Magic Action', 'Spellbook'], r: ['+1 die: Magic', '+1 free Combat Action', '+1 to dice roll: Melee'], k: 'Épée' },
    { n: 'Clovis', box: 'bp', i: 'Combattant de mêlée, idéal avec deux armes identiques.', b: '+1 die: Melee', o: ['+1 free Melee Action', 'Swordmaster'], r: ['+1 free Combat Action', '+1 to dice roll: Combat', 'Hit & run'], k: 'Bouclier' },
    { n: 'Nelly', box: 'bp', i: 'Très mobile : objectifs, fouille et coups rapides.', b: '+1 free Move Action', o: ['Bloodlust: Melee', 'Slippery'], r: ['+1 free Combat Action', '+1 to dice roll: Combat', 'Hit & run'], k: 'Dague' },
    { n: 'Samson', box: 'bp', i: 'Solide, tient la ligne et frappe fort.', b: 'Iron hide', o: ['+1 die: Combat', '+1 to dice roll: Melee'], r: ['+1 Damage: Melee', '+1 free Combat Action', 'Barbarian'], k: 'Bouclier' },
    { n: 'Silas', box: 'bp', i: 'Le tireur précis.', b: '+1 to dice roll: Ranged', o: ['+1 free Ranged Action', 'Point-blank'], r: ['+1 die: Ranged', '+1 free Combat Action', 'Iron rain'], k: 'Épée' },

    { n: 'Asim', box: 'gh', i: 'Attire les zombies à lui, puis les fauche en mêlée.', b: 'Taunt', o: ['+1 free Melee Action', '+1 free Move Action'], r: ['+1 to dice roll: Melee', 'Bloodlust: Melee', 'Reaper: Combat'], k: 'Dague courbe' },
    { n: 'Berin', box: 'gh', i: 'Repousse les zombies, puis cogne fort en mêlée.', b: 'Shove', o: ['+1 die: Melee', '+1 free Melee Action'], r: ['+1 Damage: Melee', '+1 free Combat Action', 'Bloodlust: Melee'], k: 'Hache naine' },
    { n: 'Johannes', box: 'gh', i: 'Transforme l’équipement inutile et tire de loin.', b: 'Transmutation', o: ['+1 free Ranged Action', '+1 to dice roll: Ranged'], r: ['+1 free Ranged Action', '+1 max Range', 'Reaper: Ranged'], k: 'Arbalète' },
    { n: 'Megan', box: 'gh', i: 'Renforce deux alliés à la fois et se bat en magie ou en mêlée.', b: 'Double casting', o: ['+1 free Melee Action', 'Spellbook'], r: ['+1 free Combat Action', '+1 to dice roll: Magic', '+1 to dice roll: Melee'], k: 'Vitesse (enchantement)' },
    { n: 'Rolf', box: 'gh', i: 'Fonce dans la mêlée et s’emballe à chaque victime.', b: 'Bloodlust: Melee', o: ['+1 free Melee Action', 'Jump'], r: ['+1 free Combat Action', 'Battle rage', 'Shove'], k: 'Grande hache' },
    { n: 'Seli', box: 'gh', i: 'Saute, frappe et repart.', b: 'Jump', o: ['+1 free Melee Action', 'Hit & run'], r: ['+1 free Move Action', 'Roll 6: +1 die Combat', 'Zombie link'], k: 'Dague courbe' },

    { n: 'Arnaud', box: 'hb1', i: 'Équipe le groupe grâce à sa fouille gratuite.', b: '+1 free Search Action', o: ['+1 die: Melee', '+1 free Move Action'], r: ['+1 free Combat Action', 'Iron hide', 'Reaper: Combat'], k: 'Torche' },
    { n: 'Glynda', box: 'hb1', i: 'La plus résistante, toujours en première ligne.', b: 'Tough', o: ['+1 free Melee Action', 'Iron hide'], r: ['+1 Damage: Melee', '+1 free Combat Action', '+1 to dice roll: Melee'], k: 'Marteau' },
    { n: 'Julian', box: 'hb1', i: 'Tue, fouille et s’échappe.', b: 'Hold your nose', o: ['+1 Damage: Melee', 'Hit & run'], r: ['+1 free Combat Action', 'Jump', 'Reaper: Combat'], k: 'Dague' },
    { n: 'Sylvia', box: 'hb1', i: 'Provoque les zombies et les reçoit avec deux lames.', b: 'Taunt', o: ['Swordmaster', 'Reaper: Melee'], r: ['+1 die: Combat', '+1 free Combat Action', '+1 to dice roll: Combat'], k: 'Hache' },
    { n: 'Tucker', box: 'hb1', i: 'Repousse les zombies, polyvalent et chanceux.', b: 'Shove', o: ['Lucky', 'Spellcaster'], r: ['+1 die: Combat', '+1 free Combat Action', 'Free reload'], k: 'Hache' }
  ];

  const exact = Object.fromEntries(skills.map(s => [s.en, s]));
  // 'Bloodlust: Melee' → 'Soif de sang : Mêlée', texte compris. Les Survivants gardent les clés anglaises de noms.js.
  function explain(name) {
    if (exact[name]) return exact[name];
    const m = name.match(/^(.*?) ?(Combat|Melee|Ranged|Magic)$/), s = m && exact[m[1] + ' [type]'];
    if (!s) throw new Error('Compétence inconnue : ' + name);
    return { en: name, n: s.n.replace('[type]', typeNames[m[2]]), d: s.d.replace('{t}', types[m[2]]) };
  }
  const general = s => s.d.replace('{t}', 'du type indiqué');

  root.SURV = { boxes, skills, survivors, explain, general };
})(globalThis);
