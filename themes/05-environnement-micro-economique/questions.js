/* Banque de questions — Chapitre 5 : L'environnement micro-économique
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-05-environnement-micro-economique",
  titre: "Chapitre 5 · L'environnement micro-économique",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Le fil rouge des chapitres 4 à 7",
    groupes: "Les groupes d'intérêts",
    attentes: "Qu'attendent-ils de l'entreprise ?",
    autres: "L'État et la société",
    conflits: "Des conflits d'intérêts",
    cas: "Analyser un cas pas à pas",
  },

  questions: [
    /* ============ GROUPES ============ */
    {
      id: "g1", type: "choix", sujet: "Définition", revoir: "groupes",
      q: "Qu'est-ce qu'un groupe d'intérêts (ou partie prenante) ?",
      options: [
        "Un groupe en contact direct avec l'entreprise, qui attend quelque chose d'elle",
        "Une banque qui verse des intérêts",
        "Un parti politique",
        "Un service interne de l'entreprise",
      ],
      correct: [0],
      explication: "Clients, fournisseurs, personnel, fournisseurs de capitaux, concurrents… forment le micro-environnement.",
    },
    {
      id: "g2", type: "tableau", sujet: "Qui est qui ?", revoir: "groupes",
      q: "Pour une boulangerie de Marly, de quel groupe d'intérêts s'agit-il ?",
      colonnes: ["Clients", "Fournisseurs", "Personnel", "Fournisseurs de capitaux", "Concurrents"],
      lignes: [
        { t: "Le moulin qui livre la farine", c: [1] },
        { t: "La banque qui a prêté l'argent du four", c: [3] },
        { t: "L'apprentie boulangère", c: [2] },
        { t: "La boulangerie du village voisin", c: [4] },
        { t: "La famille qui achète le pain du dimanche", c: [0] },
      ],
      explication: "Les propriétaires qui ont investi leur argent sont aussi des fournisseurs de capitaux.",
    },
    {
      id: "g3", type: "vf", sujet: "Micro-environnement", revoir: "groupes",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le micro-environnement est en contact direct avec l'entreprise.", v: true },
        { t: "L'entreprise ne peut avoir aucune influence sur son micro-environnement.", v: false, note: "Elle négocie avec ses fournisseurs, fidélise ses clients, motive son personnel…" },
        { t: "Les syndicats défendent les intérêts du personnel.", v: true },
      ],
    },

    /* ============ ATTENTES ============ */
    {
      id: "t1", type: "tableau", sujet: "Les attentes", revoir: "attentes",
      q: "Quel groupe d'intérêts a cette attente ?",
      colonnes: ["Clients", "Personnel", "Fournisseurs", "Fournisseurs de capitaux", "Concurrents"],
      lignes: [
        { t: "Un rapport qualité/prix convenable", c: [0] },
        { t: "Un salaire convenable et la sécurité de l'emploi", c: [1] },
        { t: "Le paiement des factures dans les délais", c: [2] },
        { t: "La rentabilité des fonds investis", c: [3] },
        { t: "Le respect des règles de concurrence", c: [4] },
        { t: "Le service après-vente", c: [0] },
        { t: "La formation continue et les possibilités de promotion", c: [1] },
      ],
      explication: "Chaque groupe attend quelque chose de différent : c'est la source des conflits d'intérêts.",
    },
    {
      id: "t2", type: "choix", multiple: true, sujet: "Les clients", revoir: "attentes",
      q: "Qu'attendent les clients d'une entreprise ? (plusieurs réponses)",
      options: ["Un bon rapport qualité/prix", "La pérennité de l'entreprise", "Un service après-vente", "Des conseils", "La livraison dans les délais", "Un dividende élevé"],
      correct: [0, 1, 2, 3, 4],
      explication: "Le dividende intéresse les actionnaires (fournisseurs de capitaux). Pérennité : le client veut que l'entreprise existe encore pour la garantie et les pièces de rechange.",
    },
    {
      id: "t3", type: "choix", multiple: true, sujet: "Le personnel", revoir: "attentes",
      q: "Qu'attend le personnel ? (plusieurs réponses)",
      options: ["Un salaire convenable", "Des responsabilités", "La formation continue", "Un climat de travail favorable", "La sécurité de l'emploi", "Des prix de vente bas"],
      correct: [0, 1, 2, 3, 4],
      explication: "Des prix bas, c'est l'attente des clients.",
    },
    {
      id: "t4", type: "tableau", sujet: "Fournisseurs de capitaux", revoir: "attentes",
      q: "Qui sont les fournisseurs de capitaux et qu'attendent-ils ?",
      colonnes: ["Rentabilité (bénéfice, dividende)", "Remboursement du capital et intérêts"],
      lignes: [
        { t: "Les actionnaires d'une SA", c: [0] },
        { t: "La banque qui a accordé un crédit", c: [1] },
        { t: "Le propriétaire d'une entreprise individuelle", c: [0] },
      ],
      explication: "Propriétaires et actionnaires veulent un rendement ; les prêteurs veulent être remboursés.",
    },
    {
      id: "t5", type: "vf", sujet: "Fournisseurs", revoir: "attentes",
      q: "Vrai ou faux ? Les fournisseurs attendent…",
      items: [
        { t: "le paiement dans les délais", v: true },
        { t: "le respect des conditions convenues", v: true },
        { t: "la fidélité de l'entreprise cliente", v: true },
        { t: "une baisse de leurs propres prix", v: false, note: "C'est ce que l'entreprise cliente voudrait, pas le fournisseur." },
      ],
    },
    {
      id: "t6", type: "choix", sujet: "Concurrents", revoir: "attentes",
      q: "Qu'attendent les concurrents d'une entreprise ?",
      options: [
        "Le respect des règles de concurrence (pas de cartel, pas de publicité mensongère) et la liberté d'agir",
        "Qu'elle leur verse des dividendes",
        "Qu'elle paie leurs fournisseurs",
        "Rien du tout",
      ],
      correct: [0],
      explication: "En Suisse, la Commission de la concurrence (COMCO) surveille les accords illicites entre entreprises.",
    },

    /* ============ AUTRES ============ */
    {
      id: "a1", type: "tableau", sujet: "État et société", revoir: "autres",
      q: "Qui a cette attente ?",
      colonnes: ["L'État", "La société (voisins, associations)"],
      lignes: [
        { t: "Le paiement des impôts", c: [0] },
        { t: "Le respect des lois et des normes", c: [0] },
        { t: "Pas de bruit la nuit près des habitations", c: [1] },
        { t: "Le versement des cotisations sociales (AVS)", c: [0] },
        { t: "Le soutien au club de foot du village (sponsoring)", c: [1] },
      ],
      explication: "On ajoute souvent l'État et la société (le public) aux groupes d'intérêts.",
    },

    /* ============ CONFLITS ============ */
    {
      id: "c1", type: "tableau", sujet: "Conflits", revoir: "conflits",
      q: "Ces deux attentes sont-elles en conflit ?",
      colonnes: ["Conflit", "Pas de conflit"],
      lignes: [
        { t: "Clients : prix bas · Personnel : salaires élevés", c: [0] },
        { t: "Actionnaires : forte rentabilité · Personnel : sécurité de l'emploi en période de crise", c: [0] },
        { t: "Clients : bonne qualité · Personnel : formation continue", c: [1] },
        { t: "Entreprise : produire plus · Voisins : moins de pollution", c: [0] },
      ],
      explication: "Un personnel bien formé produit une meilleure qualité : les deux attentes vont dans le même sens.",
    },
    {
      id: "c2", type: "ouverte", sujet: "Conflits", revoir: "conflits",
      q: "Expliquez le conflit entre les clients et le personnel, et proposez une solution.",
      modele: "Les <b>clients</b> veulent des <b>prix bas</b> ; le <b>personnel</b> demande des <b>salaires élevés</b>. Or les salaires sont un coût qui pèse sur les prix. Solutions possibles : gagner en <b>productivité</b> (meilleure organisation, machines), proposer une <b>qualité</b> qui justifie un prix plus élevé, négocier une <b>convention collective</b> (CCT) équilibrée.",
    },
    {
      id: "c3", type: "choix", sujet: "Conflits", revoir: "conflits",
      q: "Une entreprise exportatrice souffre des droits de douane américains : son chiffre d'affaires baisse. Les actionnaires exigent pourtant une rentabilité élevée. Quel conflit apparaît ?",
      options: [
        "Entre les fournisseurs de capitaux et la situation économique (macro-environnement)",
        "Entre les clients et les fournisseurs",
        "Entre deux concurrents",
        "Il n'y a aucun conflit",
      ],
      correct: [0],
      explication: "Pour tenir la rentabilité, l'entreprise risque de réduire ses coûts, parfois au détriment du personnel (chômage partiel, suppression de postes).",
    },
    {
      id: "c4", type: "vf", sujet: "Conflits", revoir: "conflits",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le développement de l'économie peut augmenter la pollution et la pression sur les matières premières.", v: true },
        { t: "Une population très diverse rend plus difficile une approche marketing unique.", v: true, note: "En Suisse : quatre langues, de nombreuses cultures." },
        { t: "Une entreprise peut toujours satisfaire tous les groupes d'intérêts à 100 %.", v: false, note: "Elle doit chercher des compromis." },
      ],
    },
    {
      id: "c5", type: "choix", sujet: "Économie et écologie", revoir: "conflits",
      q: "Le 24 novembre 2024, le peuple suisse a refusé l'élargissement de plusieurs tronçons d'autoroute. Quel conflit cette votation illustre-t-elle ?",
      options: [
        "Économie (moins d'embouteillages pour les entreprises) contre écologie (trafic, terres agricoles, CO₂)",
        "Clients contre fournisseurs",
        "Personnel contre syndicats",
        "Démographie contre technologie",
      ],
      correct: [0],
      explication: "Les entreprises de transport voulaient fluidifier le trafic ; les opposants craignaient plus de trafic et de bétonnage.",
    },

    /* ============ CAS ============ */
    {
      id: "k1", type: "ouverte", sujet: "Cas pas à pas", revoir: "cas",
      q: "Une usine de Romont veut travailler aussi la nuit pour livrer plus vite. Analysez pas à pas : groupes concernés, attentes, conflit, solution.",
      modele: "① <b>Groupes</b> : clients, personnel, voisins (société), actionnaires. ② <b>Attentes</b> : clients → livraison rapide ; actionnaires → plus de chiffre d'affaires ; personnel → horaires supportables, supplément pour le travail de nuit ; voisins → calme. ③ <b>Conflits</b> : clients/actionnaires contre personnel et voisins. ④ <b>Solution</b> : travail de nuit volontaire et mieux payé, isolation phonique, livraisons de nuit limitées.",
    },
    {
      id: "k2", type: "tableau", sujet: "Cas pas à pas", revoir: "cas",
      q: "Une chaîne de supermarchés veut ouvrir le dimanche. Qui est plutôt pour, qui est plutôt contre ?",
      colonnes: ["Plutôt pour", "Plutôt contre"],
      lignes: [
        { t: "Les clients qui travaillent la semaine", c: [0] },
        { t: "Le personnel de vente et son syndicat", c: [1] },
        { t: "Les actionnaires de la chaîne", c: [0] },
        { t: "Les petits commerces de village (concurrents)", c: [1] },
      ],
      explication: "En Suisse, l'ouverture du dimanche est très limitée par la loi sur le travail et les lois cantonales : l'État arbitre ce conflit.",
    },
    {
      id: "k3", type: "choix", sujet: "Cas pas à pas", revoir: "cas",
      q: "Quelle est la première étape pour analyser un cas de conflit d'intérêts ?",
      options: [
        "Identifier les groupes d'intérêts concernés",
        "Proposer tout de suite une solution",
        "Calculer le bénéfice",
        "Choisir le groupe le plus important et ignorer les autres",
      ],
      correct: [0],
      explication: "① Groupes ② Attentes ③ Conflits ④ Compromis possibles.",
    },
    {
      id: "g4", type: "trous", sujet: "Micro-environnement", revoir: "groupes",
      q: "Complétez.",
      texte: "Le micro-environnement regroupe les [[*groupes d'intérêts|lois|technologies]] en contact direct avec l'entreprise. Les banques qui prêtent de l'argent sont des [[*fournisseurs de capitaux|concurrents|clients]].",
    },
    {
      id: "t7", type: "choix", sujet: "Les clients", revoir: "attentes",
      q: "Pourquoi un client qui achète un vélo électrique attend-il la « pérennité de l'entreprise » ?",
      options: [
        "Pour bénéficier de la garantie, des réparations et des pièces de rechange pendant des années",
        "Pour recevoir un dividende",
        "Pour pouvoir y travailler",
        "Pour payer moins d'impôts",
      ],
      correct: [0],
      explication: "Si le fabricant fait faillite, la garantie ne vaut plus grand-chose.",
    },
    {
      id: "t8", type: "ouverte", sujet: "Les attentes", revoir: "attentes",
      q: "Vous êtes apprenti(e) dans une entreprise. Citez trois attentes que vous avez envers elle.",
      modele: "Par exemple : une <b>bonne formation</b> (un formateur disponible, des tâches variées), un <b>salaire</b> correct, un <b>climat de travail</b> favorable, la possibilité d'être <b>engagé(e)</b> après l'apprentissage (sécurité de l'emploi), des <b>responsabilités</b> qui augmentent.",
    },
    {
      id: "a2", type: "choix", sujet: "État", revoir: "autres",
      q: "Qu'attend la commune où une entreprise s'installe ?",
      options: [
        "Des emplois, des impôts et le respect des règles (construction, bruit, environnement)",
        "Uniquement des prix bas",
        "Des dividendes",
        "Que l'entreprise n'engage personne",
      ],
      correct: [0],
      explication: "C'est pourquoi les communes et les cantons cherchent à attirer des entreprises.",
    },
    {
      id: "c6", type: "tableau", sujet: "Conflits", revoir: "conflits",
      q: "Quel est le conflit ?",
      colonnes: ["Économie / écologie", "Clients / personnel", "Capitaux / situation économique", "Démographie / socio-culturel"],
      lignes: [
        { t: "Une nouvelle zone industrielle sur des terres agricoles", c: [0] },
        { t: "Les vendeurs demandent une hausse de salaire, les clients refusent une hausse des prix", c: [1] },
        { t: "La crise fait baisser les ventes, les actionnaires veulent le même dividende", c: [2] },
        { t: "Une publicité doit parler à des clients de langues et de cultures très différentes", c: [3] },
      ],
      explication: "Les deux premiers conflits du cours viennent du macro-environnement (ch. 4) ; les autres, des groupes d'intérêts.",
    },
    {
      id: "g5", type: "choix", sujet: "Groupes", revoir: "groupes",
      q: "Une entreprise de transport fribourgeoise achète ses bus à un constructeur. Pour elle, ce constructeur est…",
      options: ["un fournisseur", "un client", "un concurrent", "un fournisseur de capitaux"],
      correct: [0],
      explication: "Il lui livre des biens (les bus) qu'elle paie.",
    },
    {
      id: "c7", type: "ouverte", sujet: "Économie et écologie", revoir: "conflits",
      q: "Donnez un exemple suisse du conflit entre économie et écologie et expliquez les deux points de vue.",
      modele: "Par exemple l'<b>agrandissement d'une autoroute</b> ou d'un <b>aéroport</b>, ou une nouvelle <b>zone industrielle</b>. Point de vue <b>économique</b> : moins d'embouteillages, des emplois, des entreprises plus efficaces. Point de vue <b>écologique</b> : plus de trafic et de CO₂, des terres agricoles et des paysages perdus, du bruit.",
    },
    {
      id: "t9", type: "vf", sujet: "Les attentes", revoir: "attentes",
      q: "Vrai ou faux ?",
      items: [
        { t: "La banque qui a prêté de l'argent attend le remboursement du capital et le paiement des intérêts.", v: true },
        { t: "Les actionnaires attendent avant tout un rapport qualité/prix convenable.", v: false, note: "Ils attendent la rentabilité de leur investissement." },
        { t: "Le personnel peut attendre des possibilités de promotion.", v: true },
      ],
    },
    {
      id: "k4", type: "choix", sujet: "Cas pas à pas", revoir: "cas",
      q: "Une entreprise remplace une partie de son personnel par des caisses automatiques. Quels groupes d'intérêts sont en conflit ?",
      options: [
        "Les fournisseurs de capitaux (coûts plus bas) et le personnel (sécurité de l'emploi)",
        "Les fournisseurs et les concurrents",
        "L'État et les fournisseurs",
        "Aucun",
      ],
      correct: [0],
      explication: "Les clients peuvent être partagés : plus rapide pour certains, moins de contact humain pour d'autres.",
    },
    {
      id: "c8", type: "trous", sujet: "Conflits", revoir: "conflits",
      q: "Complétez.",
      texte: "Les clients veulent des [[*prix bas|salaires élevés|dividendes]] ; les salariés et les syndicats demandent des [[*salaires élevés|prix bas|impôts bas]]. Les fournisseurs de capitaux exigent une [[*rentabilité élevée|livraison rapide|formation continue]].",
    },
    {
      id: "a3", type: "vf", sujet: "Société", revoir: "autres",
      q: "Vrai ou faux ?",
      items: [
        { t: "Des associations de protection de l'environnement peuvent influencer une entreprise (campagnes, recours).", v: true },
        { t: "La société (le public) ne fait jamais partie des groupes d'intérêts.", v: false },
      ],
    },
    {
      id: "k5", type: "ouverte", sujet: "Cas pas à pas", revoir: "cas",
      q: "Une PME exportatrice doit économiser à cause du franc fort. Elle hésite entre baisser les salaires et introduire le chômage partiel. Analysez pas à pas.",
      modele: "① <b>Groupes</b> : personnel, actionnaires, clients étrangers, État (assurance chômage). ② <b>Attentes</b> : personnel → salaire et emploi ; actionnaires → rentabilité ; clients → prix stables. ③ <b>Conflit</b> : capitaux contre personnel, à cause d'un facteur macro (le franc). ④ <b>Compromis</b> : le <b>chômage partiel</b> (RHT) garde les emplois, l'assurance chômage paie une partie des salaires des heures perdues ; l'entreprise cherche aussi d'autres économies.",
    },
    {
      id: "g6", type: "choix", sujet: "Groupes", revoir: "groupes",
      q: "Que signifie « Je vous écoute ! » dans le schéma du micro-environnement ?",
      options: [
        "L'entreprise doit écouter les attentes de chaque groupe d'intérêts",
        "Les clients écoutent la publicité",
        "Le personnel écoute la direction",
        "Rien de particulier",
      ],
      correct: [0],
      explication: "Une entreprise qui ignore ses groupes d'intérêts perd des clients, du personnel ou des investisseurs.",
    },
    {
      id: "t10", type: "tableau", sujet: "Les attentes", revoir: "attentes",
      q: "Quel groupe ?",
      colonnes: ["Clients", "Personnel", "Fournisseurs", "Capitaux", "Concurrents"],
      lignes: [
        { t: "Livraison dans les délais", c: [0] },
        { t: "Remboursement du capital", c: [3] },
        { t: "Fidélité", c: [2] },
        { t: "Liberté d'agir", c: [4] },
        { t: "Responsabilités", c: [1] },
      ],
      explication: "Attention : « livraison dans les délais » est une attente du client ; « paiement dans les délais », celle du fournisseur.",
    },
    {
      id: "c9", type: "choix", sujet: "Conflits", revoir: "conflits",
      q: "Pourquoi la diversité de la population suisse rend-elle le marketing plus difficile ?",
      options: [
        "Parce qu'il faut adapter les messages à plusieurs langues, cultures et habitudes de consommation",
        "Parce que les clients étrangers n'achètent rien",
        "Parce que la loi interdit la publicité en plusieurs langues",
        "Ce n'est pas plus difficile",
      ],
      correct: [0],
      explication: "C'est un conflit entre le domaine démographique (immigration, quatre langues) et le domaine socio-culturel (goûts différents).",
    },
    {
      id: "k6", type: "choix", sujet: "Cas pas à pas", revoir: "cas",
      q: "Une entreprise paie systématiquement ses fournisseurs avec trois mois de retard pour garder des liquidités. Quel risque court-elle ?",
      options: [
        "Perdre la confiance de ses fournisseurs : moins bonnes conditions, livraisons retardées, voire rupture",
        "Aucun risque",
        "Payer moins d'impôts",
        "Attirer de nouveaux clients",
      ],
      correct: [0],
      explication: "Les fournisseurs attendent le paiement dans les délais et le respect des conditions.",
    },
    {
      id: "a4", type: "choix", sujet: "État", revoir: "autres",
      q: "Dans le conflit sur l'ouverture des magasins le dimanche, quel rôle joue l'État ?",
      options: ["Il arbitre en fixant des règles (lois sur le travail et sur les heures d'ouverture)", "Il est le principal client", "Il est un concurrent", "Aucun rôle"],
      correct: [0],
      explication: "L'État fixe le cadre dans lequel les groupes d'intérêts négocient.",
    },
    {
      id: "g7", type: "vf", sujet: "Macro et micro", revoir: "groupes",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un concurrent fait partie du micro-environnement.", v: true },
        { t: "Le taux de chômage fait partie du micro-environnement.", v: false, note: "C'est un facteur économique du macro-environnement (ch. 4)." },
        { t: "Un syndicat fait partie du micro-environnement.", v: true },
      ],
    },
    {
      id: "c10", type: "ouverte", sujet: "Conflits", revoir: "conflits",
      q: "Pourquoi dit-on que l'entreprise doit chercher des compromis entre ses groupes d'intérêts ?",
      modele: "Les attentes sont souvent <b>contradictoires</b> (prix bas contre salaires élevés, rentabilité contre emploi). Si l'entreprise favorise un seul groupe, elle perd le soutien des autres : départ du personnel, perte de clients, retrait des investisseurs. Elle cherche donc un <b>équilibre</b> qui lui permet de durer.",
    },
    {
      id: "k7", type: "tableau", sujet: "Cas pas à pas", revoir: "cas",
      q: "Une usine de Romont veut travailler la nuit. Quelle attente correspond à quel groupe ?",
      colonnes: ["Clients", "Personnel", "Voisins", "Actionnaires"],
      lignes: [
        { t: "Être livrés plus vite", c: [0] },
        { t: "Un supplément de salaire et des horaires supportables", c: [1] },
        { t: "Dormir au calme", c: [2] },
        { t: "Augmenter le chiffre d'affaires", c: [3] },
      ],
      explication: "C'est l'étape ② de l'analyse : les attentes de chaque groupe.",
    },
    {
      id: "g8", type: "choix", sujet: "Groupes", revoir: "groupes",
      q: "Le propriétaire d'une entreprise individuelle (un menuisier indépendant) appartient à quel groupe d'intérêts de sa propre entreprise ?",
      options: ["Fournisseurs de capitaux", "Concurrents", "Fournisseurs", "Clients"],
      correct: [0],
      explication: "Il a investi son argent dans l'entreprise et en attend un bénéfice.",
    },
    {
      id: "t11", type: "trous", sujet: "Les attentes", revoir: "attentes",
      q: "Complétez.",
      texte: "Les clients attendent la [[*livraison|paiement|rentabilité]] dans les délais ; les fournisseurs attendent le [[*paiement|livraison|dividende]] dans les délais.",
    },
  ],
};
