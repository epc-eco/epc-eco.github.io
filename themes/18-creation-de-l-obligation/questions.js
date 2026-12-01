/* Banque de questions — Chapitre 18 : Création de l'obligation
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-18-creation-de-l-obligation",
  titre: "Chapitre 18 · Création de l'obligation",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 15 et 16",
    obligation: "Qu'est-ce qu'une obligation ?",
    naissance: "Les quatre sources d'obligations",
    contrats: "Contrat bilatéral ou unilatéral",
    rc: "La responsabilité civile",
    faute: "La responsabilité pour faute",
    "faute-types": "Intention, négligence, imprudence",
    causale: "La responsabilité causale",
    enrichissement: "L'enrichissement illégitime",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 15", revoir: "rappel",
      q: "Dans quel code se trouvent les règles sur les obligations ?",
      options: ["Le Code des obligations (CO)", "Le Code pénal (CP)", "La Constitution fédérale", "La loi sur la circulation routière"],
      correct: [0],
      explication: "Le CO est le 5e livre du Code civil. Il règle les obligations : d'où elles naissent, comment elles s'exécutent et s'éteignent.",
    },
    {
      id: "z2", type: "choix", sujet: "Rappel du ch. 16", revoir: "rappel",
      q: "Votre voisin refuse de payer le dommage qu'il vous a causé. Quelle procédure suivez-vous pour obtenir réparation ?",
      options: ["Une procédure civile, qui commence par la conciliation", "Une procédure administrative", "Une initiative populaire", "Une procédure pénale uniquement"],
      correct: [0],
      explication: "La réparation d'un dommage est un conflit entre particuliers : procédure civile. Si le voisin a aussi commis une infraction, une procédure pénale peut s'y ajouter.",
    },

    /* ============ 1. OBLIGATION ============ */
    {
      id: "o1", type: "choix", sujet: "Définition", revoir: "obligation",
      q: "Qu'est-ce qu'une <b>obligation</b> au sens du CO ?",
      options: [
        "Un lien entre deux personnes qui oblige l'une à une prestation envers l'autre",
        "Un titre de dette émis par une entreprise en bourse",
        "Une règle de politesse",
        "Une décision d'un tribunal pénal",
      ],
      correct: [0],
      explication: "À ne pas confondre avec l'obligation financière (titre d'emprunt, ch. 38). En droit, c'est le lien entre un débiteur et un créancier.",
    },
    {
      id: "o2", type: "trous", sujet: "Débiteur et créancier", revoir: "obligation",
      q: "Complétez.",
      texte: "Celui qui doit la prestation est le [[*débiteur|créancier|juge]]. Celui qui peut l'exiger est le [[*créancier|débiteur|notaire]]. Lucas doit 50 francs à Emma : Emma est la [[*créancière|débitrice|garante]].",
    },
    {
      id: "o3", type: "tableau", sujet: "Donner, faire, ne pas faire", revoir: "obligation",
      q: "Quelle est la prestation ?",
      colonnes: ["Donner", "Faire", "Ne pas faire"],
      lignes: [
        { t: "Payer le prix d'un vélo", c: [0] },
        { t: "Réparer une chaudière", c: [1] },
        { t: "Ne pas faire concurrence à son ancien employeur pendant 2 ans", c: [2] },
        { t: "Livrer un canapé", c: [0] },
        { t: "Donner un cours de piano", c: [1] },
      ],
      explication: "Donner = transférer une chose ou de l'argent. Faire = accomplir un travail ou un service. Ne pas faire = s'abstenir.",
    },

    /* ============ 2. SOURCES ============ */
    {
      id: "n1", type: "choix", multiple: true, sujet: "Sources d'obligations", revoir: "naissance",
      q: "D'où peut naître une obligation ? (plusieurs réponses)",
      options: ["D'un contrat", "D'un acte illicite", "D'un enrichissement illégitime", "De la loi", "D'une simple promesse de politesse"],
      correct: [0, 1, 2, 3],
      explication: "Les quatre sources : contrat, acte illicite (responsabilité civile), enrichissement illégitime, loi.",
    },
    {
      id: "n2", type: "tableau", sujet: "Quelle source ?", revoir: "naissance",
      q: "D'où naît l'obligation ?",
      colonnes: ["Contrat", "Acte illicite", "Enrichissement illégitime", "Loi"],
      lignes: [
        { t: "Vous devez payer le loyer de votre appartement.", c: [0] },
        { t: "Vous cassez la vitre du voisin avec votre ballon.", c: [1] },
        { t: "Votre banque vous crédite 1000 francs par erreur.", c: [2] },
        { t: "Vous devez payer vos impôts.", c: [3] },
        { t: "Les parents doivent entretenir leurs enfants.", c: [3] },
      ],
      explication: "Le loyer vient du contrat de bail ; la vitre, d'un acte illicite ; l'erreur de la banque, d'un enrichissement illégitime ; impôts et entretien des enfants, directement de la loi.",
    },
    {
      id: "n3", type: "choix", sujet: "La loi", revoir: "naissance",
      q: "Lequel de ces exemples est une obligation qui naît directement de la <b>loi</b> ?",
      options: ["Faire son service militaire", "Payer un abonnement de fitness", "Rembourser un prêt d'un ami", "Rembourser un dommage causé par imprudence"],
      correct: [0],
      explication: "Personne n'a signé de contrat pour faire son service militaire : l'obligation vient de la loi.",
    },
    {
      id: "n4", type: "choix", sujet: "Bilatéral ou unilatéral", revoir: "contrats",
      q: "Dans un contrat <b>bilatéral</b>…",
      options: [
        "les deux parties ont des obligations l'une envers l'autre",
        "une seule partie a une obligation",
        "il n'y a aucune obligation",
        "seul l'État a des obligations",
      ],
      correct: [0],
      explication: "Exemple : la vente (le vendeur livre, l'acheteur paie). Dans un contrat unilatéral, comme la donation, une seule partie s'engage.",
    },
    {
      id: "n5", type: "tableau", sujet: "Bilatéral ou unilatéral", revoir: "contrats",
      q: "Contrat bilatéral ou unilatéral ?",
      colonnes: ["Bilatéral", "Unilatéral"],
      lignes: [
        { t: "Contrat de vente", c: [0] },
        { t: "Donation d'une montre à votre neveu", c: [1] },
        { t: "Contrat de travail", c: [0] },
        { t: "Contrat de bail", c: [0] },
        { t: "Cautionnement : vous garantissez la dette d'un ami", c: [1] },
      ],
      explication: "Seule la caution s'engage envers la banque ; seul le donateur s'engage dans une donation.",
    },

    /* ============ 3. RC ============ */
    {
      id: "r1", type: "choix", sujet: "Responsabilité civile", revoir: "rc",
      q: "Que signifie être <b>civilement responsable</b> ?",
      options: [
        "Devoir réparer le dommage causé à quelqu'un, en général en le dédommageant",
        "Devoir aller en prison",
        "Avoir le droit de vote",
        "Être membre d'un conseil communal",
      ],
      correct: [0],
      explication: "La responsabilité civile est l'obligation de dédommager. Elle est différente de la responsabilité pénale (être puni).",
    },
    {
      id: "r2", type: "tableau", sujet: "Contractuelle ou extracontractuelle ?", revoir: "rc",
      q: "Responsabilité contractuelle ou extracontractuelle ?",
      colonnes: ["Contractuelle", "Extracontractuelle"],
      lignes: [
        { t: "Le peintre que vous avez engagé abîme votre parquet.", c: [0] },
        { t: "Un cycliste inconnu renverse un piéton.", c: [1] },
        { t: "Le transporteur livre votre frigo en retard et cassé.", c: [0] },
        { t: "Le chien du voisin mord votre enfant.", c: [1] },
      ],
      explication: "Contractuelle : le dommage vient de la mauvaise exécution d'un contrat. Extracontractuelle : il n'y avait aucun contrat entre les personnes.",
    },
    {
      id: "r3", type: "vf", sujet: "Responsabilité civile", revoir: "rc",
      q: "Vrai ou faux ?",
      items: [
        { t: "La responsabilité civile peut exister sans contrat.", v: true, note: "C'est la responsabilité extracontractuelle." },
        { t: "La responsabilité causale suppose toujours une faute.", v: false, note: "Au contraire : on est responsable même sans faute." },
        { t: "La responsabilité civile et la responsabilité pénale sont la même chose.", v: false, note: "Civile = réparer le dommage ; pénale = être puni par l'État." },
      ],
    },

    /* ============ 4. FAUTE ============ */
    {
      id: "f1", type: "choix", multiple: true, sujet: "Conditions de la RC pour faute", revoir: "faute",
      q: "Quelles conditions doivent être réunies pour la responsabilité pour faute ? (plusieurs réponses)",
      options: ["Un acte illicite", "Une faute", "Un dommage", "Un lien de causalité entre l'acte et le dommage", "Un contrat écrit", "Une plainte pénale"],
      correct: [0, 1, 2, 3],
      explication: "Il faut les quatre conditions (art. 41 CO). S'il en manque une, il n'y a pas d'obligation de réparer.",
    },
    {
      id: "f2", type: "tableau", sujet: "Types de faute", revoir: "faute-types",
      q: "Quel type de faute ?",
      colonnes: ["Intention", "Négligence", "Imprudence"],
      lignes: [
        { t: "Léo raye volontairement la voiture de son ex.", c: [0] },
        { t: "Une propriétaire oublie de saler le trottoir verglacé devant sa maison.", c: [1] },
        { t: "Max fait du skate à toute vitesse dans une rue piétonne bondée.", c: [2] },
        { t: "Un élève jette volontairement le téléphone d'un camarade par terre.", c: [0] },
      ],
      explication: "Intention : on veut le dommage. Négligence : on oublie une précaution qu'on devait prendre. Imprudence : on prend un risque qu'on aurait dû éviter.",
    },
    {
      id: "f3", type: "tableau", sujet: "Types de dommage", revoir: "faute",
      q: "Quel type de dommage ?",
      colonnes: ["Patrimonial", "Physique", "Personnel (tort moral)"],
      lignes: [
        { t: "Votre vélo est détruit.", c: [0] },
        { t: "Vous avez une jambe cassée.", c: [1] },
        { t: "Vous souffrez psychologiquement après l'accident.", c: [2] },
        { t: "Vous perdez un mois de salaire pendant votre convalescence.", c: [0] },
      ],
      explication: "Le dommage patrimonial touche vos biens ou votre argent ; le dommage physique, votre corps ; le dommage personnel, votre personnalité (souffrance morale).",
    },
    {
      id: "f4", type: "choix", sujet: "Acte illicite", revoir: "faute",
      q: "Qu'est-ce qu'un <b>acte illicite</b> ?",
      options: [
        "Une atteinte contraire au droit à la propriété ou à la personnalité d'autrui",
        "Un acte conclu chez le notaire",
        "Un contrat de travail",
        "Un acte toujours puni de prison",
      ],
      correct: [0],
      explication: "Exemples : abîmer le bien d'autrui (propriété), blesser quelqu'un ou porter atteinte à son honneur (personnalité).",
    },
    {
      id: "f5", type: "ouverte", sujet: "Lien de causalité", revoir: "faute",
      q: "Paul fait tomber le smartphone de Lina par imprudence ; l'écran se brise. Vérifiez les quatre conditions de la responsabilité pour faute.",
      modele: "<b>Acte illicite</b> : atteinte à la propriété de Lina. <b>Faute</b> : imprudence. <b>Dommage</b> : patrimonial (l'écran brisé). <b>Lien de causalité</b> : c'est la chute provoquée par Paul qui a brisé l'écran. Les quatre conditions sont remplies : Paul doit <b>réparer le dommage</b> (payer la réparation).",
    },
    {
      id: "f6", type: "trous", sujet: "RC pour faute", revoir: "faute",
      q: "Complétez.",
      texte: "Celui qui cause un dommage par sa faute doit le [[*réparer|ignorer|déclarer à la commune]]. La victime doit prouver le dommage, la faute et le [[*lien de causalité|contrat|domicile]] (fardeau de la preuve, ch. 15).",
    },
    {
      id: "f7", type: "vf", sujet: "RC pour faute", revoir: "faute",
      q: "Vrai ou faux ?",
      items: [
        { t: "Sans dommage, il n'y a rien à réparer, même s'il y a eu une faute.", v: true },
        { t: "On n'est responsable que si on a voulu causer le dommage.", v: false, note: "La négligence et l'imprudence suffisent." },
        { t: "La souffrance morale peut aussi être réparée par une somme d'argent.", v: true, note: "C'est la réparation du tort moral." },
      ],
    },

    /* ============ 5. CAUSALE ============ */
    {
      id: "c1", type: "choix", sujet: "Responsabilité causale", revoir: "causale",
      q: "Qu'est-ce qui caractérise la <b>responsabilité causale</b> ?",
      options: [
        "On est responsable même sans avoir commis de faute",
        "Il faut avoir agi intentionnellement",
        "Elle ne concerne que les contrats",
        "Elle n'oblige jamais à payer",
      ],
      correct: [0],
      explication: "On répond du dommage à cause de sa position (parent, employeur, détenteur) ou du danger de son activité.",
    },
    {
      id: "c2", type: "tableau", sujet: "Simple ou aggravée ?", revoir: "causale",
      q: "Responsabilité causale simple ou aggravée ?",
      colonnes: ["Simple", "Aggravée"],
      lignes: [
        { t: "Des parents, pour le dommage causé par leur enfant", c: [0] },
        { t: "Le détenteur d'une voiture", c: [1] },
        { t: "Un employeur, pour le dommage causé par son employé", c: [0] },
        { t: "L'exploitant d'une installation nucléaire", c: [1] },
        { t: "Le propriétaire d'un bâtiment dont une tuile tombe", c: [0] },
        { t: "Un chasseur", c: [1] },
      ],
      explication: "Simple : manquement à un devoir de surveillance ou de diligence. Aggravée : utilisation d'une chose ou activité dangereuse.",
    },
    {
      id: "c3", type: "choix", sujet: "Causale simple", revoir: "causale",
      q: "Le chien de Mme Roth mord un passant. Sur quoi repose sa responsabilité ?",
      options: [
        "Responsabilité causale simple du détenteur d'animal",
        "Responsabilité causale aggravée, comme pour une centrale nucléaire",
        "Enrichissement illégitime",
        "Il n'y a aucune responsabilité, car le chien a agi seul",
      ],
      correct: [0],
      explication: "Le détenteur d'un animal répond du dommage, sauf s'il prouve avoir pris toutes les précautions nécessaires.",
    },
    {
      id: "c4", type: "vf", sujet: "Responsabilité causale", revoir: "causale",
      q: "Vrai ou faux ?",
      items: [
        { t: "Dans la responsabilité causale simple, la personne peut se libérer en prouvant qu'elle a pris toutes les précautions nécessaires.", v: true },
        { t: "La responsabilité aggravée concerne des activités considérées comme dangereuses.", v: true },
        { t: "L'assurance responsabilité civile est obligatoire pour les détenteurs de véhicules à moteur.", v: true, note: "Justement parce que leur responsabilité est aggravée." },
      ],
    },
    {
      id: "c5", type: "ouverte", sujet: "Responsabilité causale", revoir: "causale",
      q: "Pourquoi la loi rend-elle certaines personnes responsables même sans faute ? Donnez un exemple.",
      modele: "Parce qu'elles ont un <b>devoir de surveillance</b> (parents, employeur, détenteur d'animal) ou parce qu'elles profitent d'une <b>activité dangereuse</b> (voiture, installation nucléaire, chasse). Il est juste qu'elles en supportent le risque plutôt que la victime. Exemple : le détenteur d'une voiture répond de l'accident même sans faute.",
    },

    /* ============ 6. ENRICHISSEMENT ============ */
    {
      id: "e1", type: "choix", sujet: "Enrichissement illégitime", revoir: "enrichissement",
      q: "Votre employeur vous verse par erreur deux fois votre salaire de mars. Que devez-vous faire ?",
      options: ["Restituer le montant versé en trop", "Le garder, puisqu'il est sur votre compte", "Le partager avec l'employeur", "Le donner à l'État"],
      correct: [0],
      explication: "C'est un enrichissement illégitime : vous avez reçu de l'argent sans cause valable, au détriment d'un autre.",
    },
    {
      id: "e2", type: "tableau", sujet: "Les trois cas", revoir: "enrichissement",
      q: "Quel cas d'enrichissement illégitime ?",
      colonnes: ["Sans cause valable", "Cause qui ne s'est pas réalisée", "Cause qui cesse d'exister"],
      lignes: [
        { t: "Vous payez une facture déjà payée.", c: [0] },
        { t: "Vous versez un acompte pour une fête de mariage qui n'aura jamais lieu.", c: [1] },
        { t: "Vous avez payé un vélo, mais le contrat est ensuite annulé pour dol.", c: [2] },
      ],
      explication: "Dans les trois cas, celui qui a reçu l'argent doit le restituer.",
    },
    {
      id: "e3", type: "trous", sujet: "Enrichissement illégitime", revoir: "enrichissement",
      q: "Complétez.",
      texte: "Celui qui reçoit de l'argent indûment, au détriment d'un autre, a l'obligation de le [[*restituer|garder|investir]].",
    },
    {
      id: "e4", type: "vf", sujet: "Enrichissement illégitime", revoir: "enrichissement",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un virement fait par erreur sur votre compte vous appartient.", v: false, note: "Il doit être restitué : c'est un enrichissement sans cause valable." },
        { t: "L'enrichissement illégitime est une source d'obligation au même titre que le contrat.", v: true },
      ],
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "s1", type: "ouverte", sujet: "Synthèse", revoir: "naissance",
      q: "Un livreur de pizzas renverse un piéton en scooter. Quelles obligations peuvent naître ? De quelle source ?",
      modele: "Le détenteur du scooter doit réparer le dommage du piéton : <b>acte illicite</b>, responsabilité causale <b>aggravée</b> (véhicule à moteur), couverte par l'assurance RC obligatoire. L'<b>employeur</b> peut aussi répondre de son employé (responsabilité causale <b>simple</b>). Le piéton peut aussi obtenir une réparation du tort moral s'il souffre moralement.",
    },
    /* ============ COMPLÉMENTS ============ */
    {
      id: "o4", type: "vf", sujet: "Obligation", revoir: "obligation",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le créancier peut exiger la prestation du débiteur.", v: true },
        { t: "Une obligation lie toujours au moins deux personnes.", v: true },
        { t: "S'abstenir de faire quelque chose ne peut jamais être une obligation.", v: false, note: "« Ne pas faire » est une des trois sortes de prestations." },
      ],
    },
    {
      id: "n6", type: "trous", sujet: "Sources d'obligations", revoir: "naissance",
      q: "Complétez les quatre sources d'obligations.",
      texte: "Une obligation naît d'un [[*contrat|jugement|vote]], d'un acte [[*illicite|notarié|politique]], d'un enrichissement [[*illégitime|fiscal|économique]] ou directement de la [[*loi|coutume|mode]].",
    },
    {
      id: "r4", type: "choix", sujet: "Responsabilité contractuelle", revoir: "rc",
      q: "Le déménageur que vous avez engagé laisse tomber votre piano. Quel type de responsabilité ?",
      options: ["Contractuelle", "Extracontractuelle pour faute", "Causale aggravée", "Aucune"],
      correct: [0],
      explication: "Le dommage résulte de la mauvaise exécution du contrat de déménagement.",
    },
    {
      id: "f8", type: "choix", sujet: "Conditions de la RC pour faute", revoir: "faute",
      q: "Nina bouscule par imprudence un passant, qui tombe mais ne se fait aucun mal et n'a rien d'abîmé. Quelle condition manque pour une réparation ?",
      options: ["Le dommage", "La faute", "L'acte illicite", "Rien ne manque"],
      correct: [0],
      explication: "Sans dommage, il n'y a rien à réparer.",
    },
    {
      id: "f9", type: "choix", sujet: "Types de faute", revoir: "faute-types",
      q: "Un automobiliste regarde son téléphone en roulant et percute une clôture. Quelle forme de faute ?",
      options: ["Imprudence ou négligence : il n'a pas voulu le dommage", "Intention", "Aucune faute", "Enrichissement illégitime"],
      correct: [0],
      explication: "Il n'a pas voulu le dommage, mais il a pris un risque qu'il aurait dû éviter. En plus, comme détenteur d'un véhicule, il répond de manière aggravée.",
    },
    {
      id: "c6", type: "choix", sujet: "Causale simple", revoir: "causale",
      q: "Un enfant de 8 ans casse la vitrine d'un magasin en jouant au ballon. Qui peut devoir réparer ?",
      options: ["Ses parents, qui ont un devoir de surveillance", "Le magasin lui-même", "L'école, dans tous les cas", "Personne, car l'enfant est mineur"],
      correct: [0],
      explication: "Responsabilité causale simple du chef de famille : les parents se libèrent seulement s'ils prouvent avoir surveillé l'enfant comme il le fallait.",
    },
    {
      id: "c7", type: "choix", sujet: "Causale simple", revoir: "causale",
      q: "Comment un employeur peut-il se libérer de sa responsabilité pour le dommage causé par un employé ?",
      options: [
        "En prouvant qu'il a choisi, instruit et surveillé l'employé avec tout le soin nécessaire",
        "En licenciant l'employé après l'accident",
        "En disant qu'il n'était pas présent",
        "Il ne peut jamais se libérer",
      ],
      correct: [0],
      explication: "C'est la preuve libératoire propre à la responsabilité causale simple.",
    },
    {
      id: "e5", type: "choix", sujet: "Enrichissement illégitime", revoir: "enrichissement",
      q: "Vous avez payé un acompte pour un camp de ski qui est annulé faute de neige. De quel cas s'agit-il ?",
      options: ["Une cause qui ne s'est pas réalisée", "Une cause qui cesse d'exister", "Sans cause valable", "Ce n'est pas un enrichissement illégitime"],
      correct: [0],
      explication: "Le camp n'a jamais eu lieu : l'organisateur doit restituer l'acompte.",
    },
    {
      id: "e6", type: "ouverte", sujet: "Enrichissement illégitime", revoir: "enrichissement",
      q: "Définissez l'enrichissement illégitime et citez ses trois cas.",
      modele: "Quelqu'un reçoit de l'argent <b>indûment</b>, au détriment d'un autre ; il doit le <b>restituer</b>. Trois cas : <b>sans cause valable</b>, une cause <b>qui ne s'est pas réalisée</b>, une cause <b>qui cesse d'exister</b>.",
    },
    {
      id: "r5", type: "ouverte", sujet: "Responsabilité civile", revoir: "rc",
      q: "Quelle est la différence entre la responsabilité pour faute et la responsabilité causale ?",
      modele: "Pour faute : il faut <b>prouver une faute</b> (intention, négligence, imprudence). Causale : on est responsable <b>même sans faute</b>, à cause d'un devoir de surveillance (simple) ou d'une activité dangereuse (aggravée).",
    },
  ],
};
