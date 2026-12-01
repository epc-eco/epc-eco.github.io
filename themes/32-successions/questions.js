/* Banque de questions — Chapitre 32 : Successions
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-32-successions",
  titre: "Chapitre 32 · Successions",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 15, 21 et 31",
    generalites: "Les généralités",
    famille: "La famille du défunt",
    parenteles: "Les parentèles",
    principes: "Les trois principes",
    "cas-sans-conjoint": "Cas 1 à 5 : sans conjoint",
    conjoint: "La part du conjoint",
    "cas-conjoint": "Cas 6 à 8 : avec conjoint",
    testament: "Le testament",
    reserve: "Réserve et quotité disponible",
    "cas-quotite": "Cas 9 à 11 : la quotité disponible",
    avantager: "Avantager le conjoint",
    exheredation: "L'exhérédation",
    devolution: "La dévolution",
    particuliers: "Pacte successoral et donation",
  },

  questions: [
    /* ============ RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 31", revoir: "rappel",
      q: "Une personne mariée décède. Que faut-il faire avant de partager la succession ?",
      options: ["Liquider le régime matrimonial", "Payer la TVA", "Vendre tous les biens", "Rien de particulier"],
      correct: [0],
      explication: "On détermine d'abord ce qui revient au conjoint au titre du régime matrimonial (ch. 31) ; seul le reste forme la succession.",
    },
    {
      id: "z2", type: "choix", sujet: "Rappel du ch. 15", revoir: "avantager",
      q: "Le conjoint reçoit l'usufruit de la maison. Que peut-il faire ?",
      options: ["L'utiliser et en percevoir les fruits (loyers), sans pouvoir la vendre", "La vendre librement", "Rien du tout", "La donner à un ami"],
      correct: [0],
      explication: "Usufruit : usus (utiliser) + fructus (les fruits). Les descendants sont nus-propriétaires (ch. 15).",
    },

    /* ============ GÉNÉRALITÉS ============ */
    {
      id: "g1", type: "tableau", sujet: "Légale ou testamentaire ?", revoir: "generalites",
      q: "Quelle succession s'applique ?",
      colonnes: ["Succession légale", "Succession testamentaire"],
      lignes: [
        { t: "Le défunt n'a laissé aucun testament", c: [0] },
        { t: "Le défunt a écrit à la main qui reçoit quoi", c: [1] },
        { t: "Les règles fixées par la loi (CC)", c: [0] },
      ],
      explication: "Sans testament, la loi décide qui hérite ; avec un testament, le défunt décide, dans les limites des réserves.",
    },
    {
      id: "g2", type: "vf", sujet: "La famille", revoir: "famille",
      q: "Vrai ou faux ? Peuvent être héritiers légaux…",
      items: [
        { t: "les enfants du défunt", v: true },
        { t: "le beau-frère (le mari de la sœur)", v: false, note: "C'est un allié : les alliés ne sont pas héritiers." },
        { t: "le gendre", v: false, note: "Allié, pas parent par le sang." },
        { t: "le conjoint", v: true, note: "Le conjoint est un héritier légal à part." },
        { t: "la concubine", v: false, note: "Seul un testament peut l'avantager." },
      ],
    },

    /* ============ PARENTÈLES ============ */
    {
      id: "p1", type: "tableau", sujet: "Les parentèles", revoir: "parenteles",
      q: "Dans quelle parentèle se trouve…",
      colonnes: ["1re", "2e", "3e"],
      lignes: [
        { t: "le fils du défunt", c: [0] },
        { t: "la mère du défunt", c: [1] },
        { t: "le neveu du défunt", c: [1] },
        { t: "la grand-mère du défunt", c: [2] },
        { t: "la petite-fille du défunt", c: [0] },
        { t: "le cousin du défunt", c: [2] },
      ],
      explication: "1re : les descendants. 2e : les parents et leurs descendants (frères, sœurs, neveux). 3e : les grands-parents et leurs descendants (oncles, cousins).",
    },
    {
      id: "p2", type: "trous", sujet: "Les principes", revoir: "principes",
      q: "Complétez les trois principes.",
      texte: "1. Les héritiers d'une parentèle [[*éliminent|partagent avec|attendent]] les parentèles suivantes. 2. Les héritiers héritent par [[*souche|tête|ordre alphabétique]]. 3. Si un héritier est prédécédé, [[*ses descendants|son conjoint|l'État]] héritent à sa place.",
    },
    {
      id: "p3", type: "choix", sujet: "Les principes", revoir: "principes",
      q: "Le défunt laisse une fille et ses deux parents. Qui hérite ?",
      options: ["Seulement la fille", "La fille et les parents", "Seulement les parents", "Les parents, puis la fille"],
      correct: [0],
      explication: "La 1re parentèle (descendants) élimine la 2e (parents).",
    },

    /* ============ CAS SANS CONJOINT ============ */
    {
      id: "s1", type: "choix", sujet: "Cas 1", revoir: "cas-sans-conjoint",
      q: "Célibataire, sans enfant. Ses deux parents vivent. Succession : 120 000 francs. Combien reçoit chaque parent ?",
      options: ["60 000 francs", "120 000 francs", "40 000 francs", "30 000 francs"],
      correct: [0],
      explication: "2e parentèle : la moitié pour le côté du père, la moitié pour le côté de la mère.",
    },
    {
      id: "s2", type: "tableau", sujet: "Cas 2", revoir: "cas-sans-conjoint",
      q: "Célibataire, sans enfant. Son père est prédécédé ; sa mère et sa sœur vivent. Succession : 120 000 francs. Combien reçoit…",
      colonnes: ["0", "30 000", "60 000", "120 000"],
      lignes: [
        { t: "la mère", c: [2] },
        { t: "la sœur", c: [2] },
      ],
      explication: "La part du père (1/2) passe à ses descendants : la sœur. La mère garde sa moitié.",
    },
    {
      id: "s3", type: "choix", sujet: "Cas 3", revoir: "cas-sans-conjoint",
      q: "Célibataire, sans enfant, sans frère ni sœur. Son père est prédécédé, sa mère vit. Succession : 120 000 francs. Combien reçoit la mère ?",
      options: ["120 000 francs", "60 000 francs", "Rien", "90 000 francs"],
      correct: [0],
      explication: "Le père n'a pas d'autre descendant : sa moitié passe à l'autre côté, la mère, qui reçoit tout.",
    },
    {
      id: "s4", type: "tableau", sujet: "Cas 5", revoir: "cas-sans-conjoint",
      q: "Célibataire, un fils et une fille. La fille est prédécédée et laisse deux enfants. Succession : 120 000 francs. Combien reçoit…",
      colonnes: ["0", "30 000", "40 000", "60 000"],
      lignes: [
        { t: "le fils", c: [3] },
        { t: "chaque petit-enfant", c: [1] },
        { t: "les parents du défunt", c: [0] },
      ],
      explication: "Par souche : la part de la fille (60 000) est partagée entre ses deux enfants. Les parents sont éliminés par la 1re parentèle.",
    },
    {
      id: "s5", type: "choix", sujet: "Par souche", revoir: "principes",
      q: "Que signifie hériter « par souche » ?",
      options: [
        "Chaque branche de la famille reçoit la même part, qui se partage ensuite entre ses membres",
        "Chaque personne reçoit la même part, quelle que soit sa branche",
        "Le plus âgé reçoit tout",
        "Seul l'aîné hérite",
      ],
      correct: [0],
      explication: "Exemple : deux petits-enfants se partagent la part de leur mère prédécédée.",
    },

    /* ============ CONJOINT ============ */
    {
      id: "c1", type: "tableau", sujet: "Part du conjoint", revoir: "conjoint",
      q: "Quelle est la part légale du conjoint survivant ?",
      colonnes: ["1/2", "3/4", "Tout"],
      lignes: [
        { t: "Avec des descendants", c: [0] },
        { t: "Avec les parents du défunt (ou leurs descendants)", c: [1] },
        { t: "Sans descendant ni parents, ni frère, ni sœur", c: [2] },
      ],
      explication: "Le conjoint hérite toujours, à côté de la 1re ou de la 2e parentèle. Il exclut la 3e parentèle.",
    },
    {
      id: "c2", type: "tableau", sujet: "Cas 6", revoir: "cas-conjoint",
      q: "Marié, sans enfant. Ses deux parents vivent. Succession : 120 000 francs. Combien reçoit…",
      colonnes: ["15 000", "30 000", "60 000", "90 000"],
      lignes: [
        { t: "l'épouse", c: [3] },
        { t: "le père", c: [0] },
        { t: "la mère", c: [0] },
      ],
      explication: "Épouse 3/4 = 90 000. Parents 1/4 = 30 000, soit 15 000 chacun.",
    },
    {
      id: "c3", type: "choix", sujet: "Cas 7", revoir: "cas-conjoint",
      q: "Marié, sans enfant. Son père est prédécédé ; sa mère et sa sœur vivent. Succession : 120 000 francs. Combien reçoit la sœur ?",
      options: ["15 000 francs", "30 000 francs", "0", "60 000 francs"],
      correct: [0],
      explication: "Épouse 90 000 (3/4). Le quart restant (30 000) : moitié pour la mère, moitié (la part du père) pour la sœur.",
    },
    {
      id: "c4", type: "tableau", sujet: "Cas 8", revoir: "cas-conjoint",
      q: "Marié, un fils et une fille. Succession : 120 000 francs. Combien reçoit…",
      colonnes: ["0", "30 000", "60 000", "90 000"],
      lignes: [
        { t: "l'épouse", c: [2] },
        { t: "le fils", c: [1] },
        { t: "la fille", c: [1] },
        { t: "les parents du défunt", c: [0] },
      ],
      explication: "Épouse 1/2 = 60 000 ; enfants 1/2 = 60 000, soit 30 000 chacun. Les parents sont éliminés.",
    },
    {
      id: "c5", type: "ouverte", sujet: "Pas à pas", revoir: "cas-conjoint",
      q: "Marié, une fille. Les parents du défunt vivent. Succession : 200 000 francs. Calculez pas à pas.",
      modele: "① Il y a une descendante : la <b>1re parentèle</b> élimine les parents. ② Le conjoint en présence de descendants : <b>1/2</b> = <b>100 000</b>. ③ La fille reçoit l'autre moitié : <b>100 000</b>. Les parents : 0.",
    },

    /* ============ TESTAMENT ============ */
    {
      id: "t1", type: "tableau", sujet: "Les testaments", revoir: "testament",
      q: "De quel testament s'agit-il ?",
      colonnes: ["Olographe", "Public", "Oral"],
      lignes: [
        { t: "Écrit, daté et signé entièrement à la main par le testateur", c: [0] },
        { t: "Établi par un notaire, devant deux témoins", c: [1] },
        { t: "En cas de mort imminente, dicté à deux témoins", c: [2] },
      ],
      explication: "Un testament olographe tapé à l'ordinateur n'est pas valable : il doit être entièrement manuscrit.",
    },
    {
      id: "t2", type: "vf", sujet: "Les testaments", revoir: "testament",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un testament tapé à l'ordinateur et signé à la main est un testament olographe valable.", v: false, note: "Tout doit être écrit à la main, daté et signé." },
        { t: "Le testament public se fait chez le notaire.", v: true },
        { t: "Le testament oral n'est possible qu'en situation exceptionnelle (mort imminente).", v: true },
      ],
    },

    /* ============ RÉSERVE ============ */
    {
      id: "r1", type: "tableau", sujet: "La réserve", revoir: "reserve",
      q: "Quelle est la réserve de chaque héritier (nouveau droit, depuis 2023) ?",
      colonnes: ["Rien", "1/2 de sa part légale"],
      lignes: [
        { t: "Les descendants", c: [1] },
        { t: "Le conjoint", c: [1] },
        { t: "Les parents", c: [0] },
        { t: "Les frères et sœurs", c: [0] },
      ],
      explication: "Depuis le 1er janvier 2023, les parents n'ont plus de réserve et celle des descendants est passée de 3/4 à 1/2.",
    },
    {
      id: "r2", type: "trous", sujet: "Réserve et quotité", revoir: "reserve",
      q: "Complétez.",
      texte: "Masse successorale − [[*réserves|dettes de l'État|TVA]] = quotité disponible. La quotité disponible est la part dont le testateur peut disposer [[*librement|seulement pour ses enfants|jamais]].",
    },
    {
      id: "r3", type: "choix", sujet: "Cas 9", revoir: "cas-quotite",
      q: "Marié, sans enfant, parents vivants. Succession : 120 000 francs. Quelle est la quotité disponible ?",
      options: ["75 000 francs", "45 000 francs", "60 000 francs", "120 000 francs"],
      correct: [0],
      explication: "Part légale de l'épouse : 3/4 = 90 000 ; sa réserve : 1/2 → 45 000. Parents : réserve 0. QD = 120 000 − 45 000 = 75 000.",
    },
    {
      id: "r4", type: "choix", sujet: "Cas 11", revoir: "cas-quotite",
      q: "Marié, un fils et une fille. Succession : 120 000 francs. Quelle est la quotité disponible ?",
      options: ["60 000 francs", "30 000 francs", "90 000 francs", "0"],
      correct: [0],
      explication: "Réserve de l'épouse : 1/2 de 60 000 = 30 000. Réserve des enfants : 1/2 de 60 000 = 30 000. QD = 120 000 − 30 000 − 30 000 = 60 000.",
    },
    {
      id: "r5", type: "ouverte", sujet: "Pas à pas", revoir: "cas-quotite",
      q: "Célibataire, deux enfants. Succession : 120 000 francs. Calculez pas à pas la quotité disponible.",
      modele: "① <b>Sans testament</b> : les enfants reçoivent tout, 60 000 chacun. ② <b>Réserve</b> : 1/2 de la part légale → 30 000 chacun, soit 60 000. ③ <b>Quotité disponible</b> : 120 000 − 60 000 = <b>60 000</b>.",
    },
    {
      id: "r6", type: "choix", sujet: "Réserve", revoir: "reserve",
      q: "Paul, célibataire sans enfant, veut tout léguer à une association. Ses parents vivent. Est-ce possible ?",
      options: ["Oui : depuis 2023, les parents n'ont plus de réserve", "Non, les parents gardent la moitié", "Non, l'État doit approuver", "Seulement 1/4"],
      correct: [0],
      explication: "Sans descendant ni conjoint, il n'y a aucun héritier réservataire : la quotité disponible vaut 100 %.",
    },

    /* ============ AVANTAGER, EXHÉRÉDATION ============ */
    {
      id: "a1", type: "choix", multiple: true, sujet: "Avantager le conjoint", revoir: "avantager",
      q: "Comment un époux peut-il avantager son conjoint ? (plusieurs réponses)",
      options: [
        "Lui attribuer la quotité disponible par testament",
        "Lui laisser l'usufruit de la part qui revient aux enfants communs",
        "Supprimer la réserve des enfants",
        "Déshériter les enfants sans motif",
      ],
      correct: [0, 1],
      explication: "Les enfants deviennent nus-propriétaires ; ils reçoivent la pleine propriété au décès du dernier parent.",
    },
    {
      id: "a2", type: "tableau", sujet: "Exhérédation", revoir: "exheredation",
      q: "Exhérédation possible ?",
      colonnes: ["Oui", "Non"],
      lignes: [
        { t: "Le fils a commis une infraction grave contre son père", c: [0] },
        { t: "La fille a gravement manqué à ses devoirs de famille envers sa mère", c: [0] },
        { t: "Le fils a choisi un métier que son père n'aime pas", c: [1] },
        { t: "La fille vote pour un autre parti que sa mère", c: [1] },
      ],
      explication: "Motifs : faute grave envers le défunt ou ses proches, manquement grave aux devoirs de famille. L'héritier exhérédé est traité comme s'il était prédécédé.",
    },
    {
      id: "a3", type: "choix", sujet: "Exhérédation", revoir: "exheredation",
      q: "Le fils a plusieurs actes de défaut de biens (ch. 21). Que peut faire son père ?",
      options: [
        "L'exhéréder pour la moitié de sa réserve, au profit des enfants du fils",
        "Le déshériter complètement",
        "Payer ses dettes avec la succession",
        "Rien du tout",
      ],
      correct: [0],
      explication: "But : éviter que l'héritage parte directement chez les créanciers du fils et protéger ses enfants.",
    },

    /* ============ DÉVOLUTION ============ */
    {
      id: "v1", type: "tableau", sujet: "La dévolution", revoir: "devolution",
      q: "Remettez les étapes dans l'ordre.",
      colonnes: ["1re", "2e", "3e", "4e"],
      lignes: [
        { t: "Acquisition : les biens et les dettes passent automatiquement aux héritiers", c: [0] },
        { t: "Acceptation ou répudiation (3 mois)", c: [1] },
        { t: "Formation de l'hoirie (communauté des héritiers)", c: [2] },
        { t: "Partage", c: [3] },
      ],
      explication: "Tant que la succession n'est pas partagée, les héritiers décident ensemble, à l'unanimité.",
    },
    {
      id: "v2", type: "choix", sujet: "Répudiation", revoir: "devolution",
      q: "Votre oncle décède. Vous craignez qu'il ait laissé plus de dettes que de biens. Que faites-vous ?",
      options: [
        "Je ne touche à rien, je demande un bénéfice d'inventaire ou je répudie la succession dans les 3 mois",
        "J'accepte tout de suite",
        "J'attends 10 ans",
        "Je vends sa voiture pour voir",
      ],
      correct: [0],
      explication: "Les héritiers reprennent aussi les dettes. Celui qui se mêle de la succession (en vendant des biens, par exemple) perd le droit de répudier.",
    },
    {
      id: "v3", type: "vf", sujet: "L'hoirie", revoir: "devolution",
      q: "Vrai ou faux ?",
      items: [
        { t: "L'hoirie, c'est la communauté des héritiers.", v: true },
        { t: "Dans l'hoirie, la majorité décide.", v: false, note: "Les décisions se prennent à l'unanimité." },
        { t: "Les héritiers reprennent aussi les dettes du défunt.", v: true },
      ],
    },

    /* ============ PACTE, DONATION ============ */
    {
      id: "k1", type: "tableau", sujet: "Cas particuliers", revoir: "particuliers",
      q: "Pacte successoral ou donation ?",
      colonnes: ["Pacte successoral", "Donation"],
      lignes: [
        { t: "Un contrat passé chez le notaire avec ses futurs héritiers", c: [0] },
        { t: "Une avance sur héritage, faite de son vivant", c: [1] },
        { t: "Ne peut être modifié qu'avec l'accord de toutes les parties", c: [0] },
      ],
      explication: "Le pacte successoral exige la forme du testament public. La donation est en principe rapportée lors du partage.",
    },
    {
      id: "k2", type: "choix", sujet: "Synthèse", revoir: "testament",
      q: "Emma vit en concubinage avec Hugo depuis 12 ans. Que doit faire Hugo pour qu'elle hérite ?",
      options: ["Rédiger un testament (ou un pacte successoral) en sa faveur", "Rien, elle hérite automatiquement", "L'inscrire au registre foncier", "Ouvrir un compte commun"],
      correct: [0],
      explication: "Il peut lui léguer la quotité disponible, dans le respect des réserves.",
    },
    {
      id: "k3", type: "ouverte", sujet: "Synthèse", revoir: "cas-quotite",
      q: "Expliquez la différence entre la réserve et la quotité disponible.",
      modele: "La <b>réserve</b> est la part que la loi garantit à certains héritiers (descendants et conjoint : la moitié de leur part légale) ; le testament ne peut pas la leur retirer. La <b>quotité disponible</b> est le reste : le testateur peut la donner <b>librement</b> à qui il veut.",
    },
    {
      id: "s6", type: "choix", sujet: "Cas 4", revoir: "cas-sans-conjoint",
      q: "Célibataire, deux enfants ; ses deux parents vivent. Succession : 120 000 francs. Combien reçoit chaque enfant ?",
      options: ["60 000 francs", "30 000 francs", "40 000 francs", "120 000 francs"],
      correct: [0],
      explication: "Les descendants (1re parentèle) éliminent les parents (2e parentèle).",
    },
    {
      id: "c6", type: "vf", sujet: "Part du conjoint", revoir: "conjoint",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le conjoint hérite à côté des grands-parents et des cousins du défunt.", v: false, note: "Sans descendant ni 2e parentèle, il reçoit tout." },
        { t: "Le conjoint est héritier en plus de ce qu'il reçoit par le régime matrimonial.", v: true },
      ],
    },
    {
      id: "r7", type: "choix", sujet: "Cas 10", revoir: "cas-quotite",
      q: "Marié, sans enfant ; père prédécédé, mère et sœur vivantes. Succession : 120 000 francs. Quelle est la quotité disponible ?",
      options: ["75 000 francs", "90 000 francs", "45 000 francs", "60 000 francs"],
      correct: [0],
      explication: "Réserve de l'épouse : 3/8 = 45 000. La mère et la sœur n'ont pas de réserve. QD = 75 000.",
    },
    {
      id: "a4", type: "vf", sujet: "Exhérédation", revoir: "exheredation",
      q: "Vrai ou faux ?",
      items: [
        { t: "L'héritier exhérédé est traité comme s'il était prédécédé : ses descendants peuvent hériter à sa place.", v: true },
        { t: "On peut déshériter un enfant sans donner de motif.", v: false, note: "Il faut un motif grave, indiqué dans le testament." },
      ],
    },
    {
      id: "g3", type: "choix", sujet: "Les alliés", revoir: "famille",
      q: "Le gendre du défunt (le mari de sa fille) peut-il hériter selon la loi ?",
      options: ["Non : les alliés ne sont pas héritiers", "Oui, comme la fille", "Oui, si la fille est prédécédée", "Oui, 1/4"],
      correct: [0],
      explication: "Si la fille est prédécédée, ce sont ses enfants (les petits-enfants) qui héritent à sa place, pas son mari.",
    },
    {
      id: "c7", type: "choix", sujet: "Synthèse", revoir: "conjoint",
      q: "Marié, sans enfant. Ses parents et ses frères et sœurs sont tous prédécédés ; il reste une tante et des cousins. Qui hérite ?",
      options: ["L'épouse reçoit tout", "L'épouse 3/4, la tante et les cousins 1/4", "La tante et les cousins", "L'État"],
      correct: [0],
      explication: "Sans descendant ni 2e parentèle, le conjoint exclut la 3e parentèle.",
    },
  ],
};
