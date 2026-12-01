/* Banque de questions — Chapitre 31 : Droit de la famille
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-31-droit-de-la-famille",
  titre: "Chapitre 31 · Droit de la famille",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 15, 19 et 39",
    definition: "Le droit de la famille",
    fiancailles: "Les fiançailles",
    conditions: "Les conditions du mariage",
    procedure: "La procédure de mariage",
    annulation: "L'annulation du mariage",
    effets: "Les effets du mariage",
    dettes: "Les dettes du couple",
    regimes: "Les régimes matrimoniaux",
    acquets: "La participation aux acquêts",
    communaute: "La communauté de biens",
    separation: "La séparation de biens",
    concubinage: "Le concubinage",
  },

  questions: [
    /* ============ RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 19", revoir: "rappel",
      q: "Des époux veulent choisir la séparation de biens. Quelle forme leur contrat doit-il avoir ?",
      options: ["La forme authentique (chez le notaire)", "Aucune forme", "La forme écrite simple", "Un accord oral devant deux témoins"],
      correct: [0],
      explication: "Le contrat de mariage exige la forme authentique (ch. 19) : les deux régimes conventionnels ne s'obtiennent que chez le notaire.",
    },
    {
      id: "z2", type: "choix", sujet: "Rappel du ch. 39", revoir: "concubinage",
      q: "En droit, à quoi est assimilé un couple de concubins ?",
      options: ["À une société simple", "À une société anonyme", "À un couple marié", "À une association"],
      correct: [0],
      explication: "Faute de règles propres, on applique au besoin les règles de la société simple (ch. 39).",
    },

    /* ============ DÉFINITION, FIANÇAILLES ============ */
    {
      id: "d1", type: "vf", sujet: "Définition", revoir: "definition",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le droit de la famille règle les rapports entre époux et entre parents et enfants.", v: true },
        { t: "Il se trouve dans le Code des obligations.", v: false, note: "Il forme le livre 2 du Code civil (CC)." },
        { t: "Depuis le 1er juillet 2022, deux personnes de même sexe peuvent se marier.", v: true, note: "« Mariage pour tous » : depuis cette date, on ne peut plus conclure de nouveau partenariat enregistré." },
        { t: "On peut encore conclure un nouveau partenariat enregistré aujourd'hui.", v: false, note: "Les partenariats existants continuent ou peuvent être convertis en mariage." },
      ],
    },
    {
      id: "f1", type: "vf", sujet: "Fiançailles", revoir: "fiancailles",
      q: "Vrai ou faux ? Les fiançailles…",
      items: [
        { t: "obligent les fiancés à se marier.", v: false, note: "Elles ne lient pas : on peut les rompre sans motif." },
        { t: "exigent la capacité de discernement.", v: true },
        { t: "permettent, en cas de rupture, de réclamer les cadeaux de fiançailles.", v: true },
        { t: "permettent de réclamer une partie des frais engagés pour le mariage.", v: true },
      ],
    },
    {
      id: "f2", type: "choix", sujet: "Fiançailles", revoir: "fiancailles",
      q: "Léa rompt ses fiançailles avec Marc deux mois avant la noce. Marc a déjà payé 3000 francs d'acompte pour la salle. Que peut-il faire ?",
      options: [
        "Demander une participation équitable aux frais engagés de bonne foi pour le mariage",
        "Obliger Léa à se marier",
        "Rien du tout",
        "Porter plainte pénale contre Léa",
      ],
      correct: [0],
      explication: "On ne peut pas forcer quelqu'un à se marier, mais les frais engagés et les cadeaux peuvent être réclamés.",
    },

    /* ============ CONDITIONS, PROCÉDURE ============ */
    {
      id: "c1", type: "tableau", sujet: "Conditions", revoir: "conditions",
      q: "Ces personnes peuvent-elles se marier ?",
      colonnes: ["Oui", "Non"],
      lignes: [
        { t: "Noah, 17 ans, et Sara, 19 ans", c: [1] },
        { t: "Paul, veuf, et Anne, divorcée", c: [0] },
        { t: "Deux frères et sœurs adoptifs", c: [1] },
        { t: "Deux femmes de 25 ans", c: [0] },
        { t: "Luc, encore marié, et Eva", c: [1] },
        { t: "Un cousin et une cousine", c: [0] },
      ],
      explication: "Conditions : être majeur, capable de discernement, civilement libre (célibataire, veuf, divorcé) et sans lien de parenté en ligne directe ou entre frères et sœurs (même par adoption). Les cousins peuvent se marier.",
    },
    {
      id: "c2", type: "choix", multiple: true, sujet: "Procédure", revoir: "procedure",
      q: "Que faut-il apporter à l'office de l'état civil pour la procédure préparatoire ? (plusieurs réponses)",
      options: ["Une attestation de domicile", "Un certificat individuel d'état civil", "Une pièce d'identité", "Un contrat de mariage", "Une attestation de salaire"],
      correct: [0, 1, 2],
      explication: "Il faut se rendre personnellement à l'office de l'état civil. Le contrat de mariage n'est pas obligatoire.",
    },
    {
      id: "c3", type: "trous", sujet: "Procédure", revoir: "procedure",
      q: "Complétez.",
      texte: "Après le contrôle, l'officier d'état civil délivre l'autorisation. Le mariage doit être célébré dans les [[*3 mois|30 jours|5 ans]], en présence de [[*deux témoins|un notaire|dix invités]] majeurs et capables de discernement.",
    },

    /* ============ ANNULATION ============ */
    {
      id: "a1", type: "tableau", sujet: "Annulation", revoir: "annulation",
      q: "Cause absolue ou relative d'annulation ?",
      colonnes: ["Absolue", "Relative"],
      lignes: [
        { t: "Un époux était déjà marié (bigamie)", c: [0] },
        { t: "Un mariage blanc, pour obtenir un permis de séjour", c: [0] },
        { t: "Un mariage forcé", c: [0] },
        { t: "Une erreur sur une qualité essentielle du conjoint", c: [1] },
        { t: "Un époux était momentanément incapable de discernement (ivre)", c: [1] },
        { t: "Un lien de parenté trop proche", c: [0] },
      ],
      explication: "Cause absolue : l'intérêt public est touché, l'autorité agit d'office. Cause relative : seul l'époux concerné peut agir.",
    },
    {
      id: "a2", type: "choix", sujet: "Annulation", revoir: "annulation",
      q: "Pour une cause relative, dans quel délai faut-il agir ?",
      options: [
        "Dans les 6 mois dès la découverte de la cause, mais au plus tard 5 ans après le mariage",
        "Dans les 30 jours après le mariage",
        "À tout moment",
        "Dans les 10 ans",
      ],
      correct: [0],
      explication: "Passé ce délai, il ne reste que le divorce.",
    },
    {
      id: "a3", type: "vf", sujet: "Annulation", revoir: "annulation",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un mariage conclu avec une personne mineure peut être annulé jusqu'à ce qu'elle ait 25 ans.", v: true, note: "Règle renforcée au 1er janvier 2025." },
        { t: "Un mariage annulé et un divorce, c'est exactement la même chose.", v: false, note: "L'annulation sanctionne un vice au moment du mariage ; le divorce met fin à un mariage valable." },
      ],
    },

    /* ============ EFFETS ============ */
    {
      id: "e1", type: "vf", sujet: "Effets du mariage", revoir: "effets",
      q: "Vrai ou faux ?",
      items: [
        { t: "Les époux choisissent ensemble le logement de la famille.", v: true },
        { t: "L'époux qui reste au foyer peut demander un montant pour ses besoins personnels.", v: true },
        { t: "Chaque époux choisit sa profession sans tenir compte de l'union.", v: false, note: "Il doit tenir compte de l'intérêt de l'union." },
        { t: "Un époux peut demander à l'autre des renseignements sur ses revenus et son patrimoine.", v: true },
      ],
    },
    {
      id: "e2", type: "tableau", sujet: "Le nom", revoir: "effets",
      q: "Selon le droit en vigueur à partir du 1er janvier 2027, est-ce possible ?",
      colonnes: ["Possible", "Impossible"],
      lignes: [
        { t: "Chaque époux garde son nom", c: [0] },
        { t: "Les époux prennent un nom commun (le nom de célibataire de l'un d'eux)", c: [0] },
        { t: "Les époux portent un double nom « Rossier Mauron »", c: [0] },
        { t: "L'enfant porte le double nom « Rossier Mauron »", c: [1] },
      ],
      explication: "Le double nom des époux est de nouveau possible dès le 1er janvier 2027 (avec ou sans trait d'union). Il reste exclu pour les enfants.",
    },
    {
      id: "e3", type: "choix", sujet: "Le nom", revoir: "effets",
      q: "Lina Rossier et Tom Mauron gardent chacun leur nom. Quel nom porteront leurs enfants ?",
      options: [
        "Le nom de célibataire de l'un d'eux, choisi par les parents ; tous leurs enfants communs porteront le même",
        "Obligatoirement celui du père",
        "Un double nom",
        "Chaque enfant choisit à sa naissance",
      ],
      correct: [0],
      explication: "C'est la seule limite : les enfants communs portent tous le même nom.",
    },

    /* ============ DETTES ============ */
    {
      id: "t1", type: "tableau", sujet: "Dettes", revoir: "dettes",
      q: "Qui répond de la dette ?",
      colonnes: ["Les deux époux (solidarité)", "Seulement l'époux qui l'a contractée"],
      lignes: [
        { t: "Les courses de la semaine au supermarché", c: [0] },
        { t: "Une moto de collection achetée seul par Tom", c: [1] },
        { t: "La facture d'électricité du logement familial", c: [0] },
        { t: "Un crédit conclu par Lina avec l'accord de Tom", c: [0] },
      ],
      explication: "Solidarité pour les besoins courants de la famille ou avec l'accord de l'autre ; sinon, la dette est personnelle.",
    },

    /* ============ RÉGIMES ============ */
    {
      id: "r1", type: "choix", sujet: "Régimes", revoir: "regimes",
      q: "Des époux ne concluent aucun contrat de mariage. Quel est leur régime ?",
      options: ["La participation aux acquêts (régime légal)", "La séparation de biens", "La communauté de biens", "Aucun régime"],
      correct: [0],
      explication: "C'est le régime « par défaut ». Les deux autres exigent un contrat de mariage en la forme authentique.",
    },
    {
      id: "r2", type: "tableau", sujet: "Biens propres ou acquêts ?", revoir: "acquets",
      q: "Participation aux acquêts : bien propre ou acquêt ?",
      colonnes: ["Bien propre", "Acquêt"],
      lignes: [
        { t: "La voiture que Tom possédait avant le mariage", c: [0] },
        { t: "L'épargne faite sur le salaire pendant le mariage", c: [1] },
        { t: "Les bijoux et vêtements de Lina (usage personnel)", c: [0] },
        { t: "L'héritage reçu de la grand-mère de Lina", c: [0] },
        { t: "Le lit acheté avec les salaires pendant le mariage", c: [1] },
        { t: "La rente AVS touchée pendant le mariage", c: [1] },
        { t: "Un tableau acheté avec l'argent de l'héritage", c: [0] },
      ],
      explication: "Biens propres : usage personnel, biens d'avant le mariage, héritages et donations, biens acquis en remploi d'un bien propre. Acquêts : ce qui est acquis pendant le mariage avec le salaire, les revenus, les rentes.",
    },
    {
      id: "r3", type: "choix", sujet: "Partage", revoir: "acquets",
      q: "Participation aux acquêts. Au divorce, les acquêts de Tom valent 80 000 francs et ceux de Lina 20 000 francs. Combien Lina reçoit-elle de Tom ?",
      options: ["30 000 francs", "40 000 francs", "50 000 francs", "Rien"],
      correct: [0],
      explication: "Chacun a droit à la moitié des acquêts de l'autre : Lina reçoit 40 000 de Tom, Tom reçoit 10 000 de Lina. On compense : Tom verse 30 000. Chacun termine avec 50 000.",
    },
    {
      id: "r4", type: "ouverte", sujet: "Partage", revoir: "acquets",
      q: "Expliquez, pas à pas, le partage au divorce dans le régime de la participation aux acquêts.",
      modele: "① Chaque époux <b>reprend ses biens propres</b> (biens d'avant le mariage, usage personnel, héritages). ② On calcule les <b>acquêts</b> de chacun (ce qui a été acquis pendant le mariage). ③ Chacun a droit à la <b>moitié des acquêts de l'autre</b> ; on compense les deux montants.",
    },
    {
      id: "r5", type: "tableau", sujet: "Communauté de biens", revoir: "communaute",
      q: "Communauté de biens : bien propre ou biens communs ?",
      colonnes: ["Bien propre", "Biens communs"],
      lignes: [
        { t: "Les vêtements et la guitare de Tom (usage personnel)", c: [0] },
        { t: "La voiture que Tom possédait avant le mariage", c: [1] },
        { t: "L'épargne faite pendant le mariage", c: [1] },
        { t: "La bague de Lina", c: [0] },
      ],
      explication: "Dans la communauté, presque tout devient commun, même ce qu'on possédait avant le mariage. Restent propres les biens à usage personnel (et ce que le contrat désigne).",
    },
    {
      id: "r6", type: "choix", sujet: "Communauté de biens", revoir: "communaute",
      q: "Communauté de biens : Tom décède. Que devient la moitié des biens communs qui lui revient ?",
      options: [
        "Avec ses biens propres, elle forme la masse successorale, partagée entre ses héritiers (ch. 32)",
        "Elle revient entièrement à Lina, sans succession",
        "Elle revient à l'État",
        "Elle est partagée entre les voisins",
      ],
      correct: [0],
      explication: "Lina reçoit d'abord sa moitié des biens communs (et ses biens propres). Le reste est la succession de Tom.",
    },
    {
      id: "r7", type: "choix", sujet: "Séparation de biens", revoir: "separation",
      q: "Séparation de biens. Au divorce, que se passe-t-il ?",
      options: [
        "Chacun garde ce qui lui appartient : il n'y a pas de partage",
        "Tout est partagé par moitié",
        "Seules les dettes sont partagées",
        "Le juge attribue tout à l'époux qui gagnait le plus",
      ],
      correct: [0],
      explication: "Chaque époux reste propriétaire de ses biens, avant, pendant et après le mariage.",
    },
    {
      id: "r8", type: "tableau", sujet: "Comparer", revoir: "regimes",
      q: "De quel régime s'agit-il ?",
      colonnes: ["Participation aux acquêts", "Communauté de biens", "Séparation de biens"],
      lignes: [
        { t: "Le régime légal, sans contrat de mariage", c: [0] },
        { t: "Chacun garde tout, rien n'est partagé", c: [2] },
        { t: "Presque tous les biens appartiennent ensemble aux deux époux", c: [1] },
        { t: "On partage par moitié ce qui a été acquis pendant le mariage", c: [0] },
        { t: "Souvent choisi quand un époux est indépendant et veut protéger l'autre de ses dettes", c: [2] },
      ],
      explication: "Communauté et séparation de biens exigent un contrat de mariage en la forme authentique.",
    },
    {
      id: "r9", type: "choix", sujet: "Partage", revoir: "acquets",
      q: "Participation aux acquêts. Au divorce : Tom a 30 000 francs d'acquêts, Lina 30 000. Que se passe-t-il ?",
      options: ["Rien à verser : les moitiés se compensent", "Tom verse 30 000 à Lina", "Lina verse 15 000 à Tom", "Tout va à l'État"],
      correct: [0],
      explication: "Chacun doit 15 000 à l'autre : les deux créances s'annulent.",
    },
    {
      id: "r10", type: "vf", sujet: "Biens propres", revoir: "acquets",
      q: "Participation aux acquêts. Vrai ou faux ?",
      items: [
        { t: "Un héritage reçu pendant le mariage est un acquêt.", v: false, note: "Les héritages et donations sont des biens propres." },
        { t: "Les intérêts de l'épargne sont des acquêts.", v: true },
        { t: "Au divorce, chaque époux reprend ses biens propres.", v: true },
      ],
    },

    /* ============ CONCUBINAGE ============ */
    {
      id: "k1", type: "vf", sujet: "Concubinage", revoir: "concubinage",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le concubinage s'appelle juridiquement l'union libre.", v: true },
        { t: "Les concubins héritent automatiquement l'un de l'autre.", v: false, note: "Ils ne sont pas héritiers légaux : il faut un testament (ch. 32)." },
        { t: "Il est judicieux de conclure une convention de concubinage.", v: true, note: "Elle règle par exemple qui possède quoi et le partage en cas de séparation." },
        { t: "Il faut passer devant l'officier d'état civil.", v: false },
      ],
    },
    {
      id: "k2", type: "ouverte", sujet: "Concubinage", revoir: "concubinage",
      q: "Emma et Hugo vivent ensemble sans être mariés. Ils achètent ensemble un canapé à 2400 francs. Pourquoi une convention de concubinage serait-elle utile ?",
      modele: "Le concubinage n'a pas de régime matrimonial : en cas de séparation, on applique les règles de la <b>société simple</b>, souvent mal adaptées. Une <b>convention</b> écrite peut prévoir <b>qui possède quoi</b> (le canapé à moitié chacun), comment on partage les frais et ce qui se passe en cas de séparation ou de décès.",
    },
    {
      id: "s1", type: "ouverte", sujet: "Synthèse", revoir: "communaute",
      q: "Communauté de biens, décès de Tom. Décrivez pas à pas comment on obtient la masse successorale.",
      modele: "① Lina reprend ses <b>biens propres</b>. ② Les <b>biens communs</b> sont partagés : la <b>moitié</b> revient à Lina. ③ L'autre moitié + les biens propres de Tom = la <b>masse successorale</b>, partagée entre les héritiers de Tom (Lina comprise, ch. 32).",
    },
    {
      id: "s2", type: "choix", sujet: "Synthèse", revoir: "regimes",
      q: "Pourquoi faut-il d'abord liquider le régime matrimonial quand une personne mariée décède ?",
      options: [
        "Pour savoir ce qui appartenait vraiment au défunt : seule sa part forme la succession",
        "Pour payer la TVA",
        "Parce que le mariage continue après le décès",
        "Ce n'est pas nécessaire",
      ],
      correct: [0],
      explication: "Une partie des biens revient au conjoint survivant au titre du régime matrimonial ; il hérite ensuite, en plus, d'une part de la succession.",
    },
    {
      id: "s3", type: "choix", sujet: "Partage", revoir: "acquets",
      q: "Participation aux acquêts, décès de Tom. Ses acquêts valent 100 000 francs, ceux de Lina 0. Combien Lina reçoit-elle au titre du régime, avant même la succession ?",
      options: ["50 000 francs", "100 000 francs", "25 000 francs", "Rien"],
      correct: [0],
      explication: "La moitié des acquêts de Tom revient à Lina. L'autre moitié (et les biens propres de Tom) forme la succession.",
    },
    {
      id: "c4", type: "choix", sujet: "Conditions", revoir: "conditions",
      q: "Que signifie « civilement libre » ?",
      options: ["Ne pas être déjà marié ni lié par un partenariat enregistré", "Avoir un emploi", "Avoir payé ses impôts", "Ne pas avoir d'enfant"],
      correct: [0],
      explication: "Il faut être célibataire, veuf (veuve) ou divorcé(e).",
    },
    {
      id: "e4", type: "trous", sujet: "Effets du mariage", revoir: "effets",
      q: "Complétez.",
      texte: "Les époux s'obligent mutuellement à assurer la [[*prospérité de l'union|fortune de l'État|réussite professionnelle]] et à pourvoir ensemble à l'[[*entretien et l'éducation|imposition|logement uniquement]] des enfants.",
    },
    {
      id: "t2", type: "choix", sujet: "Dettes", revoir: "dettes",
      q: "Tom achète seul, sans en parler à Lina, une console de jeux à crédit. Il ne paie plus. Le vendeur peut-il réclamer à Lina ?",
      options: ["Non : c'est une dette personnelle de Tom, qui ne couvre pas les besoins courants de la famille", "Oui, toujours", "Oui, la moitié", "Seulement s'ils ont des enfants"],
      correct: [0],
      explication: "Sans accord de Lina et hors des besoins courants, Tom répond seul.",
    },
    {
      id: "a4", type: "choix", sujet: "Annulation", revoir: "annulation",
      q: "Qu'est-ce qu'un « mariage blanc » ?",
      options: [
        "Un mariage conclu uniquement pour obtenir un permis de séjour ou la nationalité, sans vouloir vivre en couple",
        "Un mariage célébré en hiver",
        "Un mariage sans invités",
        "Un mariage sans contrat de mariage",
      ],
      correct: [0],
      explication: "C'est une cause absolue d'annulation.",
    },
    {
      id: "r11", type: "trous", sujet: "Régimes", revoir: "regimes",
      q: "Complétez.",
      texte: "Le régime matrimonial règle la [[*gestion et le partage|taxation|location]] des biens des époux. Sans contrat, c'est la [[*participation aux acquêts|séparation de biens|communauté de biens]].",
    },
    {
      id: "r12", type: "choix", sujet: "Communauté de biens", revoir: "communaute",
      q: "Communauté de biens, divorce. Comment partage-t-on ?",
      options: [
        "Chacun reprend ses biens propres et ce qu'il a apporté ; le reste des biens communs est partagé par moitié",
        "Tout va à celui qui demande le divorce",
        "Rien n'est partagé",
        "On partage aussi les biens à usage personnel",
      ],
      correct: [0],
      explication: "Au divorce, chacun reprend ce qui aurait été son bien propre (par exemple la voiture d'avant le mariage) ; le reste est partagé par moitié.",
    },
    {
      id: "c5", type: "vf", sujet: "Procédure", revoir: "procedure",
      q: "Vrai ou faux ?",
      items: [
        { t: "Les fiancés peuvent envoyer un ami faire la procédure préparatoire à leur place.", v: false, note: "Ils doivent se rendre personnellement à l'office de l'état civil." },
        { t: "L'officier d'état civil contrôle que les conditions du mariage sont remplies.", v: true },
        { t: "Le mariage civil est célébré à l'office de l'état civil.", v: true },
      ],
    },
    {
      id: "e5", type: "choix", sujet: "Le nom", revoir: "effets",
      q: "Lina Rossier et Tom Mauron se marient en mars 2027. Ils veulent montrer leur lien sans abandonner leur nom. Que peuvent-ils faire ?",
      options: [
        "Porter le double nom « Rossier Mauron » ou « Mauron Rossier », avec ou sans trait d'union",
        "Rien : chacun doit prendre le nom de l'autre",
        "Donner le double nom à leurs enfants",
        "Choisir un nom totalement nouveau",
      ],
      correct: [0],
      explication: "Le double nom des époux est possible dès le 1er janvier 2027. Les enfants, eux, porteront le nom de l'un des parents.",
    },
    {
      id: "r13", type: "tableau", sujet: "Quel régime ?", revoir: "regimes",
      q: "Quel régime ces couples ont-ils ?",
      colonnes: ["Participation aux acquêts", "Communauté de biens", "Séparation de biens"],
      lignes: [
        { t: "Emma et Noé se sont mariés sans passer chez le notaire", c: [0] },
        { t: "Au divorce, ni Ana ni Marc ne doit rien à l'autre : chacun garde tout", c: [2] },
        { t: "Au décès de Jean, la moitié de presque tous leurs biens revient d'abord à Rosa", c: [1] },
      ],
      explication: "Sans contrat : participation aux acquêts. Les deux autres régimes exigent un contrat de mariage.",
    },
    {
      id: "k3", type: "choix", sujet: "Concubinage", revoir: "concubinage",
      q: "Hugo décède sans testament. Emma, sa concubine depuis 12 ans, hérite-t-elle de lui ?",
      options: ["Non : les concubins ne sont pas héritiers légaux", "Oui, comme une épouse", "Oui, après 10 ans de vie commune", "Oui, la moitié"],
      correct: [0],
      explication: "Seul un testament ou un pacte successoral peut l'avantager, dans les limites des réserves (ch. 32).",
    },
  ],
};
