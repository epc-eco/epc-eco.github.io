/* Banque de questions — Chapitre 4 : L'environnement macro-économique
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-04-environnement-macro-economique",
  titre: "Chapitre 4 · L'environnement macro-économique",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Le fil rouge des chapitres 4 à 7",
    economie: "Qu'est-ce que l'économie ?",
    niveaux: "Trois niveaux d'économie",
    agents: "Les agents économiques",
    environnement: "L'environnement de l'entreprise",
    politique: "Le domaine politico-légal",
    economique: "Le domaine économique",
    ecologique: "Le domaine écologique",
    socio: "Les domaines socio-culturel et démographique",
    technologique: "Le domaine technologique",
    synthese: "Une entreprise dans son environnement",
  },

  questions: [
    /* ============ ÉCONOMIE ============ */
    {
      id: "e1", type: "choix", sujet: "Définition", revoir: "economie",
      q: "Que signifie le mot « économie » à l'origine (en grec) ?",
      options: ["L'art d'administrer la maison", "L'art de gagner de l'argent", "La science des banques", "Le commerce entre pays"],
      correct: [0],
      explication: "Oikos = la maison, nomos = la règle. Aujourd'hui, l'économie étudie les interactions entre les acteurs d'un pays, d'une région ou du monde.",
    },
    {
      id: "e2", type: "choix", multiple: true, sujet: "Définition", revoir: "economie",
      q: "Quelles disciplines regroupe le cours d'économie et droit ? (plusieurs réponses)",
      options: ["L'économie politique", "L'économie d'entreprise", "Le droit", "La gestion financière", "La géographie physique"],
      correct: [0, 1, 2, 3],
      explication: "Comprendre l'économie, c'est aussi pouvoir prendre de bonnes décisions, comme consommateur, employé ou citoyen.",
    },

    /* ============ NIVEAUX ============ */
    {
      id: "n1", type: "tableau", sujet: "Trois niveaux", revoir: "niveaux",
      q: "À quel niveau d'économie appartient chaque sujet ?",
      colonnes: ["Micro-économie", "Macro-économie", "Économie internationale"],
      lignes: [
        { t: "Une boulangerie de Bulle fixe le prix de sa tresse", c: [0] },
        { t: "Le taux de chômage en Suisse", c: [1] },
        { t: "Les droits de douane américains sur les montres suisses", c: [2] },
        { t: "Un ménage établit son budget", c: [0] },
        { t: "L'inflation en Suisse", c: [1] },
        { t: "Les accords de libre-échange de la Suisse", c: [2] },
      ],
      explication: "Micro : une entreprise, un ménage. Macro : l'économie d'un pays entier. International : les échanges entre pays.",
    },
    {
      id: "n2", type: "trous", sujet: "Trois niveaux", revoir: "niveaux",
      q: "Complétez.",
      texte: "La [[*micro-économie|macro-économie|mondialisation]] étudie les décisions d'une entreprise ou d'un ménage. La [[*macro-économie|micro-économie|comptabilité]] étudie l'économie d'un pays dans son ensemble.",
    },

    /* ============ AGENTS ============ */
    {
      id: "a1", type: "tableau", sujet: "Agents économiques", revoir: "agents",
      q: "Quel agent économique ?",
      colonnes: ["Ménage", "Entreprise", "État", "Banque", "Reste du monde"],
      lignes: [
        { t: "La famille Rossier, de Marly", c: [0] },
        { t: "La Banque cantonale de Fribourg", c: [3] },
        { t: "Une menuiserie de Romont", c: [1] },
        { t: "La commune de Villars-sur-Glâne", c: [2] },
        { t: "Un client allemand qui achète du fromage suisse", c: [4] },
      ],
      explication: "Ménages, entreprises, État, banques et reste du monde : les agents du circuit économique (ch. 40).",
    },
    {
      id: "a2", type: "vf", sujet: "Agents économiques", revoir: "agents",
      q: "Vrai ou faux ?",
      items: [
        { t: "Les ménages offrent leur travail aux entreprises et consomment.", v: true },
        { t: "L'État prélève des impôts et fournit des prestations publiques.", v: true },
        { t: "Les banques ne jouent aucun rôle dans l'économie.", v: false, note: "Elles récoltent l'épargne et accordent des crédits." },
        { t: "Le « reste du monde » regroupe les agents à l'étranger avec qui la Suisse échange.", v: true },
      ],
    },

    /* ============ ENVIRONNEMENT ============ */
    {
      id: "m1", type: "choix", sujet: "Macro ou micro ?", revoir: "environnement",
      q: "Quelle est la différence entre macro- et micro-environnement ?",
      options: [
        "Le macro-environnement regroupe les grandes forces générales (économie, lois, climat…) ; le micro-environnement, les groupes en contact direct avec l'entreprise (clients, fournisseurs…)",
        "Le macro-environnement concerne les grandes entreprises, le micro-environnement les petites",
        "Il n'y a pas de différence",
        "Le micro-environnement est à l'étranger",
      ],
      correct: [0],
      explication: "L'entreprise ne peut guère influencer le macro-environnement ; elle est en relation directe avec son micro-environnement (ch. 5). Il y a des influences mutuelles.",
    },
    {
      id: "m2", type: "tableau", sujet: "Les domaines", revoir: "environnement",
      q: "Dans quel domaine du macro-environnement ?",
      colonnes: ["Politico-légal", "Économique", "Écologique", "Socio-culturel", "Technologique"],
      lignes: [
        { t: "Une nouvelle loi sur la protection des données", c: [0] },
        { t: "La hausse du taux de chômage", c: [1] },
        { t: "Un hiver sans neige dans les Préalpes", c: [2] },
        { t: "La mode des vêtements de seconde main", c: [3] },
        { t: "L'intelligence artificielle dans les bureaux", c: [4] },
        { t: "Les subventions à l'agriculture", c: [0] },
        { t: "Le cours de l'euro", c: [1] },
      ],
      explication: "On ajoute souvent un 6e domaine, démographique (âge, natalité, immigration), parfois rattaché au socio-culturel.",
    },

    /* ============ POLITICO-LÉGAL ============ */
    {
      id: "p1", type: "choix", multiple: true, sujet: "Politico-légal", revoir: "politique",
      q: "Quels facteurs appartiennent au domaine politico-légal ? (plusieurs réponses)",
      options: ["La stabilité politique", "La fiscalité", "Les normes et les lois", "Les monopoles d'État", "Le taux de natalité", "Le cours du dollar"],
      correct: [0, 1, 2, 3],
      explication: "Natalité : démographique. Cours du dollar : économique.",
    },
    {
      id: "p2", type: "vf", sujet: "Politico-légal", revoir: "politique",
      q: "Vrai ou faux ?",
      items: [
        { t: "La Poste a encore le monopole des lettres jusqu'à 50 grammes.", v: true, note: "C'est un monopole d'État résiduel." },
        { t: "La stabilité politique de la Suisse est un atout pour les entreprises.", v: true },
        { t: "Les entreprises ne sont jamais concernées par les votations populaires.", v: false, note: "Une votation peut changer les impôts, les normes, l'accès aux marchés…" },
      ],
    },

    /* ============ ÉCONOMIQUE ============ */
    {
      id: "c1", type: "tableau", sujet: "Économique", revoir: "economique",
      q: "Quel effet pour une entreprise suisse qui exporte des machines ?",
      colonnes: ["Plutôt favorable", "Plutôt défavorable"],
      lignes: [
        { t: "Le franc se renforce face à l'euro", c: [1] },
        { t: "Les droits de douane américains baissent", c: [0] },
        { t: "La conjoncture mondiale ralentit", c: [1] },
        { t: "Les taux d'intérêt restent bas pour financer une nouvelle usine", c: [0] },
      ],
      explication: "Un franc fort rend les produits suisses plus chers à l'étranger. Des taux bas rendent les crédits moins chers.",
    },
    {
      id: "c2", type: "choix", sujet: "Taux de change", revoir: "economique",
      q: "1 euro vaut environ 0,92 franc. Une montre coûte 920 francs en Suisse. Combien un client allemand paie-t-il (sans taxes) ?",
      options: ["Environ 1000 euros", "Environ 846 euros", "920 euros", "Environ 500 euros"],
      correct: [0],
      explication: "920 ÷ 0,92 = 1000 euros. Si le franc se renforce encore (1 € = 0,85 fr.), la même montre coûte 1082 euros : elle devient moins compétitive.",
    },
    {
      id: "c3", type: "trous", sujet: "Économique", revoir: "economique",
      q: "Complétez.",
      texte: "La [[*conjoncture|natalité|mode]] désigne la situation économique du moment. Quand le chômage augmente, les ménages [[*consomment moins|consomment plus|ne changent rien]]. Un taux d'intérêt bas rend les [[*crédits moins chers|crédits plus chers|impôts plus bas]].",
    },

    /* ============ ÉCOLOGIQUE ============ */
    {
      id: "g1", type: "choix", multiple: true, sujet: "Écologique", revoir: "ecologique",
      q: "Quels facteurs font partie du domaine écologique ? (plusieurs réponses)",
      options: ["Les ressources naturelles disponibles", "La pollution", "La météo et le climat", "La consommation d'énergie", "Le retraitement des déchets", "Le niveau d'éducation"],
      correct: [0, 1, 2, 3, 4],
      explication: "Le niveau d'éducation appartient au domaine socio-culturel.",
    },
    {
      id: "g2", type: "ouverte", sujet: "Écologique", revoir: "ecologique",
      q: "Une petite station de ski des Préalpes fribourgeoises connaît plusieurs hivers sans neige. Expliquez l'influence de l'environnement écologique et ce que l'entreprise peut faire.",
      modele: "Le <b>réchauffement climatique</b> (domaine écologique) réduit l'enneigement : moins de skieurs, moins de chiffre d'affaires. L'entreprise peut <b>s'adapter</b> : canons à neige (coûteux en énergie et en eau), activités <b>quatre saisons</b> (randonnée, VTT, luge d'été), événements, ou fermeture de certaines installations.",
    },

    /* ============ SOCIO-CULTUREL ET DÉMOGRAPHIQUE ============ */
    {
      id: "s1", type: "tableau", sujet: "Socio-culturel ou démographique ?", revoir: "socio",
      q: "Socio-culturel ou démographique ?",
      colonnes: ["Socio-culturel", "Démographique"],
      lignes: [
        { t: "Le vieillissement de la population", c: [1] },
        { t: "La mode des produits végétariens", c: [0] },
        { t: "Le taux de natalité", c: [1] },
        { t: "Le télétravail comme style de vie", c: [0] },
        { t: "L'immigration", c: [1] },
        { t: "Les nouvelles valeurs écologiques et éthiques", c: [0] },
      ],
      explication: "Socio-culturel : goûts, modes, valeurs, styles de vie, éducation. Démographique : âge, natalité, immigration.",
    },
    {
      id: "s2", type: "vf", sujet: "Démographique", revoir: "socio",
      q: "Vrai ou faux ?",
      items: [
        { t: "En 2025, pour la première fois, la Suisse comptait plus de personnes de 65 ans ou plus que de jeunes de moins de 20 ans.", v: true },
        { t: "La fécondité en Suisse est au-dessus du seuil de remplacement des générations (2,1 enfants par femme).", v: false, note: "Elle est nettement en dessous, autour de 1,3." },
        { t: "Le vieillissement crée des débouchés pour les entreprises (soins, loisirs des seniors) mais aussi un manque de main-d'œuvre.", v: true },
      ],
    },
    {
      id: "s3", type: "ouverte", sujet: "Démographique", revoir: "socio",
      q: "Le vieillissement de la population suisse : citez une chance et un risque pour une entreprise.",
      modele: "<b>Chance</b> : de nouveaux clients (soins à domicile, appareils auditifs, voyages et loisirs pour seniors, logements adaptés). <b>Risque</b> : beaucoup de départs à la retraite et moins de jeunes, donc une <b>pénurie de main-d'œuvre</b> qualifiée (apprentis, spécialistes).",
    },

    /* ============ TECHNOLOGIQUE ============ */
    {
      id: "t1", type: "choix", multiple: true, sujet: "Technologique", revoir: "technologique",
      q: "Quels exemples appartiennent au domaine technologique ? (plusieurs réponses)",
      options: ["Un robot de soudure dans une usine", "Une IA qui répond aux clients", "Un brevet déposé pour un nouveau médicament", "La hausse du prix du pétrole", "Le paiement mobile (TWINT)"],
      correct: [0, 1, 2, 4],
      explication: "Techniques de production, technologie des produits, brevets. Le prix du pétrole est un facteur économique.",
    },
    {
      id: "t2", type: "vf", sujet: "Technologique", revoir: "technologique",
      q: "Vrai ou faux ?",
      items: [
        { t: "Rapportée à sa population, la Suisse est l'un des pays qui déposent le plus de demandes de brevets en Europe.", v: true },
        { t: "Une nouvelle technologie ne peut qu'aider une entreprise, jamais la menacer.", v: false, note: "Elle peut rendre ses produits obsolètes (appareils photo face aux smartphones)." },
      ],
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "y1", type: "tableau", sujet: "Synthèse", revoir: "synthese",
      q: "Une chocolaterie fribourgeoise : dans quel domaine se trouve chaque fait ?",
      colonnes: ["Politico-légal", "Économique", "Écologique", "Socio-culturel", "Technologique"],
      lignes: [
        { t: "Des récoltes de cacao ruinées par la sécheresse en Afrique de l'Ouest", c: [2] },
        { t: "Les droits de douane à l'exportation vers les États-Unis", c: [1] },
        { t: "Les clients demandent du chocolat sans sucre ajouté", c: [3] },
        { t: "Une nouvelle norme d'étiquetage des allergènes", c: [0] },
        { t: "Une machine qui imprime des chocolats personnalisés", c: [4] },
      ],
      explication: "Un même événement peut toucher plusieurs domaines : la sécheresse (écologique) fait aussi grimper le prix du cacao (économique).",
    },
    {
      id: "y2", type: "ouverte", sujet: "Synthèse", revoir: "synthese",
      q: "Pourquoi une entreprise doit-elle observer son macro-environnement, alors qu'elle ne peut pas le changer ?",
      modele: "Elle ne peut pas changer la conjoncture, les lois ou le climat, mais elle doit <b>anticiper</b> et <b>s'adapter</b> : saisir les <b>opportunités</b> (nouveaux besoins, nouvelles technologies) et se protéger des <b>menaces</b> (franc fort, nouvelles normes, pénurie de main-d'œuvre). Sinon, des concurrents mieux préparés prendront sa place.",
    },
    {
      id: "c5", type: "tableau", sujet: "Économique", revoir: "economique",
      q: "Quel facteur économique est décrit ?",
      colonnes: ["Conjoncture", "Évolution des prix", "Taux de chômage", "Taux de change", "Taux d'intérêt"],
      lignes: [
        { t: "La BNS fixe son taux directeur à 0 %", c: [4] },
        { t: "Le prix du panier de la ménagère augmente de 1,5 % en un an", c: [1] },
        { t: "3 % de la population active est inscrite au chômage", c: [2] },
        { t: "1 euro vaut 0,92 franc", c: [3] },
        { t: "L'économie suisse ralentit", c: [0] },
      ],
      explication: "Ces facteurs seront approfondis en 3e année (ch. 43 et 46).",
    },
    {
      id: "c6", type: "choix", sujet: "Mondialisation", revoir: "economique",
      q: "Depuis juillet 2026, les exportations suisses vers les États-Unis sont soumises à un droit de douane global de 12,5 %. De quel facteur s'agit-il ?",
      options: ["La mondialisation (commerce international)", "La natalité", "Les modes et tendances", "Le retraitement des déchets"],
      correct: [0],
      explication: "C'est un facteur économique qui vient du niveau international (ch. 49).",
    },
    {
      id: "p3", type: "choix", sujet: "Politico-légal", revoir: "politique",
      q: "Une commune fribourgeoise introduit une taxe au sac plus élevée. Quel domaine du macro-environnement d'un restaurant est concerné ?",
      options: ["Politico-légal (une taxe décidée par l'autorité), avec un lien écologique", "Technologique", "Démographique", "Aucun"],
      correct: [0],
      explication: "La taxe est une décision politique ; son but est écologique (réduire les déchets).",
    },
    {
      id: "g3", type: "vf", sujet: "Écologique", revoir: "ecologique",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le prix du cacao a atteint des records en 2024, en partie à cause des mauvaises récoltes.", v: true },
        { t: "Le domaine écologique ne concerne que les entreprises agricoles.", v: false, note: "Énergie, déchets, climat : toutes les entreprises sont concernées." },
      ],
    },
    {
      id: "s4", type: "choix", sujet: "Socio-culturel", revoir: "socio",
      q: "De plus en plus de jeunes achètent leurs habits de seconde main sur des plateformes en ligne. Quel domaine du macro-environnement d'un magasin de vêtements est concerné ?",
      options: ["Socio-culturel (modes, nouvelles valeurs)", "Démographique", "Politico-légal", "Économique uniquement"],
      correct: [0],
      explication: "Ce sont de nouvelles valeurs (écologie, prix) et un style de vie. Le domaine technologique (plateformes en ligne) est aussi en jeu.",
    },
    {
      id: "t3", type: "ouverte", sujet: "Technologique", revoir: "technologique",
      q: "L'intelligence artificielle se répand dans les bureaux. Donnez une opportunité et une menace pour une fiduciaire (bureau comptable) fribourgeoise.",
      modele: "<b>Opportunité</b> : automatiser la saisie des factures et gagner du temps pour conseiller les clients. <b>Menace</b> : des logiciels bon marché permettent aux clients de faire eux-mêmes leur comptabilité ; il faut <b>former</b> le personnel et <b>adapter</b> les services.",
    },
    {
      id: "a3", type: "choix", sujet: "Agents économiques", revoir: "agents",
      q: "Quel agent économique accorde un crédit hypothécaire à un ménage ?",
      options: ["Une banque", "L'État", "Le reste du monde", "Une autre famille"],
      correct: [0],
      explication: "La banque collecte l'épargne et la prête aux ménages et aux entreprises.",
    },
    {
      id: "m3", type: "vf", sujet: "Environnement", revoir: "environnement",
      q: "Vrai ou faux ?",
      items: [
        { t: "Une PME peut facilement modifier le taux de change du franc.", v: false, note: "C'est un facteur du macro-environnement : elle doit s'y adapter." },
        { t: "Les clients et les fournisseurs font partie du micro-environnement.", v: true },
        { t: "Le macro-environnement touche toutes les entreprises d'un pays, mais pas toutes de la même façon.", v: true },
      ],
    },
    {
      id: "p4", type: "tableau", sujet: "Politico-légal", revoir: "politique",
      q: "Monopole d'État, subvention ou libéralisation ?",
      colonnes: ["Monopole d'État", "Subvention", "Libéralisation"],
      lignes: [
        { t: "La Confédération verse des paiements directs aux agriculteurs", c: [1] },
        { t: "Seule La Poste peut distribuer les lettres de moins de 50 grammes", c: [0] },
        { t: "Les télécommunications ont été ouvertes à la concurrence (Swisscom, Sunrise, Salt…)", c: [2] },
      ],
      explication: "Ces décisions politiques changent les règles du jeu pour les entreprises.",
    },
    {
      id: "s5", type: "trous", sujet: "Démographique", revoir: "socio",
      q: "Complétez.",
      texte: "La population suisse a dépassé [[*9 millions|5 millions|20 millions]] d'habitants, surtout grâce à l'[[*immigration|émigration|natalité élevée]]. Comme les naissances sont peu nombreuses, la population [[*vieillit|rajeunit|reste identique]].",
    },
    {
      id: "y4", type: "choix", sujet: "Synthèse", revoir: "synthese",
      q: "Le même événement peut toucher plusieurs domaines. Une vague de chaleur en été touche par exemple…",
      options: [
        "l'écologique (climat), l'économique (récoltes, prix) et le socio-culturel (habitudes de loisirs)",
        "seulement le technologique",
        "seulement le politico-légal",
        "aucun domaine",
      ],
      correct: [0],
      explication: "Les domaines sont liés : on analyse donc l'environnement dans son ensemble.",
    },
    {
      id: "e3", type: "vf", sujet: "Définition", revoir: "economie",
      q: "Vrai ou faux ?",
      items: [
        { t: "Comprendre l'économie aide à prendre de meilleures décisions personnelles (budget, épargne, emploi).", v: true },
        { t: "L'économie n'étudie que les grandes entreprises cotées en bourse.", v: false },
      ],
    },
    {
      id: "t4", type: "choix", sujet: "Technologique", revoir: "technologique",
      q: "À quoi sert un brevet pour une entreprise ?",
      options: [
        "À protéger son invention : pendant un temps limité, les autres ne peuvent pas la copier sans autorisation",
        "À payer moins d'impôts",
        "À exporter sans droits de douane",
        "À engager des apprentis",
      ],
      correct: [0],
      explication: "En Suisse, un brevet protège une invention pendant 20 ans au maximum.",
    },
    {
      id: "c7", type: "ouverte", sujet: "Économique", revoir: "economique",
      q: "Le franc suisse se renforce face à l'euro. Expliquez l'effet pour un hôtel de Gruyères et pour un garage qui importe des voitures d'Allemagne.",
      modele: "<b>Hôtel</b> : pour les touristes européens, la Suisse devient <b>plus chère</b> ; ils viennent moins → effet défavorable. <b>Garage</b> : il paie ses voitures en euros ; avec un franc fort, elles lui coûtent <b>moins cher</b> en francs → effet favorable (il peut baisser ses prix ou augmenter sa marge).",
    },
  ],
};
