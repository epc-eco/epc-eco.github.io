/* Banque de questions — Chapitre 30 : Droit fiscal
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-30-droit-fiscal",
  titre: "Chapitre 30 · Droit fiscal",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 10, 16 et 17",
    role: "À quoi servent les impôts ?",
    niveaux: "Trois niveaux d'impôts",
    principes: "Les principes légaux",
    types: "Direct, indirect, à la source",
    recettes: "Qui vit de quoi ?",
    revenu: "Le revenu imposable",
    fortune: "La fortune imposable",
    calcul: "Le calcul de l'impôt",
    progressif: "Un impôt progressif",
    anticipe: "L'impôt anticipé",
    tva: "La TVA",
    "tva-fonctionnement": "Comment fonctionne la TVA",
    declaration: "La déclaration d'impôt",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 17", revoir: "rappel",
      q: "La Confédération veut créer un nouvel impôt. Que faut-il ?",
      options: [
        "Le prévoir dans la Constitution : vote du peuple et des cantons (double majorité)",
        "Une simple ordonnance du Conseil fédéral",
        "Une décision du Tribunal fédéral",
        "L'accord d'une seule commune",
      ],
      correct: [0],
      explication: "La Confédération ne peut prélever que les impôts inscrits dans la Constitution ; une modification de la Constitution passe par le référendum obligatoire (ch. 17).",
    },
    {
      id: "z2", type: "choix", sujet: "Rappel du ch. 16", revoir: "rappel",
      q: "Vous n'êtes pas d'accord avec votre taxation. Quelle procédure suivez-vous ?",
      options: ["Une procédure administrative : réclamation puis recours", "Une procédure pénale", "Une conciliation civile", "Une initiative populaire"],
      correct: [0],
      explication: "La taxation est une décision de l'administration (ch. 16) : on la conteste dans le délai indiqué (en général 30 jours).",
    },

    /* ============ 1. NIVEAUX ============ */
    {
      id: "n1", type: "tableau", sujet: "Trois niveaux", revoir: "niveaux",
      q: "Qui peut prélever des impôts, et dans quelles limites ?",
      colonnes: ["Confédération", "Cantons", "Communes"],
      lignes: [
        { t: "Seulement les impôts inscrits dans la Constitution fédérale", c: [0] },
        { t: "Souverains : tous les impôts, dans les limites de la Constitution fédérale", c: [1] },
        { t: "Dans les limites fixées par le canton", c: [2] },
      ],
      explication: "C'est le fédéralisme (ch. 10) : trois niveaux, trois budgets, trois sortes d'impôts.",
    },
    {
      id: "n2", type: "choix", multiple: true, sujet: "À quoi servent les impôts", revoir: "role",
      q: "Quelles prestations de l'État sont financées par les impôts ? (plusieurs réponses)",
      options: ["Les écoles", "Les routes", "La police", "La sécurité sociale", "Votre abonnement de téléphone"],
      correct: [0, 1, 2, 3],
      explication: "L'État fournit quantité de prestations qu'il faut bien financer.",
    },

    /* ============ 2. PRINCIPES ET TYPES ============ */
    {
      id: "p1", type: "tableau", sujet: "Vocabulaire", revoir: "principes",
      q: "De quoi s'agit-il ?",
      colonnes: ["Contribuable", "Objet de l'impôt", "Capacité économique", "Égalité de droit"],
      lignes: [
        { t: "La personne qui paie l'impôt", c: [0] },
        { t: "Ce sur quoi on calcule l'impôt : le revenu, la fortune, une vente", c: [1] },
        { t: "Celui qui gagne plus paie plus", c: [2] },
        { t: "Deux personnes dans la même situation paient le même impôt", c: [3] },
      ],
      explication: "Ce sont les principes légaux de l'imposition.",
    },
    {
      id: "p2", type: "tableau", sujet: "Direct ou indirect ?", revoir: "types",
      q: "Impôt direct ou indirect ?",
      colonnes: ["Direct", "Indirect"],
      lignes: [
        { t: "Impôt fédéral direct (IFD)", c: [0] },
        { t: "TVA", c: [1] },
        { t: "Impôt cantonal sur le revenu et la fortune", c: [0] },
        { t: "Impôt sur les véhicules à moteur", c: [1] },
        { t: "Impôt sur le tabac", c: [1] },
      ],
      explication: "Direct : le montant dépend de la situation personnelle du contribuable. Indirect : il porte sur un objet, sans tenir compte de qui le paie.",
    },
    {
      id: "p3", type: "choix", sujet: "Direct ou indirect ?", revoir: "types",
      q: "Un millionnaire et un étudiant achètent la même baguette. Paient-ils la même TVA ?",
      options: ["Oui : la TVA est un impôt indirect, elle ne tient pas compte de la situation de l'acheteur", "Non, le millionnaire paie plus", "Non, l'étudiant ne paie pas de TVA", "Personne ne paie de TVA sur le pain"],
      correct: [0],
      explication: "Le pain est taxé au taux réduit (2,6 %), pour tout le monde.",
    },
    {
      id: "p4", type: "tableau", sujet: "Qui vit de quoi ?", revoir: "recettes",
      q: "D'où vient l'essentiel des recettes fiscales ?",
      colonnes: ["Surtout de la TVA et de l'IFD", "Surtout des impôts directs sur le revenu et la fortune"],
      lignes: [
        { t: "La Confédération", c: [0] },
        { t: "Les cantons et les communes", c: [1] },
      ],
      explication: "La Confédération vit en grande partie d'impôts indirects (TVA, impôts sur les carburants, le tabac…) et de l'IFD. Les cantons et les communes vivent presque entièrement d'impôts directs.",
    },

    /* ============ 3. REVENU ET FORTUNE ============ */
    {
      id: "r1", type: "tableau", sujet: "Revenu imposable", revoir: "revenu",
      q: "Dans quelle partie du calcul ?",
      colonnes: ["Revenu brut", "Déduction professionnelle", "Déduction générale", "Déduction sociale"],
      lignes: [
        { t: "Le salaire d'un emploi à 100 %", c: [0] },
        { t: "Les frais de transport pour aller au travail", c: [1] },
        { t: "Les primes d'assurance maladie", c: [2] },
        { t: "La déduction pour enfants", c: [3] },
        { t: "Les intérêts reçus sur un compte d'épargne", c: [0] },
        { t: "Les repas pris à l'extérieur pour le travail", c: [1] },
        { t: "Les intérêts payés sur une dette hypothécaire", c: [2] },
      ],
      explication: "Revenu brut − déductions professionnelles − déductions générales = revenu net ; − déductions sociales = revenu imposable.",
    },
    {
      id: "r2", type: "choix", sujet: "Revenu imposable", revoir: "revenu",
      q: "Revenu brut 70 000 · frais professionnels 6000 · déductions générales 8000 · déductions sociales 10 000. Quel est le revenu imposable ?",
      options: ["46 000 francs", "56 000 francs", "64 000 francs", "70 000 francs"],
      correct: [0],
      explication: "70 000 − 6000 − 8000 = 56 000 (revenu net) ; 56 000 − 10 000 = 46 000 (revenu imposable).",
    },
    {
      id: "r3", type: "vf", sujet: "Revenu brut", revoir: "revenu",
      q: "Vrai ou faux ? Font partie du revenu brut…",
      items: [
        { t: "la valeur locative de son propre logement", v: true, note: "Le propriétaire qui habite chez lui déclare un loyer fictif." },
        { t: "les rentes AVS", v: true },
        { t: "le salaire d'une activité accessoire", v: true },
        { t: "les primes d'assurance maladie payées", v: false, note: "C'est une déduction générale." },
      ],
    },
    {
      id: "f1", type: "choix", sujet: "Fortune imposable", revoir: "fortune",
      q: "Maison 600 000 · épargne 40 000 · voiture 20 000 · dette hypothécaire 400 000. Quelle est la fortune nette ?",
      options: ["260 000 francs", "660 000 francs", "220 000 francs", "400 000 francs"],
      correct: [0],
      explication: "Fortune brute : 600 000 + 40 000 + 20 000 = 660 000. Moins les dettes (400 000) = 260 000.",
    },
    {
      id: "f2", type: "tableau", sujet: "Fortune", revoir: "fortune",
      q: "Fortune brute ou dette ?",
      colonnes: ["Fortune brute", "Dette déduite"],
      lignes: [
        { t: "Un terrain", c: [0] },
        { t: "Des actions (titres)", c: [0] },
        { t: "La dette hypothécaire", c: [1] },
        { t: "La valeur de rachat d'une assurance-vie", c: [0] },
        { t: "Un crédit à la consommation", c: [1] },
      ],
      explication: "Fortune brute − dettes = fortune nette ; − déductions sociales (fortune modeste) = fortune imposable.",
    },

    /* ============ 4. CALCUL ============ */
    {
      id: "c1", type: "trous", sujet: "Calcul de l'impôt", revoir: "calcul",
      q: "Complétez.",
      texte: "L'IFD se calcule selon un [[*barème|coefficient communal|taux fixe de 35 %]]. L'impôt cantonal = impôt de base × [[*coefficient cantonal|taux de TVA|nombre d'enfants]]. L'impôt communal = impôt cantonal de base × [[*coefficient communal|coefficient fédéral|prix du pain]].",
    },
    {
      id: "c2", type: "choix", sujet: "Calcul de l'impôt", revoir: "calcul",
      q: "Impôt cantonal de base : 5000 francs. Coefficient communal : 80 %. Combien vaut l'impôt communal ?",
      options: ["4000 francs", "5000 francs", "800 francs", "9000 francs"],
      correct: [0],
      explication: "5000 × 80 % = 4000 francs. Chaque commune fixe son coefficient : on paie plus ou moins selon où l'on habite.",
    },
    {
      id: "c3", type: "choix", sujet: "Impôt progressif", revoir: "progressif",
      q: "Que signifie que l'impôt sur le revenu est <b>progressif</b> ?",
      options: [
        "Le taux augmente avec le revenu : un revenu deux fois plus élevé paie plus de deux fois plus d'impôt",
        "Tout le monde paie le même pourcentage",
        "L'impôt baisse chaque année",
        "Seuls les jeunes paient",
      ],
      correct: [0],
      explication: "Exemple (IFD, personne seule, ordre de grandeur) : 50 000 francs → moins de 1 % ; 100 000 → environ 3 % ; 500 000 → plus de 10 %.",
    },
    {
      id: "c4", type: "vf", sujet: "Impôt progressif", revoir: "progressif",
      q: "Vrai ou faux ?",
      items: [
        { t: "Avec l'impôt progressif, celui qui gagne 10 fois plus paie bien plus que 10 fois plus d'impôt.", v: true },
        { t: "La TVA est un impôt progressif.", v: false, note: "Son taux ne dépend pas du revenu de l'acheteur." },
        { t: "L'impôt progressif applique le principe de la capacité économique.", v: true },
      ],
    },

    /* ============ 5. IMPÔT ANTICIPÉ ============ */
    {
      id: "a1", type: "tableau", sujet: "Impôt anticipé", revoir: "anticipe",
      q: "Quel est le taux de l'impôt anticipé ?",
      colonnes: ["35 %", "15 %", "8 %"],
      lignes: [
        { t: "Intérêts d'un compte d'épargne", c: [0] },
        { t: "Rentes viagères", c: [1] },
        { t: "Prestations d'assurance", c: [2] },
        { t: "Dividendes d'actions suisses", c: [0] },
      ],
      explication: "Il est prélevé à la source, au moment du paiement, puis récupéré si l'on déclare ces revenus.",
    },
    {
      id: "a2", type: "choix", sujet: "Impôt anticipé", revoir: "anticipe",
      q: "Quel est le but de l'impôt anticipé ?",
      options: ["Lutter contre la fraude fiscale : on ne le récupère que si on déclare ses revenus", "Financer les communes", "Remplacer la TVA", "Punir les épargnants"],
      correct: [0],
      explication: "Celui qui cache son épargne perd 35 % des intérêts.",
    },
    {
      id: "a3", type: "choix", sujet: "Impôt anticipé", revoir: "anticipe",
      q: "Vos intérêts bruts sont de 1000 francs. Combien la banque vous verse-t-elle, et que récupérez-vous ?",
      options: [
        "650 francs ; les 350 francs sont remboursés (ou déduits de vos impôts) si vous déclarez les intérêts",
        "1000 francs, rien n'est retenu",
        "350 francs, et vous ne récupérez rien",
        "650 francs, et vous ne récupérez jamais rien",
      ],
      correct: [0],
      explication: "35 % de 1000 = 350 francs retenus à la source.",
    },
    {
      id: "a4", type: "vf", sujet: "Gains de loterie", revoir: "anticipe",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un gain de 50 000 francs à une grande loterie suisse est imposé.", v: false, note: "Depuis 2019, les gains des grandes loteries suisses sont exonérés jusqu'à 1 million de francs." },
        { t: "Un gain de 3 millions à une loterie suisse est soumis à l'impôt anticipé de 35 % sur la part dépassant la franchise.", v: true },
      ],
    },

    /* ============ 6. TVA ============ */
    {
      id: "t1", type: "tableau", sujet: "Taux de TVA", revoir: "tva",
      q: "Quel taux de TVA ?",
      colonnes: ["8,1 %", "3,8 %", "2,6 %", "0 % (exonéré)"],
      lignes: [
        { t: "Un smartphone", c: [0] },
        { t: "Une nuit d'hôtel avec petit déjeuner", c: [1] },
        { t: "Du pain et des légumes", c: [2] },
        { t: "Des médicaments", c: [2] },
        { t: "Une machine exportée en Allemagne", c: [3] },
      ],
      explication: "Taux normal 8,1 % ; hébergement 3,8 % ; taux réduit 2,6 % pour les biens de première nécessité (alimentation sauf alcool, médicaments, journaux, livres) ; exportations 0 %. Taux en vigueur depuis le 1er janvier 2024.",
    },
    {
      id: "t2", type: "choix", sujet: "Assujettissement", revoir: "tva",
      q: "Une petite entreprise réalise un chiffre d'affaires de 80 000 francs par an. Doit-elle s'assujettir à la TVA ?",
      options: ["Non : l'assujettissement est obligatoire dès 100 000 francs", "Oui, toutes les entreprises", "Oui, dès 10 000 francs", "Seulement si elle exporte"],
      correct: [0],
      explication: "Pour les associations sportives ou culturelles sans but lucratif et les institutions d'utilité publique, la limite est de 250 000 francs.",
    },
    {
      id: "t3", type: "tableau", sujet: "Opérations exclues", revoir: "tva",
      q: "Cette opération est-elle soumise à la TVA ?",
      colonnes: ["Soumise", "Exclue"],
      lignes: [
        { t: "Une consultation chez le médecin", c: [1] },
        { t: "La location d'un appartement", c: [1] },
        { t: "L'achat d'un vélo", c: [0] },
        { t: "Les frais d'écolage d'une école", c: [1] },
        { t: "Une réparation de voiture", c: [0] },
      ],
      explication: "Exclues : santé, location, opérations bancaires, éducation, certaines manifestations culturelles et sportives, timbres-poste, paris et loteries, vente directe à la ferme.",
    },
    {
      id: "t4", type: "choix", sujet: "Fonctionnement", revoir: "tva-fonctionnement",
      q: "Qui supporte finalement la TVA ?",
      options: ["Le consommateur final (les ménages)", "Le fabricant", "Le commerçant", "L'Administration fédérale des contributions"],
      correct: [0],
      explication: "Chaque entreprise déduit la TVA payée à ses fournisseurs (impôt préalable). Seul le consommateur final ne peut rien déduire.",
    },
    {
      id: "t5", type: "trous", sujet: "Fonctionnement", revoir: "tva-fonctionnement",
      q: "Un commerçant vend un vélo 750 francs + TVA 8,1 %. Il avait payé 40.50 francs de TVA à son fournisseur. Complétez.",
      texte: "Il encaisse [[*60.75|40.50|81.00]] francs de TVA. Il déduit l'impôt préalable et verse [[*20.25|60.75|101.25]] francs à l'AFC.",
    },
    {
      id: "t6", type: "ouverte", sujet: "Fonctionnement", revoir: "tva-fonctionnement",
      q: "Expliquez pourquoi on parle d'impôt sur la « valeur ajoutée ».",
      modele: "À chaque étape (fabricant, grossiste, détaillant), l'entreprise verse à l'AFC la TVA sur le prix de vente <b>moins</b> la TVA déjà payée à son fournisseur (impôt préalable). Elle ne paie donc que sur la <b>valeur qu'elle a ajoutée</b> (sa marge). Au total, l'État reçoit la TVA sur le prix final, payée par le <b>consommateur</b>.",
    },

    /* ============ 7. DÉCLARATION ============ */
    {
      id: "d1", type: "choix", sujet: "Déclaration d'impôt", revoir: "declaration",
      q: "En quelle année remplit-on la déclaration d'impôt pour les revenus de 2026 ?",
      options: ["En 2027", "En 2026", "En 2025", "En 2030"],
      correct: [0],
      explication: "On paie des acomptes pendant l'année 2026 ; en 2027, on déclare les revenus 2026, on reçoit la taxation et on paie (ou on récupère) le solde.",
    },
    {
      id: "d2", type: "choix", sujet: "Déclaration d'impôt", revoir: "declaration",
      q: "L'avis de taxation indique un impôt de 8000 francs. Vous avez déjà versé 7200 francs d'acomptes. Que se passe-t-il ?",
      options: ["Vous payez le solde de 800 francs", "Vous recevez 800 francs", "Vous payez 8000 francs de plus", "Rien"],
      correct: [0],
      explication: "8000 − 7200 = 800 francs à payer. Si vous aviez trop versé, la différence vous serait remboursée.",
    },
    {
      id: "d3", type: "choix", sujet: "Synthèse", revoir: "declaration",
      q: "Un contribuable ne paie pas ses impôts. Par quelle voie le canton le poursuit-il, même s'il est inscrit au RC ?",
      options: ["La voie de la saisie (dettes de droit public, ch. 21)", "La voie de la faillite", "La réalisation de gage", "Une conciliation"],
      correct: [0],
      explication: "Les impôts sont des créances de droit public : poursuite par voie de saisie, même contre une entreprise inscrite au RC.",
    },
    {
      id: "d4", type: "ouverte", sujet: "Synthèse", revoir: "types",
      q: "Donnez un exemple d'impôt direct et un exemple d'impôt indirect, et expliquez la différence.",
      modele: "Direct : l'<b>impôt sur le revenu</b> (IFD, impôt cantonal) : son montant dépend de la <b>situation personnelle</b> (revenu, famille). Indirect : la <b>TVA</b> : elle porte sur un <b>objet</b> (un achat), sans tenir compte de la situation de l'acheteur.",
    },
    {
      id: "p5", type: "vf", sujet: "Trois niveaux", revoir: "niveaux",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un habitant de la ville de Fribourg paie des impôts à la Confédération, au canton et à la commune.", v: true },
        { t: "Les communes peuvent créer n'importe quel impôt, sans limite.", v: false, note: "Elles agissent dans les limites fixées par le canton." },
        { t: "Les cantons sont souverains en matière d'impôts, dans les limites de la Constitution fédérale.", v: true },
      ],
    },
    {
      id: "r4", type: "ouverte", sujet: "Revenu imposable", revoir: "revenu",
      q: "Décrivez, pas à pas, comment on passe du revenu brut au revenu imposable.",
      modele: "① <b>Revenu brut</b> : salaires, rentes, intérêts, valeur locative… ② − <b>déductions d'acquisition</b> (frais professionnels : transports, repas, formation) ③ − <b>déductions générales</b> (cotisations sociales, assurance maladie, intérêts des dettes) = <b>revenu net</b> ④ − <b>déductions sociales</b> (enfants, personnes à charge, faible revenu) = <b>revenu imposable</b>.",
    },
    {
      id: "t7", type: "choix", sujet: "TVA", revoir: "tva",
      q: "Un club de foot sans but lucratif, géré bénévolement, réalise 180 000 francs de chiffre d'affaires. Doit-il s'assujettir à la TVA ?",
      options: ["Non : la limite est de 250 000 francs pour ce type d'association", "Oui, dès 100 000 francs", "Oui, toujours", "Seulement s'il vend de la bière"],
      correct: [0],
      explication: "Limite générale : 100 000 francs ; associations sportives ou culturelles sans but lucratif et bénévoles : 250 000 francs.",
    },
    {
      id: "t8", type: "vf", sujet: "Taux de TVA", revoir: "tva",
      q: "Vrai ou faux ?",
      items: [
        { t: "Une bouteille de vin est taxée au taux réduit de 2,6 %, comme les autres aliments.", v: false, note: "L'alcool est exclu du taux réduit : 8,1 %." },
        { t: "Un livre est taxé à 2,6 %.", v: true },
        { t: "La TVA est payée finalement par les ménages.", v: true },
        { t: "Le taux normal de la TVA est de 7,7 %.", v: false, note: "C'était le taux jusqu'à fin 2023. Depuis 2024 : 8,1 %." },
      ],
    },
    {
      id: "t9", type: "choix", sujet: "Fonctionnement", revoir: "tva-fonctionnement",
      q: "Que signifie « impôt préalable » ?",
      options: ["La TVA qu'une entreprise a payée à ses fournisseurs et qu'elle peut déduire", "Un acompte d'impôt sur le revenu", "L'impôt anticipé de 35 %", "Une amende pour retard"],
      correct: [0],
      explication: "L'entreprise verse à l'AFC la TVA encaissée moins l'impôt préalable.",
    },
    {
      id: "t10", type: "choix", sujet: "Fonctionnement", revoir: "tva-fonctionnement",
      q: "Dans l'exemple du cours, le consommateur paie 1891.75 francs, dont 141.75 de TVA. Combien l'AFC reçoit-elle au total de toute la chaîne ?",
      options: ["141.75 francs", "283.50 francs", "40.50 francs", "1891.75 francs"],
      correct: [0],
      explication: "40.50 (fabricant) + 20.25 (grossiste) + 81.00 (détaillant) = 141.75 : exactement la TVA sur le prix final.",
    },
    {
      id: "f3", type: "vf", sujet: "Fortune", revoir: "fortune",
      q: "Vrai ou faux ?",
      items: [
        { t: "La Confédération prélève un impôt sur la fortune.", v: false, note: "Seuls le canton et la commune imposent la fortune." },
        { t: "La dette hypothécaire se déduit de la fortune brute.", v: true },
        { t: "L'argent sur un compte d'épargne fait partie de la fortune brute.", v: true },
      ],
    },
    {
      id: "c5", type: "choix", sujet: "Calcul de l'impôt", revoir: "calcul",
      q: "Deux personnes ont exactement le même revenu imposable mais habitent deux communes fribourgeoises différentes. Que se passe-t-il ?",
      options: ["Elles paient le même impôt cantonal, mais un impôt communal différent (coefficient communal)", "Elles paient exactement les mêmes impôts", "Elles paient un IFD différent", "Celle de la ville ne paie pas d'impôt cantonal"],
      correct: [0],
      explication: "L'IFD et l'impôt cantonal sont les mêmes ; chaque commune fixe son propre coefficient.",
    },
    {
      id: "a5", type: "trous", sujet: "Impôt à la source", revoir: "types",
      q: "Complétez.",
      texte: "Un impôt à la source est prélevé [[*au moment du paiement|à la fin de l'année|par la commune]]. Exemple : l'impôt [[*anticipé|fédéral direct|sur les véhicules]] retenu par la banque sur les intérêts.",
    },
  ],
};
