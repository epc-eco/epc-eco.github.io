/* Banque de questions — Chapitre 6 : L'entreprise : concept, éthique et typologie
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-06-entreprise-typologie-et-ethique",
  titre: "Chapitre 6 · L'entreprise : typologie et éthique",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Le fil rouge des chapitres 4 à 7",
    definition: "Qu'est-ce qu'une entreprise ?",
    carte: "La carte du chapitre",
    concept: "Le concept d'entreprise",
    ethique: "L'éthique et l'entreprise citoyenne",
    valeurs: "Les valeurs fondamentales",
    charte: "Charte et code de conduite",
    labels: "Les labels et le commerce équitable",
    strategie: "La stratégie",
    objectifs: "Des objectifs SMART",
    typologie: "La typologie des entreprises",
    secteurs: "Les secteurs économiques",
    financement: "Privée, publique ou mixte",
    forme: "Forme juridique et taille",
  },

  questions: [
    /* ============ DÉFINITION ============ */
    {
      id: "d1", type: "tableau", sujet: "Définition", revoir: "definition",
      q: "Est une entreprise toute activité…",
      colonnes: ["Vrai", "Faux"],
      lignes: [
        { t: "organisée de façon autonome", c: [0] },
        { t: "en fonction d'un but", c: [0] },
        { t: "obligatoirement à but lucratif", c: [1] },
        { t: "manuelle ou intellectuelle (cognitive)", c: [0] },
      ],
      explication: "Le but peut être lucratif (gagner de l'argent) ou non lucratif (une association, une fondation, un hôpital public).",
    },
    {
      id: "d2", type: "choix", multiple: true, sujet: "Rôle social", revoir: "definition",
      q: "Quel rôle social joue une entreprise ? (plusieurs réponses)",
      options: ["Créer des emplois", "Payer des impôts", "Former des apprentis", "Innover", "Respecter les règles et l'environnement", "Fixer les lois"],
      correct: [0, 1, 2, 3, 4],
      explication: "Les lois sont fixées par l'État (ch. 10 et 17).",
    },
    {
      id: "d3", type: "vf", sujet: "Définition", revoir: "definition",
      q: "Vrai ou faux ? Sont des entreprises au sens économique…",
      items: [
        { t: "un club de football organisé en association", v: true, note: "Activité autonome, but non lucratif." },
        { t: "un hôpital cantonal", v: true },
        { t: "une indépendante qui donne des cours de piano", v: true },
        { t: "un passe-temps qu'on pratique seul le dimanche, sans but", v: false },
      ],
    },

    /* ============ NOTION ============ */
    {
      id: "n1", type: "tableau", sujet: "Les notions", revoir: "carte",
      q: "De quelle notion s'agit-il ?",
      colonnes: ["Concept", "Valeurs", "Stratégie", "Éthique"],
      lignes: [
        { t: "L'idée commerciale, le projet de l'entreprise", c: [0] },
        { t: "Les principes qui définissent la culture et la personnalité de l'entreprise", c: [1] },
        { t: "L'orientation à long terme pour atteindre les objectifs", c: [2] },
        { t: "Les responsabilités de l'entreprise envers la société", c: [3] },
      ],
      explication: "Le concept donne l'idée ; l'éthique et les valeurs fixent le comportement ; la stratégie dit comment avancer.",
    },
    {
      id: "n2", type: "trous", sujet: "Les notions", revoir: "carte",
      q: "Complétez.",
      texte: "Les valeurs fondamentales se traduisent concrètement dans une [[*charte|facture|balance]], un code de conduite ou des [[*labels|impôts|brevets]].",
    },

    /* ============ CONCEPT ============ */
    {
      id: "c1", type: "choix", multiple: true, sujet: "Concept", revoir: "concept",
      q: "Que décrit un concept d'entreprise ? (plusieurs réponses)",
      options: ["Ce que l'entreprise produit ou vend", "Pour quels clients", "Sur quel marché", "Ce qui la distingue", "Le salaire de chaque employé"],
      correct: [0, 1, 2, 3],
      explication: "Le concept est l'idée, la représentation de l'entreprise. Les salaires relèvent de l'organisation et des RH (ch. 7).",
    },
    {
      id: "c2", type: "tableau", sujet: "Sarine Cycles SA", revoir: "concept",
      q: "Sarine Cycles SA (fictive). Concept, valeur ou stratégie ?",
      colonnes: ["Concept", "Valeur", "Stratégie"],
      lignes: [
        { t: "Concevoir, assembler à Fribourg et vendre des vélos électriques et des vélos cargo", c: [0] },
        { t: "Nous réparons plutôt que remplacer", c: [1] },
        { t: "Devenir la référence du vélo cargo en Suisse romande d'ici 2030", c: [2] },
        { t: "Nous formons chaque année des apprentis", c: [1] },
      ],
      explication: "Concept = quoi, pour qui. Valeurs = comment se comporter. Stratégie = où aller, à long terme.",
    },

    /* ============ ÉTHIQUE ============ */
    {
      id: "e1", type: "choix", multiple: true, sujet: "Entreprise citoyenne", revoir: "ethique",
      q: "Qu'est-ce qui caractérise une entreprise éthique ? (plusieurs réponses)",
      options: ["Hygiène et sécurité au travail", "Respect du salarié", "Pas de travail des enfants", "Information des salariés", "Maintien des emplois", "Polluer quand c'est moins cher"],
      correct: [0, 1, 2, 3, 4],
      explication: "On parle aussi d'entreprise citoyenne ou de responsabilité sociale des entreprises (RSE).",
    },
    {
      id: "e2", type: "choix", sujet: "Entreprise citoyenne", revoir: "ethique",
      q: "Un acheteur de Sarine Cycles reçoit un cadeau de grande valeur d'un fournisseur qui veut décrocher une commande. Quel principe éthique est menacé ?",
      options: ["Pas de conflits d'intérêts", "Le maintien des emplois", "La politique sociale", "Le travail des enfants"],
      correct: [0],
      explication: "L'acheteur doit choisir le meilleur fournisseur pour l'entreprise, pas pour lui. Beaucoup de codes de conduite fixent une limite aux cadeaux.",
    },
    {
      id: "e3", type: "vf", sujet: "Éthique", revoir: "ethique",
      q: "Vrai ou faux ?",
      items: [
        { t: "L'éthique d'entreprise concerne les responsabilités de l'entreprise envers la société.", v: true },
        { t: "Une entreprise éthique ne peut pas faire de bénéfice.", v: false, note: "Le bénéfice assure l'avenir de l'entreprise ; l'éthique concerne la manière de l'obtenir." },
        { t: "Contrôler que ses fournisseurs n'emploient pas d'enfants fait partie de l'éthique.", v: true },
      ],
    },

    /* ============ VALEURS ============ */
    {
      id: "v1", type: "choix", multiple: true, sujet: "Valeurs", revoir: "valeurs",
      q: "À quelles questions répondent les valeurs fondamentales ? (plusieurs réponses)",
      options: [
        "Que faisons-nous pour nos clients ?",
        "Quelles conditions de travail voulons-nous pour nos salariés ?",
        "Qu'offrons-nous aux jeunes ?",
        "Quelle importance accordons-nous à l'écologie ?",
        "Comment nous comportons-nous vis-à-vis de la société ?",
        "Combien coûte une vis ?",
      ],
      correct: [0, 1, 2, 3, 4],
      explication: "Les valeurs fixent le comportement de base de l'entreprise.",
    },
    {
      id: "v2", type: "ouverte", sujet: "Valeurs", revoir: "valeurs",
      q: "Rédigez deux valeurs fondamentales pour une boulangerie de quartier.",
      modele: "Par exemple : « Nous fabriquons chaque nuit notre pain avec des <b>farines de la région</b>. » · « Nous <b>formons</b> chaque année un ou une apprenti(e). » · « Les invendus sont <b>donnés</b> à une association. » Une valeur dit comment l'entreprise veut se comporter.",
    },

    /* ============ CHARTE ============ */
    {
      id: "h1", type: "choix", multiple: true, sujet: "Charte", revoir: "charte",
      q: "À quoi sert une charte d'entreprise (ou un code de conduite) ? (plusieurs réponses)",
      options: [
        "Définir la philosophie de l'entreprise et affirmer son identité",
        "Fixer le cadre de référence interne et l'orientation stratégique",
        "Motiver les collaborateurs et consolider leur cohésion",
        "Renforcer la culture d'entreprise",
        "Aider à la décision dans un cadre durable",
        "Remplacer le contrat de travail",
      ],
      correct: [0, 1, 2, 3, 4],
      explication: "La charte ne remplace pas le contrat de travail (ch. 28), elle le complète.",
    },
    {
      id: "h2", type: "tableau", sujet: "Charte", revoir: "charte",
      q: "Selon le code de conduite (fictif) de Sarine Cycles, est-ce autorisé ?",
      colonnes: ["Autorisé", "Interdit"],
      lignes: [
        { t: "Accepter un stylo publicitaire d'un fournisseur", c: [0] },
        { t: "Accepter un week-end offert par un fournisseur pendant un appel d'offres", c: [1] },
        { t: "Signaler anonymement un problème de sécurité", c: [0] },
        { t: "Utiliser les données des clients pour une autre entreprise", c: [1] },
      ],
      explication: "Un code de conduite traduit les valeurs en règles concrètes de comportement.",
    },

    /* ============ LABELS ============ */
    {
      id: "l1", type: "tableau", sujet: "Labels", revoir: "labels",
      q: "Que garantit ce label ?",
      colonnes: ["Agriculture biologique", "Origine régionale ou suisse", "Commerce équitable"],
      lignes: [
        { t: "Bourgeon Bio Suisse", c: [0] },
        { t: "Suisse Garantie", c: [1] },
        { t: "Fairtrade Max Havelaar", c: [2] },
        { t: "AOP (Gruyère, Vacherin fribourgeois)", c: [1] },
        { t: "« De la région » (Migros)", c: [1] },
      ],
      explication: "AOP : appellation d'origine protégée, tout est fait dans la région d'origine. IP-Suisse (la coccinelle) garantit une production intégrée, plus respectueuse de la nature.",
    },
    {
      id: "l2", type: "choix", multiple: true, sujet: "Commerce équitable", revoir: "labels",
      q: "Quels sont les principes du commerce équitable ? (plusieurs réponses)",
      options: [
        "Une rémunération correcte des producteurs et artisans",
        "Le respect des droits fondamentaux des personnes",
        "Des relations directes, durables et transparentes",
        "La préservation de l'environnement",
        "Des produits de qualité",
        "Le prix le plus bas possible pour le consommateur",
      ],
      correct: [0, 1, 2, 3, 4],
      explication: "Le produit équitable est souvent un peu plus cher : la différence va aux producteurs.",
    },
    {
      id: "l3", type: "choix", sujet: "Labels", revoir: "labels",
      q: "Pourquoi une entreprise cherche-t-elle à obtenir un label ?",
      options: [
        "Pour prouver aux clients, de façon contrôlée par un organisme indépendant, qu'elle respecte certaines valeurs",
        "Pour payer moins d'impôts",
        "Parce que c'est obligatoire pour toutes les entreprises",
        "Pour éviter la TVA",
      ],
      correct: [0],
      explication: "Un label est un signe de confiance ; il est en général contrôlé et peut être retiré.",
    },

    /* ============ STRATÉGIE ============ */
    {
      id: "s1", type: "choix", sujet: "Stratégie", revoir: "strategie",
      q: "Qu'est-ce qu'une stratégie d'entreprise ?",
      options: [
        "Les objectifs à long terme, avec les actions et les moyens pour les atteindre",
        "Le prix d'un produit",
        "La liste des employés",
        "Une publicité",
      ],
      correct: [0],
      explication: "Sarine Cycles : devenir la référence du vélo cargo en Suisse romande d'ici 2030, grâce à la qualité et au service après-vente.",
    },
    {
      id: "s2", type: "tableau", sujet: "SMART", revoir: "objectifs",
      q: "Que signifie chaque lettre de SMART ?",
      colonnes: ["S", "M", "A", "R", "T"],
      lignes: [
        { t: "Mesurable", c: [1] },
        { t: "Temporellement défini", c: [4] },
        { t: "Spécifique", c: [0] },
        { t: "Réalisable (réaliste)", c: [3] },
        { t: "Atteignable (accepté)", c: [2] },
      ],
      explication: "Il existe plusieurs variantes de SMART ; l'idée reste la même : un objectif précis, chiffré et daté.",
    },
    {
      id: "s3", type: "tableau", sujet: "SMART", revoir: "objectifs",
      q: "Cet objectif est-il SMART ?",
      colonnes: ["SMART", "Pas SMART"],
      lignes: [
        { t: "Vendre plus de vélos", c: [1] },
        { t: "Vendre 1500 vélos cargo en Suisse romande d'ici le 31 décembre 2027", c: [0] },
        { t: "Être les meilleurs", c: [1] },
        { t: "Réduire de 20 % les délais de réparation d'ici juin 2027", c: [0] },
        { t: "Conquérir le monde entier l'année prochaine", c: [1] },
      ],
      explication: "« Conquérir le monde » n'est ni spécifique ni réaliste. Un objectif SMART dit quoi, combien et quand.",
    },
    {
      id: "s4", type: "ouverte", sujet: "SMART", revoir: "objectifs",
      q: "Transformez l'objectif « Avoir plus de clients » en objectif SMART pour un salon de coiffure de Bulle.",
      modele: "Par exemple : « <b>Gagner 60 nouveaux clients</b> réguliers (M) <b>au salon de Bulle</b> (S) <b>d'ici fin juin 2027</b> (T), grâce à une offre pour les étudiants, avec l'équipe actuelle (A, R). »",
    },

    /* ============ TYPOLOGIE ============ */
    {
      id: "t1", type: "choix", multiple: true, sujet: "Typologie", revoir: "typologie",
      q: "Selon quels critères classe-t-on les entreprises ? (plusieurs réponses)",
      options: ["Le secteur économique", "Le financement (privé, public, mixte)", "La forme juridique", "La taille", "La couleur du logo"],
      correct: [0, 1, 2, 3],
      explication: "Une même entreprise se classe selon les quatre critères à la fois.",
    },
    {
      id: "t2", type: "tableau", sujet: "Secteurs", revoir: "secteurs",
      q: "Quel secteur économique ?",
      colonnes: ["Primaire", "Secondaire", "Tertiaire"],
      lignes: [
        { t: "Une exploitation laitière en Gruyère", c: [0] },
        { t: "Une menuiserie", c: [1] },
        { t: "Une banque", c: [2] },
        { t: "Une entreprise de construction", c: [1] },
        { t: "Une scierie qui transforme le bois", c: [1] },
        { t: "Un exploitant forestier (sylviculture)", c: [0] },
        { t: "Un hôpital", c: [2] },
      ],
      explication: "Primaire : exploitation du sol et des matières premières. Secondaire : transformation (industrie, construction, électricité). Tertiaire : services.",
    },
    {
      id: "t3", type: "vf", sujet: "Secteurs", revoir: "secteurs",
      q: "Vrai ou faux ?",
      items: [
        { t: "En Suisse, la grande majorité des emplois se trouve dans le secteur tertiaire.", v: true },
        { t: "La production d'électricité appartient au secteur primaire.", v: false, note: "Elle appartient au secondaire." },
        { t: "Les transports et les assurances sont des services (tertiaire).", v: true },
      ],
    },
    {
      id: "t4", type: "tableau", sujet: "Financement", revoir: "financement",
      q: "Entreprise privée, publique ou mixte ?",
      colonnes: ["Privée", "Publique", "Mixte"],
      lignes: [
        { t: "Sarine Cycles SA, appartenant à des particuliers", c: [0] },
        { t: "La Banque cantonale de Fribourg (établissement du canton)", c: [1] },
        { t: "Swisscom (SA cotée, la Confédération détient la majorité)", c: [2] },
        { t: "Une boulangerie familiale", c: [0] },
      ],
      explication: "Privée : gérée et financée par des particuliers, but : gain. Publique : financée ou gérée par l'État, but : service à la communauté. Mixte : particuliers et État ensemble, but : gain et contrôle.",
    },
    {
      id: "t5", type: "choix", sujet: "Financement", revoir: "financement",
      q: "Quel est le but principal d'une entreprise publique ?",
      options: ["Fournir des services à la communauté", "Maximiser le bénéfice des actionnaires", "Concurrencer les PME", "Payer des dividendes"],
      correct: [0],
      explication: "Exemples : transports publics, hôpitaux, approvisionnement en eau.",
    },
    {
      id: "t6", type: "tableau", sujet: "Taille", revoir: "forme",
      q: "Quelle taille d'entreprise (selon le nombre d'emplois) ?",
      colonnes: ["Micro (< 10)", "Petite (10-49)", "Moyenne (50-249)", "Grande (250 +)"],
      lignes: [
        { t: "Un salon de coiffure avec 4 employés", c: [0] },
        { t: "Sarine Cycles SA, 85 collaborateurs", c: [2] },
        { t: "Une entreprise de construction de 30 personnes", c: [1] },
        { t: "Un groupe pharmaceutique de 5000 employés", c: [3] },
      ],
      explication: "Micro, petites et moyennes entreprises forment les PME : plus de 99 % des entreprises en Suisse.",
    },
    {
      id: "t7", type: "choix", sujet: "Forme juridique", revoir: "forme",
      q: "Sarine Cycles est une « SA ». À quel critère de la typologie cela correspond-il ?",
      options: ["La forme juridique", "Le secteur économique", "La taille", "Le financement"],
      correct: [0],
      explication: "SA = société anonyme (ch. 39). Autres formes : raison individuelle, société en nom collectif, Sàrl, coopérative, association.",
    },
    {
      id: "t8", type: "ouverte", sujet: "Typologie", revoir: "typologie",
      q: "Classez Sarine Cycles SA selon les quatre critères de la typologie.",
      modele: "① <b>Secteur</b> : secondaire (elle assemble des vélos), avec une part tertiaire (réparations, vente). ② <b>Financement</b> : privée. ③ <b>Forme juridique</b> : société anonyme (SA). ④ <b>Taille</b> : moyenne entreprise (85 collaborateurs), donc une PME.",
    },
    {
      id: "c3", type: "ouverte", sujet: "Concept", revoir: "concept",
      q: "Rédigez en une phrase le concept d'entreprise d'un food-truck qui vend des burgers végétariens au marché de Fribourg.",
      modele: "Par exemple : « Notre food-truck prépare et vend des <b>burgers végétariens</b> faits avec des produits <b>de la région</b>, aux <b>étudiants et employés</b> du centre de Fribourg, sur les marchés et lors d'événements. » (quoi · comment · pour qui · où)",
    },
    {
      id: "e4", type: "tableau", sujet: "Éthique", revoir: "ethique",
      q: "Quel aspect de l'entreprise citoyenne ?",
      colonnes: ["Hygiène et sécurité", "Information des salariés", "Maintien des emplois", "Pas de travail des enfants"],
      lignes: [
        { t: "Des chaussures de sécurité fournies à tous les monteurs", c: [0] },
        { t: "Une séance chaque mois pour présenter les résultats", c: [1] },
        { t: "Chômage partiel plutôt que licenciements pendant une crise", c: [2] },
        { t: "Un contrôle des usines des fournisseurs de batteries en Asie", c: [3] },
      ],
      explication: "L'éthique se mesure à des actes concrets.",
    },
    {
      id: "v3", type: "choix", sujet: "Valeurs", revoir: "valeurs",
      q: "Pourquoi une entreprise publie-t-elle ses valeurs ?",
      options: [
        "Pour guider le comportement de ses collaborateurs et montrer aux clients et au public ce qu'elle défend",
        "Parce que la loi l'oblige à les publier",
        "Pour fixer ses prix",
        "Pour remplacer sa comptabilité",
      ],
      correct: [0],
      explication: "Attention : des valeurs affichées mais non respectées nuisent à l'image de l'entreprise.",
    },
    {
      id: "s5", type: "vf", sujet: "Stratégie", revoir: "strategie",
      q: "Vrai ou faux ?",
      items: [
        { t: "La stratégie fixe des objectifs à long terme.", v: true },
        { t: "Les objectifs sont des buts précis à atteindre dans un délai donné.", v: true },
        { t: "Une stratégie n'a pas besoin de moyens (argent, personnel).", v: false, note: "Une stratégie indique aussi les actions et les moyens." },
      ],
    },
    {
      id: "t9", type: "trous", sujet: "Secteurs", revoir: "secteurs",
      q: "Complétez.",
      texte: "Le secteur [[*primaire|secondaire|tertiaire]] exploite le sol et les matières premières. Le secteur [[*secondaire|primaire|tertiaire]] transforme les matières premières. Le secteur [[*tertiaire|primaire|secondaire]] fournit des services.",
    },
    {
      id: "l4", type: "vf", sujet: "Labels", revoir: "labels",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le Gruyère AOP doit être produit dans sa région d'origine, selon un cahier des charges.", v: true },
        { t: "Un label est toujours une simple décoration sans contrôle.", v: false, note: "Les labels sérieux sont contrôlés par un organisme indépendant." },
        { t: "Le commerce équitable vise une rémunération correcte des producteurs.", v: true },
      ],
    },
    {
      id: "h3", type: "trous", sujet: "Charte", revoir: "charte",
      q: "Complétez.",
      texte: "La charte définit la [[*philosophie|comptabilité|taille]] de l'entreprise, renforce la [[*culture d'entreprise|concurrence|TVA]] et motive les [[*collaborateurs|concurrents|douaniers]].",
    },
    {
      id: "d4", type: "choix", sujet: "But", revoir: "definition",
      q: "Quel est le but d'une association de soins à domicile sans but lucratif ?",
      options: ["Un but idéal (aider les personnes), non lucratif", "Un but lucratif", "Aucun but", "Payer des dividendes"],
      correct: [0],
      explication: "C'est quand même une entreprise : activité organisée, autonome, avec un but.",
    },
    {
      id: "n3", type: "choix", sujet: "Les notions", revoir: "carte",
      q: "Dans quel ordre logique les notions s'enchaînent-elles ?",
      options: [
        "Concept → éthique et valeurs → charte, code de conduite, labels → stratégie et objectifs",
        "Stratégie → concept → labels → éthique",
        "Labels → stratégie → concept → valeurs",
        "L'ordre n'a aucune importance",
      ],
      correct: [0],
      explication: "On part de l'idée (concept), on fixe le comportement (valeurs), on le rend visible (charte, labels), puis on planifie (stratégie, objectifs).",
    },
    {
      id: "t10", type: "choix", sujet: "Financement", revoir: "financement",
      q: "La Poste suisse est une SA dont la Confédération détient toutes les actions. C'est…",
      options: ["une entreprise publique", "une entreprise privée", "une association", "une raison individuelle"],
      correct: [0],
      explication: "Même organisée en SA, elle est financée par l'État et doit fournir un service universel.",
    },
  ],
};
