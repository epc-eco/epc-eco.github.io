/* Banque de questions — Chapitre 28 : Contrats d'exécution d'un service
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-28-contrats-de-service",
  titre: "Chapitre 28 · Contrats d'exécution d'un service",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 18 et 19",
    intro: "Résultat ou moyens ?",
    travail: "Le contrat de travail",
    sortes: "Sortes de contrats de travail",
    employe: "Les obligations de l'employé",
    "heures-sup": "Les heures supplémentaires",
    concurrence: "La prohibition de concurrence",
    employeur: "Les obligations de l'employeur",
    conges: "Congés et vacances",
    salaire: "Le paiement du salaire",
    vacances: "La réduction des vacances",
    certificat: "Le certificat de travail",
    fin: "La fin du contrat",
    "ex-resiliation": "Exemples de résiliation",
    collectif: "Le licenciement collectif",
    abusif: "Le licenciement abusif",
    inopportun: "Le licenciement en temps inopportun",
    "ex-inopportun": "Exemples : maladie et accident",
    "justes-motifs": "Le licenciement pour justes motifs",
    entreprise: "Le contrat d'entreprise",
    mandat: "Le mandat",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 19", revoir: "rappel",
      q: "Un contrat de travail conclu oralement est-il valable ?",
      options: ["Oui : la loi n'exige aucune forme particulière", "Non, il doit toujours être écrit", "Non, il doit être passé devant notaire", "Seulement s'il dure moins d'un mois"],
      correct: [0],
      explication: "Rappel du ch. 19 : la règle est la liberté de la forme. Certaines clauses exigent toutefois l'écrit (prohibition de concurrence, temps d'essai prolongé).",
    },

    /* ============ 1. INTRO ============ */
    {
      id: "i1", type: "tableau", sujet: "Résultat ou moyens ?", revoir: "intro",
      q: "Quel contrat ?",
      colonnes: ["Travail", "Entreprise (résultat)", "Mandat (moyens)"],
      lignes: [
        { t: "Un menuisier fabrique une armoire sur mesure pour un client.", c: [1] },
        { t: "Un avocat défend un client devant le tribunal.", c: [2] },
        { t: "Une vendeuse est engagée à 80 % par un magasin.", c: [0] },
        { t: "Un garage répare la carrosserie d'une voiture.", c: [1] },
        { t: "Un médecin soigne un patient.", c: [2] },
      ],
      explication: "Entreprise : on promet un résultat (l'ouvrage). Mandat : on promet de faire de son mieux, pas un résultat (l'avocat ne peut pas garantir de gagner). Travail : un employé est subordonné à un employeur contre un salaire.",
    },
    {
      id: "i2", type: "choix", sujet: "Résultat ou moyens ?", revoir: "intro",
      q: "Pourquoi le contrat avec un avocat est-il une <b>obligation de moyens</b> ?",
      options: [
        "Il doit tout faire avec soin pour défendre son client, mais ne peut pas garantir de gagner le procès",
        "Il doit forcément gagner le procès",
        "Il est l'employé de son client",
        "Il ne doit rien faire",
      ],
      correct: [0],
      explication: "Même s'il perd, l'avocat a droit à ses honoraires s'il a travaillé avec diligence.",
    },

    /* ============ 2. TRAVAIL ============ */
    {
      id: "t1", type: "tableau", sujet: "Sortes de contrats", revoir: "sortes",
      q: "De quoi s'agit-il ?",
      colonnes: ["Contrat individuel", "Contrat spécial", "CCT", "Contrat-type"],
      lignes: [
        { t: "Un accord entre syndicats et patronat pour toute une branche", c: [2] },
        { t: "Un contrat d'apprentissage", c: [1] },
        { t: "Un contrat fixé par l'État pour certains métiers (p. ex. personnel de maison, agriculture)", c: [3] },
        { t: "Le contrat de durée indéterminée d'un comptable", c: [0] },
      ],
      explication: "CCT = convention collective de travail. Contrats spéciaux : apprentissage, voyageurs de commerce, travail à domicile.",
    },
    {
      id: "t2", type: "choix", sujet: "CDI ou CDD", revoir: "sortes",
      q: "Que signifie <b>CDD</b> ?",
      options: ["Contrat de durée déterminée : il prend fin à une date fixée à l'avance", "Contrat de droit des donations", "Contrat de durée indéterminée", "Convention de départ"],
      correct: [0],
      explication: "Un CDI (durée indéterminée) prend fin par une résiliation.",
    },
    {
      id: "t3", type: "choix", multiple: true, sujet: "Forme", revoir: "travail",
      q: "Quels contrats doivent être conclus par <b>écrit</b> ?",
      options: ["Le contrat d'apprentissage", "La prohibition de concurrence", "La CCT", "Un contrat de travail ordinaire", "Un job d'été de deux semaines"],
      correct: [0, 1, 2],
      explication: "Pour le reste, aucune forme n'est exigée.",
    },

    /* ============ 3. EMPLOYÉ ============ */
    {
      id: "e1", type: "choix", multiple: true, sujet: "Obligations de l'employé", revoir: "employe",
      q: "Quelles sont les obligations de l'employé ? (plusieurs réponses)",
      options: [
        "Effectuer le travail personnellement et avec soin",
        "Suivre les directives et utiliser correctement le matériel",
        "Être fidèle à l'entreprise et ne pas divulguer ses secrets",
        "Effectuer les heures supplémentaires dans la mesure du possible",
        "Payer lui-même ses outils de travail",
      ],
      correct: [0, 1, 2, 3],
      explication: "Ce sont les devoirs de diligence et de fidélité. Les outils sont fournis par l'employeur.",
    },
    {
      id: "e2", type: "vf", sujet: "Obligations de l'employé", revoir: "employe",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un employé peut envoyer un ami faire son travail à sa place.", v: false, note: "Il doit effectuer le travail personnellement." },
        { t: "Un employé qui cause un dommage à l'employeur par négligence peut devoir le réparer.", v: true },
        { t: "Un employé peut raconter à un concurrent les secrets de fabrication de son entreprise.", v: false, note: "Devoir de fidélité : il ne doit pas divulguer les secrets." },
      ],
    },
    {
      id: "h1", type: "choix", multiple: true, sujet: "Heures supplémentaires", revoir: "heures-sup",
      q: "Pour quelles raisons un employé peut-il refuser des heures supplémentaires ? (plusieurs réponses)",
      options: ["Familiales", "Civiques (séance du conseil communal)", "Militaires", "Il préfère regarder un match"],
      correct: [0, 1, 2],
      explication: "Sinon, il doit les effectuer dans la mesure où il peut raisonnablement les accepter.",
    },
    {
      id: "h2", type: "trous", sujet: "Heures supplémentaires", revoir: "heures-sup",
      q: "Complétez.",
      texte: "Les heures supplémentaires sont compensées par un congé de même durée, avec l'accord de l'[[employé|*employeur|office du travail]], ou payées avec un supplément de [[*25 %|10 %|50 %]], sauf accord écrit contraire.",
    },
    {
      id: "h3", type: "choix", sujet: "Heures supplémentaires", revoir: "heures-sup",
      q: "Lina a fait 10 heures supplémentaires. Son salaire horaire est de 30 francs. Elles ne sont pas compensées par un congé. Combien doit-on lui payer ?",
      options: ["375 francs", "300 francs", "330 francs", "450 francs"],
      correct: [0],
      explication: "10 h × 30 francs = 300 francs, + 25 % (75 francs) = 375 francs.",
    },
    {
      id: "c1", type: "choix", multiple: true, sujet: "Prohibition de concurrence", revoir: "concurrence",
      q: "Une clause de prohibition de concurrence doit être limitée… (plusieurs réponses)",
      options: ["dans le temps (3 ans au maximum)", "dans l'espace (une région)", "au genre d'activités", "au montant du dernier salaire"],
      correct: [0, 1, 2],
      explication: "Et elle doit être conclue par écrit. Elle ne doit pas empêcher l'employé de gagner sa vie.",
    },

    /* ============ 4. EMPLOYEUR ============ */
    {
      id: "r1", type: "trous", sujet: "Vacances", revoir: "conges",
      q: "Complétez.",
      texte: "Un employé a droit à au moins [[*4|3|6]] semaines de vacances par an, et [[*5|4|7]] semaines jusqu'à l'âge de 20 ans. Au moins [[*2|1|4]] semaines doivent être prises d'affilée.",
    },
    {
      id: "r3", type: "choix", multiple: true, sujet: "Protection de l'employé", revoir: "employeur",
      q: "Contre quoi l'employeur doit-il protéger l'employé ? (plusieurs réponses)",
      options: ["Le mobbing", "La discrimination", "Le harcèlement sexuel", "Les accidents", "Les mauvaises notes de ses enfants"],
      correct: [0, 1, 2, 3],
      explication: "L'employeur doit protéger la personnalité et la santé de l'employé.",
    },
    {
      id: "r4", type: "vf", sujet: "Obligations de l'employeur", revoir: "employeur",
      q: "Vrai ou faux ?",
      items: [
        { t: "L'employeur doit accorder au moins un jour de congé par semaine, si possible le dimanche.", v: true },
        { t: "L'employeur fixe la date des vacances, mais doit tenir compte des désirs de l'employé.", v: true },
        { t: "L'employé doit acheter lui-même ses outils de travail.", v: false, note: "L'employeur fournit les outils et le matériel." },
        { t: "L'employé peut prendre du temps sur son travail pour chercher un nouvel emploi après une résiliation.", v: true },
      ],
    },
    {
      id: "a1", type: "tableau", sujet: "Paiement du salaire", revoir: "salaire",
      q: "Est-ce dû ?",
      colonnes: ["Dû", "Pas dû (ou à bien plaire)"],
      lignes: [
        { t: "Le 13e salaire prévu dans le contrat", c: [0] },
        { t: "Le salaire pour une absence injustifiée", c: [1] },
        { t: "Une gratification versée une seule fois, par geste", c: [1] },
        { t: "Le salaire pendant une maladie (pour un temps limité)", c: [0] },
      ],
      explication: "Le 13e fait partie du contrat (pro rata en cas de départ). La gratification est à bien plaire, mais elle devient due si elle est versée régulièrement.",
    },
    {
      id: "a2", type: "choix", sujet: "13e salaire", revoir: "salaire",
      q: "Paul quitte son emploi fin juin. Son contrat prévoit un 13e salaire de 6000 francs. Combien reçoit-il ?",
      options: ["3000 francs (pro rata temporis : 6 mois sur 12)", "6000 francs", "Rien, car il part avant décembre", "500 francs"],
      correct: [0],
      explication: "6000 × 6/12 = 3000 francs.",
    },
    {
      id: "v1", type: "choix", sujet: "Réduction des vacances", revoir: "vacances",
      q: "Une personne fait l'école de recrues pendant 4 mois (absence justifiée). Elle a droit à 4 semaines (20 jours) par an. Combien de jours de vacances lui reste-t-il ?",
      options: ["15 jours", "20 jours", "10 jours", "13 jours"],
      correct: [0],
      explication: "Absence justifiée : pas de réduction le 1<sup>er</sup> mois, puis 1/12 par mois entier. 4 mois → 3/12. 20 × 9/12 = 15 jours.",
    },
    {
      id: "v2", type: "choix", sujet: "Réduction des vacances", revoir: "vacances",
      q: "Un employé est absent <b>sans justification</b> pendant 2 mois entiers. Il a droit à 20 jours. Combien lui en reste-t-il ?",
      options: ["Environ 16,7 jours (réduction de 2/12)", "20 jours", "15 jours", "10 jours"],
      correct: [0],
      explication: "Absence injustifiée : réduction dès le 1er mois. 20 × 10/12 ≈ 16,7 jours.",
    },
    {
      id: "k1", type: "vf", sujet: "Certificat de travail", revoir: "certificat",
      q: "Vrai ou faux ?",
      items: [
        { t: "L'employé peut demander un certificat de travail en tout temps, pas seulement à son départ.", v: true },
        { t: "Le certificat contient la durée du travail, les tâches effectuées et les qualifications.", v: true },
        { t: "L'employé peut exiger un document sans ses qualifications : c'est une attestation de travail.", v: true },
        { t: "L'employeur peut refuser de délivrer un certificat.", v: false },
      ],
    },

    /* ============ 5. FIN ============ */
    {
      id: "f1", type: "tableau", sujet: "Délais de congé", revoir: "fin",
      q: "Quel est le délai de congé légal (CDI) ?",
      colonnes: ["7 jours", "1 mois", "2 mois", "3 mois"],
      lignes: [
        { t: "Pendant le temps d'essai", c: [0] },
        { t: "Pendant la 1re année de service", c: [1] },
        { t: "De la 2e à la 9e année de service", c: [2] },
        { t: "Dès la 10e année de service", c: [3] },
      ],
      explication: "Après le temps d'essai, le contrat prend toujours fin à la fin d'un mois.",
    },
    {
      id: "f2", type: "vf", sujet: "Résiliation", revoir: "fin",
      q: "Vrai ou faux ?",
      items: [
        { t: "Une résiliation orale est valable.", v: true, note: "Mais l'écrit (recommandé) permet de prouver la date." },
        { t: "C'est la date d'envoi de la lettre qui compte.", v: false, note: "C'est la date de réception." },
        { t: "Le temps d'essai est d'un mois, prolongeable par écrit jusqu'à 3 mois.", v: true },
        { t: "On peut demander que l'autre partie motive la résiliation par écrit.", v: true },
      ],
    },
    {
      id: "f3", type: "choix", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Alice travaille depuis 3 ans. Son patron reçoit sa résiliation le 15 août. Quand le contrat prend-il fin ?",
      options: ["Le 31 octobre", "Le 15 octobre", "Le 30 septembre", "Le 30 novembre"],
      correct: [0],
      explication: "3 ans de service → 2 mois. 15 août + 2 mois = 15 octobre → fin du mois : 31 octobre.",
    },
    {
      id: "f4", type: "choix", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Bertine travaille depuis 12 ans. Elle veut être libre le 1er mai. Quand sa résiliation doit-elle parvenir au patron, au plus tard ?",
      options: ["Le 31 janvier", "Le 28 février", "Le 1er février", "Le 31 décembre"],
      correct: [0],
      explication: "12 ans → 3 mois. Fin du contrat : 30 avril. 30 avril − 3 mois = 31 janvier.",
    },
    {
      id: "f5", type: "choix", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Un employé dans sa 5e année de service reçoit son congé le 3 mars. Quand le contrat prend-il fin ?",
      options: ["Le 31 mai", "Le 30 avril", "Le 3 mai", "Le 30 juin"],
      correct: [0],
      explication: "2e à 9e année → 2 mois. 3 mars + 2 mois = 3 mai → fin du mois : 31 mai.",
    },
    {
      id: "f6", type: "ouverte", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Marc-Alain a un CDD de 15 ans. Après 11 ans, il veut le résilier. Sa lettre arrive chez l'employeur le 10 janvier. Quand le contrat prend-il fin ? Résolvez pas à pas.",
      modele: "① Un CDD de plus de 10 ans peut être résilié après 10 ans, avec un délai de <b>6 mois</b> pour la fin d'un mois. ② Réception : <b>10 janvier</b>. ③ 10 janvier + 6 mois = 10 juillet. ④ Fin du mois : <b>31 juillet</b>.",
    },
    {
      id: "l1", type: "choix", sujet: "Licenciement collectif", revoir: "collectif",
      q: "Une entreprise de 250 employés licencie 30 personnes en 30 jours. Est-ce un licenciement collectif ?",
      options: ["Oui : au moins 10 % des emplois dans une entreprise de 100 à 300 employés", "Non, il en faudrait 100", "Non, seules les entreprises de plus de 1000 employés sont concernées", "Oui, dès 2 licenciements"],
      correct: [0],
      explication: "Seuils : 10 dans les entreprises de 20 à 100 emplois, 10 % de 100 à 300, 30 au-delà de 300. L'employeur doit informer et consulter les travailleurs et aviser l'office cantonal du travail.",
    },
    {
      id: "l2", type: "tableau", sujet: "Abusif, inopportun ou justes motifs ?", revoir: "abusif",
      q: "Quel type de licenciement ?",
      colonnes: ["Abusif", "En temps inopportun", "Pour justes motifs"],
      lignes: [
        { t: "Licencié parce qu'il est membre d'un syndicat", c: [0] },
        { t: "Licenciée pendant sa grossesse", c: [1] },
        { t: "Licencié immédiatement après un vol dans la caisse", c: [2] },
        { t: "Licencié parce qu'il doit faire son service militaire", c: [0] },
        { t: "Licencié pendant un arrêt maladie de deux semaines", c: [1] },
      ],
      explication: "Abusif : le motif est interdit, le congé reste valable mais donne droit à une indemnité (6 mois de salaire au plus). Temps inopportun : le congé donné pendant la période de protection est nul. Justes motifs : faute grave, licenciement immédiat.",
    },
    {
      id: "l3", type: "vf", sujet: "Licenciement abusif", revoir: "abusif",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un licenciement abusif est nul : l'employé retrouve son poste.", v: false, note: "Le licenciement reste valable ; l'employé a droit à une indemnité." },
        { t: "L'indemnité peut aller jusqu'à 6 mois de salaire.", v: true },
      ],
    },
    {
      id: "l4", type: "tableau", sujet: "Période de protection", revoir: "inopportun",
      q: "Combien de jours de protection en cas de maladie ou d'accident ?",
      colonnes: ["30 jours", "90 jours", "180 jours"],
      lignes: [
        { t: "1re année de service", c: [0] },
        { t: "De la 2e à la 5e année", c: [1] },
        { t: "Dès la 6e année", c: [2] },
      ],
      explication: "Pendant ce temps, l'employeur ne peut pas licencier ; un délai de congé déjà en cours est suspendu.",
    },
    {
      id: "l5", type: "choix", sujet: "Temps inopportun", revoir: "inopportun",
      q: "Le congé est donné <b>pendant</b> une période de protection. Que se passe-t-il ?",
      options: ["Le congé est nul : l'employeur devra le redonner plus tard", "Le congé est valable immédiatement", "L'employé reçoit 6 mois de salaire", "Le contrat est prolongé de 10 ans"],
      correct: [0],
      explication: "S'il est donné avant la période de protection, le délai de congé est suspendu pendant celle-ci, puis reprend.",
    },
    {
      id: "l6", type: "choix", sujet: "Exemple : maladie", revoir: "ex-inopportun",
      q: "Marc-Alain (3 ans de service) est licencié le 27 février (délai : 2 mois). Il est malade du 5 au 12 mars. Quand le contrat prend-il fin ?",
      options: ["Le 31 mai", "Le 30 avril", "Le 5 mai", "Le 30 juin"],
      correct: [0],
      explication: "Fin normale : 27 avril → 30 avril. Maladie : 8 jours de suspension → le délai se termine le 5 mai → fin du mois : 31 mai.",
    },
    {
      id: "l7", type: "choix", sujet: "Exemple : accident", revoir: "ex-inopportun",
      q: "Solange (18 ans de service) est licenciée le 30 avril (délai : 3 mois). Elle est en arrêt du 15 juillet au 10 août. Quand le contrat prend-il fin ?",
      options: ["Le 31 août", "Le 31 juillet", "Le 10 août", "Le 30 septembre"],
      correct: [0],
      explication: "Il restait 17 jours de délai (15 au 31 juillet). Ils reprennent le 11 août → 27 août → fin du mois : 31 août.",
    },
    {
      id: "l8", type: "ouverte", sujet: "Exemple : maladie", revoir: "ex-inopportun",
      q: "Marcel (8 mois de service) est licencié le 30 mars (délai : 1 mois). Il est malade du 10 avril au 15 juin. Quand le contrat prend-il fin ? Résolvez pas à pas.",
      modele: "① 1re année : délai <b>1 mois</b> ; protection <b>30 jours</b> au maximum. ② Fin normale : <b>30 avril</b>. ③ Maladie le 10 avril : il reste <b>21 jours</b> de délai (10 au 30 avril). ④ Suspension de 30 jours seulement : du 10 avril au <b>9 mai</b>. ⑤ Les 21 jours reprennent le 10 mai → <b>30 mai</b>. ⑥ Fin du mois : <b>31 mai</b>.",
    },
    {
      id: "j1", type: "choix", multiple: true, sujet: "Justes motifs", revoir: "justes-motifs",
      q: "Lesquels peuvent être des <b>justes motifs</b> de résiliation immédiate ? (plusieurs réponses)",
      options: ["Un vol commis par l'employé", "Des retards fréquents malgré des avertissements", "L'employeur ne paie pas le salaire", "Des locaux malsains, de mauvais traitements", "Une seule petite erreur de calcul"],
      correct: [0, 1, 2, 3],
      explication: "Il faut une faute grave, qui rend la suite du contrat impossible. L'employé aussi peut partir immédiatement si l'employeur commet une faute grave.",
    },

    /* ============ 6. ENTREPRISE ============ */
    {
      id: "n1", type: "trous", sujet: "Contrat d'entreprise", revoir: "entreprise",
      q: "Complétez.",
      texte: "Dans le contrat d'entreprise, l'[[*entrepreneur|avocat|employé]] réalise un ouvrage pour le [[*maître de l'ouvrage|mandant|bailleur]], qui le paie. C'est une obligation de [[*résultat|moyens|surveillance]].",
    },
    {
      id: "n2", type: "tableau", sujet: "Défauts de l'ouvrage", revoir: "entreprise",
      q: "Que peut demander le maître de l'ouvrage ?",
      colonnes: ["Refuser l'ouvrage + indemnités", "Réduction de prix ou réparation"],
      lignes: [
        { t: "Le toit refait laisse passer la pluie dans toute la maison : l'ouvrage est inutilisable.", c: [0] },
        { t: "Une porte de l'armoire sur mesure ferme mal.", c: [1] },
      ],
      explication: "Défaut important : refus et indemnités. Défauts mineurs : réduction de prix et réparation. Garantie pour les défauts cachés : 2 ans (5 ans pour un ouvrage immobilier).",
    },
    {
      id: "n3", type: "vf", sujet: "Contrat d'entreprise", revoir: "entreprise",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le maître doit vérifier l'ouvrage à la livraison et signaler immédiatement les défauts visibles.", v: true, note: "Pour une construction, depuis 2026 : dans les 60 jours." },
        { t: "Le maître peut résilier si le prix estimé est dépassé de plus de 10 % environ.", v: true },
        { t: "L'entrepreneur peut confier tout le travail à un autre sans rien dire.", v: false, note: "Il doit réaliser l'ouvrage en personne (ou sous sa direction)." },
      ],
    },

    /* ============ 7. MANDAT ============ */
    {
      id: "d1", type: "choix", multiple: true, sujet: "Mandat", revoir: "mandat",
      q: "Quelles sont les obligations du <b>mandataire</b> ? (plusieurs réponses)",
      options: ["Travailler personnellement et avec diligence", "Respecter les instructions du mandant", "Rendre des comptes", "Garantir le résultat"],
      correct: [0, 1, 2],
      explication: "C'est une obligation de moyens : pas de garantie de résultat.",
    },
    {
      id: "d2", type: "choix", sujet: "Mandat", revoir: "mandat",
      q: "Quand peut-on résilier un mandat ?",
      options: ["En tout temps", "Seulement à la fin d'un mois", "Avec un délai de 3 mois", "Jamais"],
      correct: [0],
      explication: "Le mandat repose sur la confiance : chaque partie peut y mettre fin en tout temps (en réparant le dommage si elle le fait à un moment inopportun).",
    },
  ],
};
