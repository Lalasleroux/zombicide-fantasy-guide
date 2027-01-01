/* Noms français des compétences. Clé : nom anglais en minuscules.
   Sans astérisque : nom lu dans une source de l'édition française (livret Zombicide saison 1 chez Edge, fiches françaises des saisons 2 et 3).
   Avec * : traduction du projet, à comparer avec votre fiche. */
(function (root) {
  const list = {
    '+1 action': '+1 Action', '+1 damage: [type]': '+1 Dégât : [type]', '+1 damage': '+1 Dégât : [type]',
    '+1 damage with [equipment]': '+1 Dégât avec [équipement]*',
    '+1 die: [type]': '+1 dé : [type]', '+1 die': '+1 dé : [type]',
    '+1 to dice roll: [type]': '+1 au résultat du dé : [type]', '+1 to dice roll': '+1 au résultat du dé : [type]',
    '+1 free combat action': '+1 Action de Combat gratuite', '+1 free enchantment action': '+1 Action d’Enchantement gratuite*',
    '+1 free magic action': '+1 Action de Magie gratuite*', '+1 free melee action': '+1 Action de Mêlée gratuite',
    '+1 free move action': '+1 Action de Déplacement gratuite', '+1 free ranged action': '+1 Action à distance gratuite',
    '+1 free search action': '+1 Action de Fouille gratuite', '+1 free action (type)': '+1 Action gratuite (du type indiqué)',
    '+1 max range': '+1 Portée max', '+1 zone per move': '+1 Zone par Déplacement',
    '2 zones per move action': '2 Zones par Action de Déplacement', '2 ou 3 zones per move': '2 ou 3 Zones par Action de Déplacement',
    'ambidextrous': 'Ambidextre', 'barbarian': 'Barbare*', 'battle rage': 'Rage de bataille*', 'blitz': 'Blitz*',
    'bloodlust: [type]': 'Soif de sang : [type]', 'bloodlust': 'Soif de sang : [type]', 'born leader': 'Chef-né', 'break-in': 'Effraction',
    'brother in arms: [effect]': 'Frère d’armes : [effet]*', 'brother in arms': 'Frère d’armes : [effet]*', 'charge': 'Charge*',
    'collector: [zombie type]': 'Collectionneur : [type de zombie]*', 'collector': 'Collectionneur : [type de zombie]*',
    'destiny': 'Destinée', 'double casting': 'Double incantation*', 'free reload': 'Rechargement gratuit',
    'frenzy: [type]': 'Frénésie : [type]*', 'frenzy': 'Frénésie : [type]*', 'hit & run': 'Fuite', 'hold your nose': 'Charognard',
    'iron hide': 'Peau de fer*', 'iron rain': 'Pluie de fer*', 'ironclad: [zombie type]': 'Cuirassé : [type de zombie]*', 'ironclad': 'Cuirassé : [type de zombie]*',
    'is that all you’ve got?': 'C’est tout ce que t’as ?', 'jump': 'Saut', 'lifesaver': 'Ange gardien', 'lock it down': 'Barricade',
    'loud': 'Bruyant', 'low profile': 'Profil bas*', 'lucky': 'Chanceux', 'mana rain': 'Pluie de mana*', 'marksman': 'Tireur d’élite*',
    'matching set!': 'Les deux font la paire', 'matching set': 'Les deux font la paire', 'point-blank': 'À bout portant',
    'reaper: [type]': 'Faucheur : [type]', 'reaper': 'Faucheur : [type]', 'regeneration': 'Régénération*',
    'roll 6: +1 die [type]': 'Sur un 6 : +1 dé : [type]', 'roll 6: +1 die': 'Sur un 6 : +1 dé : [type]', 'rotten': 'Putréfié*',
    'scavenger': 'Pillard', 'search: +1 card': 'Fouille : +1 carte', 'shove': 'Poussée', 'slippery': 'Insaisissable',
    'spellbook': 'Grimoire*', 'spellcaster': 'Lanceur de sorts*', 'sprint': 'Sprint',
    'starts with a [equipment]': 'Possède : [équipement]', 'starts with (équipement)': 'Possède : [équipement]',
    'steady hand': 'Précision chirurgicale', 'super strength': 'Force surhumaine*', 'swordmaster': 'Maître d’armes', 'tactician': 'Tacticien',
    'taunt': 'Provocation', 'tough': 'Coriace', 'transmutation': 'Transmutation*', 'trick shot': 'Double détente', 'zombie link': 'Lien zombie*',
    'medic': 'Médic',
    // White Death et extensions : aucune source française trouvée
    'combat reflexes': 'Réflexes de combat*', 'escalation': 'Escalade*', 'freeze': 'Gel*', 'guards: (effet)': 'Gardes : (effet)*',
    'bridge walker': 'Arpenteur des ponts*', 'ice walker': 'Marche sur glace*', 'ice warrior': 'Guerrier des glaces*', 'search: 2 cards': 'Fouille : 2 cartes*',
    'bird’s-eye view': 'Vue aérienne*', 'can search more than once': 'Fouilles multiples*', 'close-quarter master': 'Maître du corps à corps*',
    'corruption searcher': 'Fouille en Corruption*', 'corruption walker': 'Marche en Corruption*', 'dual expert': 'Expert Dual*', 'ghost sight': 'Vision spectrale*',
    'hoard': 'Réserve', 'improvised weapon': 'Arme improvisée*', 'range 2+: (compétence)': 'Portée 2+ : (compétence)*', 'reach': 'Allonge*',
    'ruin searcher': 'Fouille des ruines*', 'ruin sight': 'Vision des ruines*', 'safe search': 'Fouille prudente*', 'starts with 2 ap': 'Commence avec 2 points d’adrénaline*',
    'vault picker': 'Récupérateur de Crypte*', 'wall climber': 'Grimpeur de remparts*', '+2 dice (chi)': '+2 dés (Chi)*', 'inner god': 'Dieu intérieur*'
  };
  root.NOMS = { list, fr(en) { const f = list[en.toLowerCase()]; if (!f) throw new Error('Nom français manquant : ' + en); return f; } };
})(globalThis);
