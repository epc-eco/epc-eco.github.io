/* Banque de questions — Chapitre 21 : Endettement et poursuite
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-21-endettement-et-poursuite",
  titre: "Chapitre 21 · Endettement et poursuite",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 16 et 19",
    modes: "Trois modes de poursuite",
    principes: "Les principes de base",
    feries: "Féries et suspension",
    for: "Le for de la poursuite",
    debut: "Le début de la poursuite",
    opposition: "L'opposition et la mainlevée",
    continuation: "La continuation de la poursuite",
    saisie: "La saisie",
    salaire: "La saisie de salaire",
    faillite: "La faillite",
    gage: "La poursuite en réalisation de gage",
    particuliers: "Séquestre et action révocatoire",
    "faillite-personnelle": "La faillite personnelle",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 16", revoir: "rappel",
      q: "Votre client ne paie pas sa facture. Pouvez-vous aller chercher l'argent vous-même chez lui ?",
      options: ["Non : il est interdit de se faire justice soi-même, il faut passer par l'office des poursuites", "Oui, si la facture dépasse 1000 francs", "Oui, avec un témoin", "Oui, mais seulement le dimanche"],
      correct: [0],
      explication: "La poursuite est l'exécution forcée organisée par l'État (loi sur la poursuite pour dettes et la faillite, LP).",
    },

    /* ============ 1. MODES ============ */
    {
      id: "m1", type: "tableau", sujet: "Mode de poursuite", revoir: "modes",
      q: "Quel mode de poursuite s'applique ?",
      colonnes: ["Saisie", "Faillite", "Réalisation de gage"],
      lignes: [
        { t: "Un particulier, non inscrit au registre du commerce, ne paie pas son loyer.", c: [0] },
        { t: "Une SA ne paie pas son fournisseur.", c: [1] },
        { t: "Un propriétaire ne paie plus les intérêts de son hypothèque.", c: [2] },
        { t: "Une étudiante ne paie pas sa facture de téléphone.", c: [0] },
        { t: "Une Sàrl ne paie pas une facture de 8000 francs.", c: [1] },
      ],
      explication: "Débiteur non inscrit au RC : saisie. Débiteur inscrit au RC : faillite. Dette garantie par un gage : réalisation de gage.",
    },
    {
      id: "m2", type: "choix", sujet: "Mode de poursuite", revoir: "modes",
      q: "Qu'est-ce qui est <b>identique</b> dans les trois modes de poursuite ?",
      options: ["La procédure préalable : réquisition de poursuite et commandement de payer", "La vente aux enchères", "La faillite", "L'acte de défaut de biens"],
      correct: [0],
      explication: "Toute poursuite commence de la même manière. C'est seulement à la continuation que les chemins se séparent.",
    },

    /* ============ 2. PRINCIPES ============ */
    {
      id: "p1", type: "vf", sujet: "Principes de base", revoir: "principes",
      q: "Vrai ou faux ?",
      items: [
        { t: "C'est toujours le créancier qui fait avancer la poursuite.", v: true, note: "Rien ne se passe s'il ne dépose pas les réquisitions." },
        { t: "C'est le débiteur qui avance les frais de poursuite.", v: false, note: "Le créancier les avance ; ils sont ensuite facturés au débiteur." },
        { t: "Pour entamer une poursuite, on s'adresse au tribunal.", v: false, note: "On s'adresse toujours à l'office des poursuites." },
      ],
    },
    {
      id: "p2", type: "trous", sujet: "Principes de base", revoir: "principes",
      q: "Complétez.",
      texte: "Pour entamer une poursuite, le créancier s'adresse à l'[[*office des poursuites|autorité de conciliation|administration fiscale]]. Les actes de poursuite peuvent avoir lieu de [[*7 h à 20 h|8 h à 18 h|0 h à 24 h]], sauf pendant les [[*féries|vacances scolaires|week-ends prolongés seulement]].",
    },
    {
      id: "p3", type: "choix", multiple: true, sujet: "Féries", revoir: "feries",
      q: "Quand les actes de poursuite sont-ils interdits ? (plusieurs réponses)",
      options: ["7 jours avant et après Pâques", "7 jours avant et après Noël", "Du 15 au 31 juillet", "Entre 20 h et 7 h, les dimanches et jours fériés", "Tout le mois d'août", "Pendant les vacances du créancier"],
      correct: [0, 1, 2, 3],
      explication: "Ce sont les féries. Il existe aussi des cas de suspension pour le débiteur : service militaire, maladie grave, décès d'un proche.",
    },
    {
      id: "p4", type: "choix", sujet: "Suspension", revoir: "feries",
      q: "Lequel de ces cas peut <b>suspendre</b> une poursuite contre un débiteur ?",
      options: ["Il accomplit son service militaire", "Il part en vacances", "Il change de numéro de téléphone", "Il déménage dans la même ville"],
      correct: [0],
      explication: "Service militaire, maladie grave, décès d'un proche : la loi protège le débiteur temporairement.",
    },
    {
      id: "p5", type: "tableau", sujet: "Le for", revoir: "for",
      q: "Où se trouve le for de la poursuite ?",
      colonnes: ["Domicile du débiteur", "Siège de l'entreprise", "Lieu du gage ou domicile du débiteur"],
      lignes: [
        { t: "Le débiteur est une personne physique domiciliée à Bulle.", c: [0] },
        { t: "Le débiteur est une SA dont le siège est à Fribourg.", c: [1] },
        { t: "La dette est garantie par un chalet à Charmey.", c: [2] },
      ],
      explication: "Le for est le lieu où commence l'action : on poursuit le débiteur chez lui.",
    },

    /* ============ 3. DÉBUT ============ */
    {
      id: "d1", type: "choix", sujet: "Début de la poursuite", revoir: "debut",
      q: "Quel est l'ordre correct ?",
      options: [
        "Réquisition de poursuite (créancier → OP) → commandement de payer (OP → débiteur)",
        "Commandement de payer → réquisition de poursuite",
        "Saisie → commandement de payer → réquisition",
        "Faillite → réquisition → commandement de payer",
      ],
      correct: [0],
      explication: "Le créancier dépose la réquisition ; l'office notifie ensuite le commandement de payer au débiteur.",
    },
    {
      id: "d2", type: "tableau", sujet: "Délais", revoir: "debut",
      q: "Le débiteur reçoit un commandement de payer. Quel est le délai ?",
      colonnes: ["10 jours", "20 jours"],
      lignes: [
        { t: "Pour faire opposition", c: [0] },
        { t: "Pour payer", c: [1] },
      ],
      explication: "Opposition dans les 10 jours ; paiement dans les 20 jours.",
    },
    {
      id: "d3", type: "tableau", sujet: "Réaction du débiteur", revoir: "debut",
      q: "Que se passe-t-il ensuite ?",
      colonnes: ["La poursuite s'arrête", "Le créancier doit aller chez le juge", "La poursuite continue"],
      lignes: [
        { t: "Le débiteur paie dans les 20 jours.", c: [0] },
        { t: "Le débiteur fait opposition.", c: [1] },
        { t: "Le débiteur ne fait rien.", c: [2] },
      ],
      explication: "L'opposition bloque la poursuite : le créancier doit obtenir la mainlevée.",
    },
    {
      id: "d4", type: "vf", sujet: "Opposition", revoir: "debut",
      q: "Vrai ou faux ?",
      items: [
        { t: "Faire opposition est gratuit et n'a pas besoin d'être motivé.", v: true },
        { t: "Faire opposition supprime la dette.", v: false, note: "Elle bloque seulement la poursuite : le créancier peut demander la mainlevée au juge." },
      ],
    },

    /* ============ 4. OPPOSITION ============ */
    {
      id: "o1", type: "tableau", sujet: "Mainlevée", revoir: "opposition",
      q: "Le créancier possède ce document. Quelle mainlevée peut-il demander ?",
      colonnes: ["Mainlevée définitive", "Mainlevée provisoire", "Aucune : action en reconnaissance de dette"],
      lignes: [
        { t: "Un jugement exécutoire du tribunal", c: [0] },
        { t: "Un bulletin de livraison signé par le débiteur", c: [1] },
        { t: "Une reconnaissance de dette signée", c: [1] },
        { t: "Aucune preuve écrite (accord oral)", c: [2] },
      ],
      explication: "Décision d'une autorité : mainlevée définitive. Simple document signé prouvant la dette : mainlevée provisoire. Sans preuve : procès civil ordinaire.",
    },
    {
      id: "o2", type: "choix", sujet: "Mainlevée provisoire", revoir: "opposition",
      q: "Après une mainlevée <b>provisoire</b>, que peut encore faire le débiteur ?",
      options: [
        "Intenter une action en libération de dette devant le juge civil",
        "Faire une nouvelle opposition",
        "Rien du tout",
        "Demander la faillite du créancier",
      ],
      correct: [0],
      explication: "S'il gagne, la poursuite s'arrête. S'il perd (ou ne fait rien), la poursuite continue.",
    },
    {
      id: "o3", type: "choix", sujet: "Opposition", revoir: "opposition",
      q: "Le créancier n'a <b>aucune preuve écrite</b> de la dette. Que doit-il faire après l'opposition ?",
      options: [
        "Intenter une action en reconnaissance de dette devant le juge civil",
        "Demander la mainlevée définitive",
        "Requérir directement la saisie",
        "Abandonner : sans écrit, aucune dette n'existe",
      ],
      correct: [0],
      explication: "S'il gagne, il obtient un jugement qui vaut mainlevée ; la poursuite continue. S'il perd, c'est la fin.",
    },
    {
      id: "o4", type: "ouverte", sujet: "Opposition", revoir: "opposition",
      q: "Expliquez la différence entre mainlevée définitive et mainlevée provisoire.",
      modele: "La mainlevée <b>définitive</b> est accordée sur la base d'une <b>décision d'une autorité</b> (jugement, taxation fiscale, amende, pension fixée par un juge) : le débiteur ne peut plus contester la dette. La mainlevée <b>provisoire</b> repose sur une simple <b>reconnaissance de dette</b> (document signé, quittance, acte de défaut de biens) : le débiteur peut encore intenter une <b>action en libération de dette</b>.",
    },

    /* ============ 5. CONTINUATION, SAISIE ============ */
    {
      id: "s1", type: "choix", sujet: "Continuation", revoir: "continuation",
      q: "Une SA inscrite au RC doit des cotisations à l'AVS. Quelle voie s'applique ?",
      options: ["La saisie : les dettes de droit public (AVS, impôts) passent par la saisie", "La faillite", "La réalisation de gage", "Aucune"],
      correct: [0],
      explication: "Exception : même pour un débiteur inscrit au RC, les dettes envers l'AVS et les redevances publiques sont poursuivies par voie de saisie.",
    },
    {
      id: "s2", type: "choix", sujet: "Saisie", revoir: "saisie",
      q: "Après la réquisition de continuer la poursuite, que fait l'office dans la voie de la saisie ?",
      options: ["Il envoie un avis de saisie au débiteur et saisit son salaire ou ses biens", "Il déclare la faillite", "Il convoque une conciliation", "Il efface la dette"],
      correct: [0],
      explication: "La saisie porte d'abord sur le salaire (90 % des cas) ou sur les biens saisissables.",
    },
    {
      id: "s3", type: "tableau", sujet: "Biens insaisissables", revoir: "saisie",
      q: "Ce bien peut-il être saisi ?",
      colonnes: ["Saisissable", "Insaisissable"],
      lignes: [
        { t: "Le lit, la table et les chaises du débiteur", c: [1] },
        { t: "Une deuxième voiture de luxe", c: [0] },
        { t: "Les outils de travail d'un menuisier", c: [1] },
        { t: "Une collection de montres de valeur", c: [0] },
        { t: "La nourriture et le chauffage pour deux mois", c: [1] },
      ],
      explication: "La loi laisse au débiteur ce qui est indispensable pour vivre et travailler : biens personnels, meubles nécessaires, objets de culte, outils, alimentation et chauffage pour 2 mois, certaines rentes.",
    },
    {
      id: "s4", type: "choix", multiple: true, sujet: "Acte de défaut de biens", revoir: "saisie",
      q: "Que sait-on de l'<b>acte de défaut de biens</b> (ADB) ? (plusieurs réponses)",
      options: [
        "Il atteste le solde impayé d'une dette",
        "Il est valable 20 ans",
        "Il ne produit pas d'intérêts",
        "Il vaut reconnaissance de dette",
        "Il efface définitivement la dette",
      ],
      correct: [0, 1, 2, 3],
      explication: "Il permet de relancer la poursuite sans nouveau commandement de payer (dans les 6 mois) dès que le débiteur a de nouveau des moyens.",
    },
    {
      id: "s5", type: "choix", sujet: "Saisie de salaire", revoir: "salaire",
      q: "L'office des poursuites avise l'employeur d'une saisie de salaire. L'employeur peut-il refuser ?",
      options: ["Non, le refus est interdit : il doit verser la part saisie à l'office", "Oui, s'il n'est pas d'accord", "Oui, s'il paie lui-même la dette", "Oui, si l'employé est apprenti"],
      correct: [0],
      explication: "Des arrangements restent possibles entre le débiteur et l'office.",
    },
    {
      id: "s6", type: "trous", sujet: "Minimum vital", revoir: "salaire",
      q: "Complétez (montants de l'exemple de la théorie).",
      texte: "Salaire net : 4500 francs. Minimum vital : 3000 francs. L'office peut saisir [[*1500|4500|3000]] francs par mois ; le débiteur garde [[*3000|1500|0]] francs.",
    },
    {
      id: "s7", type: "ouverte", sujet: "Minimum vital", revoir: "salaire",
      q: "Pourquoi l'office ne saisit-il jamais tout le salaire ?",
      modele: "Le débiteur doit pouvoir <b>vivre</b> avec sa famille : l'office lui laisse le <b>minimum vital</b> (montant de base, loyer, assurance maladie, frais indispensables pour travailler). Seule la part qui <b>dépasse</b> le minimum vital est saisie. Sinon, le débiteur tomberait à l'aide sociale.",
    },

    /* ============ 6. FAILLITE ============ */
    {
      id: "f1", type: "choix", sujet: "Faillite", revoir: "faillite",
      q: "Dans la voie de la faillite, quel document l'office envoie-t-il après la réquisition de continuer la poursuite ?",
      options: ["Une commination de faillite", "Un avis de saisie", "Un acte de défaut de biens", "Un certificat d'insuffisance de gage"],
      correct: [0],
      explication: "La commination avertit le débiteur : s'il ne paie pas, le créancier pourra demander la faillite au juge.",
    },
    {
      id: "f2", type: "choix", sujet: "Faillite", revoir: "faillite",
      q: "Qui prononce la <b>faillite</b> ?",
      options: ["Le juge de la faillite, sur réquisition du créancier", "L'office des poursuites, seul", "Le créancier lui-même", "Le registre du commerce"],
      correct: [0],
      explication: "Après le jugement, la faillite est liquidée (procédure ordinaire ou sommaire) ou suspendue faute d'actifs.",
    },
    {
      id: "f3", type: "tableau", sujet: "Saisie ou faillite ?", revoir: "faillite",
      q: "Saisie ou faillite ?",
      colonnes: ["Saisie", "Faillite"],
      lignes: [
        { t: "On ne prend que ce qu'il faut pour payer le créancier qui poursuit.", c: [0] },
        { t: "Tout le patrimoine du débiteur est liquidé au profit de tous les créanciers.", c: [1] },
        { t: "Le débiteur reçoit une commination.", c: [1] },
        { t: "Le débiteur reçoit un avis de saisie.", c: [0] },
      ],
      explication: "La saisie est une exécution individuelle ; la faillite, une exécution générale.",
    },
    {
      id: "f4", type: "choix", sujet: "Concordat", revoir: "faillite",
      q: "Qu'est-ce qu'un <b>concordat</b> ?",
      options: [
        "Un accord avec les créanciers, qui renoncent à une partie de leur créance ou accordent un délai, pour éviter la faillite",
        "Un jugement de faillite",
        "Une vente aux enchères",
        "Une amende fiscale",
      ],
      correct: [0],
      explication: "Le concordat permet souvent de sauver l'entreprise.",
    },

    /* ============ 7. GAGE ============ */
    {
      id: "g1", type: "choix", sujet: "Réalisation de gage", revoir: "gage",
      q: "Le prix de vente du gage ne couvre pas toute la dette. Que reçoit le créancier ?",
      options: ["Un certificat d'insuffisance de gage", "Un acte de défaut de biens après faillite", "Une commination", "Rien du tout"],
      correct: [0],
      explication: "Avec ce certificat, il peut poursuivre le débiteur pour le solde par la voie ordinaire.",
    },
    {
      id: "g2", type: "vf", sujet: "Réalisation de gage", revoir: "gage",
      q: "Vrai ou faux ?",
      items: [
        { t: "La poursuite en réalisation de gage commence aussi par un commandement de payer.", v: true },
        { t: "Le débiteur a 10 jours pour faire opposition.", v: true },
        { t: "Dans cette poursuite, l'office saisit d'abord le salaire du débiteur.", v: false, note: "On vend d'abord le gage (l'immeuble, l'objet nanti)." },
      ],
    },

    /* ============ 8. CAS PARTICULIERS ============ */
    {
      id: "c1", type: "tableau", sujet: "Séquestre ou révocatoire ?", revoir: "particuliers",
      q: "Quelle mesure ?",
      colonnes: ["Séquestre", "Action révocatoire"],
      lignes: [
        { t: "Le débiteur prépare sa fuite à l'étranger et vide ses comptes.", c: [0] },
        { t: "Juste avant sa faillite, le débiteur vend sa voiture à son frère pour 1 franc.", c: [1] },
        { t: "Le débiteur n'a pas de domicile fixe.", c: [0] },
        { t: "Le débiteur rembourse en premier son meilleur ami, au détriment des autres créanciers.", c: [1] },
      ],
      explication: "Séquestre : saisie immédiate des biens, avant que le débiteur ne les fasse disparaître. Action révocatoire : annuler des actes qui ont appauvri le débiteur au détriment des créanciers.",
    },
    {
      id: "c2", type: "choix", multiple: true, sujet: "Action révocatoire", revoir: "particuliers",
      q: "Quels actes du débiteur peuvent être révoqués ? (plusieurs réponses)",
      options: ["Une vente à un prix bien inférieur à la valeur réelle", "Un paiement insolite", "Le paiement d'une dette pas encore échue", "Le paiement normal de son loyer"],
      correct: [0, 1, 2],
      explication: "Ces actes avantagent un créancier ou appauvrissent le débiteur au détriment des autres.",
    },

    /* ============ 9. FAILLITE PERSONNELLE ============ */
    {
      id: "fp1", type: "vf", sujet: "Faillite personnelle", revoir: "faillite-personnelle",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un particulier peut se déclarer lui-même en faillite (déclaration d'insolvabilité).", v: true },
        { t: "La faillite personnelle efface aujourd'hui toutes les dettes.", v: false, note: "Les dettes restent : les créanciers reçoivent des actes de défaut de biens. Une nouvelle loi permettra une libération des dettes, mais elle n'est pas encore en vigueur." },
        { t: "Le débiteur doit pouvoir payer les frais de la procédure.", v: true },
      ],
    },
    {
      id: "fp2", type: "choix", sujet: "Faillite personnelle", revoir: "faillite-personnelle",
      q: "Quel est l'effet immédiat d'une faillite personnelle ?",
      options: ["Les poursuites en cours sont suspendues", "Le débiteur perd son droit de vote", "Le débiteur est emprisonné", "Toutes les dettes disparaissent"],
      correct: [0],
      explication: "Le débiteur repart d'une situation où il peut équilibrer son budget, mais les dettes restent dues.",
    },
    {
      id: "fp3", type: "ouverte", sujet: "Faillite personnelle", revoir: "faillite-personnelle",
      q: "À quelles conditions la faillite personnelle est-elle possible ?",
      modele: "Toute <b>autre possibilité de remboursement est exclue</b> (pas d'arrangement possible) ; le <b>budget sera équilibré</b> après la faillite ; le débiteur peut <b>payer les frais</b> de la procédure.",
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "x1", type: "choix", sujet: "Synthèse", revoir: "debut",
      q: "Léo reçoit un commandement de payer pour une facture qu'il a déjà payée. Que doit-il faire ?",
      options: ["Faire opposition dans les 10 jours", "Payer une deuxième fois dans les 20 jours", "Attendre la saisie", "Demander sa propre faillite"],
      correct: [0],
      explication: "S'il ne réagit pas, la poursuite continue comme s'il reconnaissait la dette.",
    },
    {
      id: "x2", type: "ouverte", sujet: "Synthèse", revoir: "saisie",
      q: "Mme Rey (non inscrite au RC) doit 3000 francs à un garage, qui a une facture signée. Elle fait opposition. Décrivez la suite de la poursuite jusqu'à la vente.",
      modele: "Le garage demande au juge la <b>mainlevée provisoire</b> (facture signée = reconnaissance de dette). Si Mme Rey n'intente pas d'action en libération de dette (ou la perd), le garage dépose la <b>réquisition de continuer la poursuite</b>. Comme elle n'est pas au RC, c'est la <b>saisie</b> : avis de saisie, saisie de salaire ou de biens. Le garage peut ensuite requérir la <b>vente</b> ; s'il reste un solde, il reçoit un <b>acte de défaut de biens</b>.",
    },
    /* ============ COMPLÉMENTS ============ */
    {
      id: "x3", type: "tableau", sujet: "Qui fait quoi ?", revoir: "debut",
      q: "Qui accomplit cet acte ?",
      colonnes: ["Créancier", "Office des poursuites", "Juge", "Débiteur"],
      lignes: [
        { t: "La réquisition de poursuite", c: [0] },
        { t: "Le commandement de payer", c: [1] },
        { t: "L'opposition", c: [3] },
        { t: "La mainlevée", c: [2] },
        { t: "La commination de faillite", c: [1] },
        { t: "Le jugement de faillite", c: [2] },
      ],
      explication: "Le créancier demande, l'office exécute, le juge tranche les contestations, le débiteur peut s'opposer.",
    },
    {
      id: "s8", type: "choix", sujet: "Saisie de salaire", revoir: "salaire",
      q: "Combien de temps une saisie de salaire peut-elle durer au maximum ?",
      options: ["Un an", "Un mois", "Dix ans", "Toute la vie"],
      correct: [0],
      explication: "Si la dette n'est pas couverte après un an, le créancier reçoit un acte de défaut de biens pour le solde.",
    },
    {
      id: "c3", type: "choix", sujet: "Séquestre", revoir: "particuliers",
      q: "Qu'est-ce que le <b>séquestre</b> ?",
      options: [
        "Une saisie immédiate des biens, quand le débiteur risque de les faire disparaître",
        "Un emprisonnement du débiteur",
        "Une vente aux enchères",
        "L'annulation d'une vente faite par le débiteur",
      ],
      correct: [0],
      explication: "Cas : débiteur sans domicile fixe, qui prépare sa fuite ou cache ses biens, ou domicilié à l'étranger.",
    },
    {
      id: "f5", type: "vf", sujet: "Faillite", revoir: "faillite",
      q: "Vrai ou faux ?",
      items: [
        { t: "Une raison individuelle inscrite au RC est poursuivie par voie de faillite.", v: true },
        { t: "Dans une faillite, seul le créancier qui a poursuivi est payé.", v: false, note: "Tous les créanciers participent à la liquidation." },
        { t: "La faillite peut être suspendue faute d'actifs.", v: true, note: "Quand il n'y a même pas de quoi payer les frais de la procédure." },
      ],
    },
  ],
};
