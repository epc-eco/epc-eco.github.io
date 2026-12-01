/* Banque de questions — Chapitre 7 : L'entreprise et l'organisation
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-07-entreprise-et-organisation",
  titre: "Chapitre 7 · L'entreprise et l'organisation",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Le fil rouge des chapitres 4 à 7",
    but: "Le but de l'organisation",
    optimale: "L'organisation optimale",
    formes: "Deux formes d'organisation",
    structure: "Mettre en place une structure",
    organigramme: "L'organigramme et les liens",
    fonctions: "Les principales fonctions",
    direction: "La direction",
    "autres-fonctions": "Les autres fonctions",
    fonctionnelle: "La structure fonctionnelle",
    divisionnelle: "Les structures divisionnelles",
    matricielle: "La structure matricielle",
    profit: "Les centres de profit",
    postes: "Décrire les postes",
    diagramme: "Le diagramme de fonctions",
  },

  questions: [
    /* ============ BUT, OPTIMALE ============ */
    {
      id: "b1", type: "trous", sujet: "Le but", revoir: "but",
      q: "Complétez.",
      texte: "L'organisation doit permettre aux [[*collaborateurs|clients|concurrents]] d'effectuer des [[*tâches|vacances|achats privés]] grâce aux ressources et aux informations fournies, de façon la plus [[*rationnelle|lente|compliquée]] possible.",
    },
    {
      id: "o1", type: "tableau", sujet: "Sous- ou surorganisation ?", revoir: "optimale",
      q: "Symptôme de sous-organisation ou de surorganisation ?",
      colonnes: ["Sous-organisation", "Surorganisation"],
      lignes: [
        { t: "Personne ne sait qui doit rappeler le client", c: [0] },
        { t: "« Je ne suis pas payé pour ça »", c: [1] },
        { t: "Deux personnes font la même commande sans le savoir (redondance)", c: [0] },
        { t: "Il faut trois signatures pour acheter un crayon", c: [1] },
        { t: "Des clients perdus faute de suivi", c: [0] },
        { t: "Plus personne ne prend d'initiative", c: [1] },
      ],
      explication: "Les deux extrêmes causent du stress. L'organisation optimale se trouve entre les deux.",
    },
    {
      id: "o2", type: "tableau", sujet: "Avoir une organisation", revoir: "optimale",
      q: "Avantage ou inconvénient d'une organisation bien définie ?",
      colonnes: ["Avantage", "Inconvénient"],
      lignes: [
        { t: "Chacun sait ce qu'il a à faire", c: [0] },
        { t: "Les imprévus sont difficiles à traiter (qui ? comment ?)", c: [1] },
        { t: "Moins de temps perdu à organiser le travail", c: [0] },
        { t: "Peut étouffer les initiatives individuelles", c: [1] },
        { t: "Facilite l'intégration des nouveaux collaborateurs", c: [0] },
        { t: "Ne stimule pas la recherche de nouvelles méthodes", c: [1] },
      ],
      explication: "L'organisation est utile, à condition de rester souple.",
    },

    /* ============ FORMES ============ */
    {
      id: "f1", type: "tableau", sujet: "Deux formes", revoir: "formes",
      q: "Organisation structurelle ou procédurale ?",
      colonnes: ["Structurelle (qui fait quoi ?)", "Procédurale (comment ?)"],
      lignes: [
        { t: "L'organigramme", c: [0] },
        { t: "La marche à suivre pour traiter une réclamation", c: [1] },
        { t: "La description de poste", c: [0] },
        { t: "Le cahier des charges", c: [0] },
        { t: "Les étapes pour monter un vélo", c: [1] },
        { t: "Le diagramme de fonctions", c: [0] },
      ],
      explication: "Structurelle : organigrammes, descriptions de postes, diagrammes de fonctions, cahiers des charges. Procédurale : processus et procédures.",
    },

    /* ============ STRUCTURE ============ */
    {
      id: "m1", type: "tableau", sujet: "Mettre en place", revoir: "structure",
      q: "Remettez les étapes dans l'ordre.",
      colonnes: ["1re", "2e", "3e"],
      lignes: [
        { t: "Regrouper les tâches", c: [1] },
        { t: "Mettre en place la structure", c: [2] },
        { t: "Définir les tâches", c: [0] },
      ],
      explication: "On liste d'abord toutes les tâches, on les regroupe en fonctions, puis on dessine la structure.",
    },
    {
      id: "m2", type: "tableau", sujet: "Regrouper les tâches", revoir: "structure",
      q: "Sarine Cycles : dans quelle fonction regrouper ces tâches ?",
      colonnes: ["Production", "Commerce", "Finance", "Personnel"],
      lignes: [
        { t: "Assembler les vélos", c: [0] },
        { t: "Établir le budget", c: [2] },
        { t: "Vendre en ligne", c: [1] },
        { t: "Engager un apprenti", c: [3] },
        { t: "Tenir la comptabilité", c: [2] },
        { t: "Gérer le magasin", c: [1] },
      ],
      explication: "C'est l'étape 2 : regrouper les tâches.",
    },

    /* ============ ORGANIGRAMME ============ */
    {
      id: "g1", type: "choix", multiple: true, sujet: "L'organigramme", revoir: "organigramme",
      q: "Qu'indique un organigramme ? (plusieurs réponses)",
      options: ["Les services ou départements", "Les postes", "Les liens entre les postes", "Le salaire de chacun", "Les horaires d'ouverture"],
      correct: [0, 1, 2],
      explication: "C'est une représentation graphique de la structure de l'entreprise.",
    },
    {
      id: "g2", type: "tableau", sujet: "Trois types de liens", revoir: "organigramme",
      q: "Quel type de lien ?",
      colonnes: ["Direction (subordination)", "Conseil (staff)", "Collaboration"],
      lignes: [
        { t: "La cheffe d'atelier donne des ordres aux monteurs", c: [0] },
        { t: "Le juriste conseille la direction, mais ne commande personne", c: [1] },
        { t: "Le responsable des ventes et celui de la production coordonnent les délais", c: [2] },
      ],
      explication: "Direction : trait plein vertical. Conseil : un poste d'état-major greffé sur le côté du tronc. Collaboration : trait pointillé entre deux postes de même niveau.",
    },
    {
      id: "g3", type: "choix", sujet: "Staff and line", revoir: "organigramme",
      q: "Qu'est-ce qui distingue l'organisation « staff and line » de l'organisation hiérarchique (linéaire) ?",
      options: [
        "Elle ajoute des postes d'état-major (staff) qui conseillent la direction sans pouvoir de commandement",
        "Elle supprime la direction",
        "Chaque employé a deux chefs",
        "Il n'y a plus d'organigramme",
      ],
      correct: [0],
      explication: "Dans l'organisation linéaire, chacun a un seul chef et il n'y a que des liens de direction.",
    },
    {
      id: "g4", type: "vf", sujet: "Dessiner un organigramme", revoir: "organigramme",
      q: "Vrai ou faux ? Dans un organigramme bien dessiné…",
      items: [
        { t: "le lien de direction part du bas du supérieur et arrive par le haut du subordonné.", v: true },
        { t: "les postes de même niveau hiérarchique sont à la même hauteur.", v: true },
        { t: "on peut relier un subordonné en partant du côté de la case de son chef.", v: false, note: "Seul le poste d'état-major (staff) se greffe sur le côté du tronc vertical." },
      ],
    },

    /* ============ FONCTIONS ============ */
    {
      id: "n1", type: "tableau", sujet: "Les fonctions", revoir: "autres-fonctions",
      q: "Quelle fonction s'occupe de cette tâche ?",
      colonnes: ["Finance", "Production", "Commerciale", "Ressources humaines", "Logistique"],
      lignes: [
        { t: "Trouver des fonds pour une nouvelle machine", c: [0] },
        { t: "Produire dans les délais, à la qualité souhaitée", c: [1] },
        { t: "Réaliser une étude de marché", c: [2] },
        { t: "Organiser la formation des apprentis", c: [3] },
        { t: "Gérer les stocks de batteries", c: [4] },
        { t: "Choisir les fournisseurs", c: [2] },
        { t: "Calculer les salaires et les vacances", c: [3] },
      ],
      explication: "La fonction commerciale regroupe les achats, les ventes et le marketing.",
    },
    {
      id: "n2", type: "choix", multiple: true, sujet: "La finance", revoir: "autres-fonctions",
      q: "Quelles sont les tâches de la fonction finance ? (plusieurs réponses)",
      options: ["Trouver des fonds", "Maîtriser les coûts", "Gérer les risques", "Assurer la solvabilité", "Assurer la rentabilité des fonds", "Monter les vélos"],
      correct: [0, 1, 2, 3, 4],
      explication: "Solvabilité : pouvoir payer ses dettes à temps.",
    },
    {
      id: "n3", type: "tableau", sujet: "La direction", revoir: "direction",
      q: "Remettez le cycle de direction dans l'ordre (à partir de la stratégie et des objectifs).",
      colonnes: ["1", "2", "3", "4", "5"],
      lignes: [
        { t: "Décider", c: [0] },
        { t: "Planifier", c: [1] },
        { t: "Contrôler", c: [4] },
        { t: "Organiser", c: [2] },
        { t: "Réaliser", c: [3] },
      ],
      explication: "Décider → planifier → organiser → réaliser → contrôler, puis on revient à la stratégie et aux objectifs.",
    },
    {
      id: "n4", type: "choix", sujet: "La direction dans les SA", revoir: "direction",
      q: "Dans une SA, quel organe est au sommet de l'organigramme ?",
      options: ["L'assemblée générale des actionnaires", "La direction générale", "Le conseil d'administration", "Le responsable RH"],
      correct: [0],
      explication: "L'assemblée générale élit le conseil d'administration, qui nomme la direction générale (ch. 39).",
    },
    {
      id: "n5", type: "vf", sujet: "La communication", revoir: "autres-fonctions",
      q: "Vrai ou faux ?",
      items: [
        { t: "La communication interne sert à informer, motiver, développer la culture d'entreprise et favoriser le dialogue.", v: true },
        { t: "La communication externe soigne l'image de l'entreprise auprès de ses partenaires (ch. 5).", v: true },
        { t: "Un journal interne est un outil de communication externe.", v: false, note: "Il s'adresse au personnel : communication interne." },
      ],
    },
    {
      id: "n6", type: "tableau", sujet: "Les fonctions", revoir: "autres-fonctions",
      q: "Quelle fonction ?",
      colonnes: ["Marketing", "Administration", "Logistique", "Achats"],
      lignes: [
        { t: "Rédiger le procès-verbal d'une séance", c: [1] },
        { t: "Organiser les livraisons aux clients", c: [2] },
        { t: "Négocier les délais avec un fournisseur de cadres de vélo", c: [3] },
        { t: "Lancer une campagne de publicité", c: [0] },
        { t: "Accueillir les visiteurs à la réception", c: [1] },
        { t: "Assurer la maintenance des machines", c: [2] },
      ],
      explication: "Le marketing concerne toute l'entreprise : besoins des clients, études de marché, publicité, service après-vente.",
    },
    {
      id: "n7", type: "choix", sujet: "La production", revoir: "autres-fonctions",
      q: "Sarine Cycles hésite : fabriquer elle-même les cadres ou les acheter à un spécialiste. Quelle question de la production se pose ?",
      options: ["Comment produire ? (soi-même ou sous-traiter)", "Où vendre ?", "Combien payer les actionnaires ?", "Quel label choisir ?"],
      correct: [0],
      explication: "La production se demande comment (soi-même, sous-traiter, en série, sur mesure) et où produire.",
    },
    {
      id: "n8", type: "choix", multiple: true, sujet: "Les achats", revoir: "autres-fonctions",
      q: "Quelles contraintes la fonction achat doit-elle respecter ? (plusieurs réponses)",
      options: ["Les coûts", "Les délais", "La qualité", "La couleur préférée du directeur"],
      correct: [0, 1, 2],
      explication: "Elle choisit les fournisseurs et entretient les relations avec eux.",
    },

    /* ============ STRUCTURES ============ */
    {
      id: "s1", type: "tableau", sujet: "Les structures", revoir: "divisionnelle",
      q: "Quelle structure ?",
      colonnes: ["Fonctionnelle", "Divisionnelle", "Matricielle"],
      lignes: [
        { t: "Sous la direction : Production, Ventes, Finances, RH", c: [0] },
        { t: "Sous la direction : Vélos urbains, VTT, Vélos cargo ; chacun a ses services", c: [1] },
        { t: "Chaque collaborateur a deux chefs : un chef de fonction et un chef de produit", c: [2] },
        { t: "Sous la direction : Suisse romande, Suisse alémanique, Europe", c: [1] },
      ],
      explication: "Divisionnelle par produits, par marchés ou par régions.",
    },
    {
      id: "s2", type: "tableau", sujet: "Divisionnelle", revoir: "divisionnelle",
      q: "Divisionnelle par produits, par marchés ou par régions ?",
      colonnes: ["Produits", "Marchés", "Régions"],
      lignes: [
        { t: "Particuliers · entreprises de livraison · collectivités", c: [1] },
        { t: "Vélos urbains · VTT électriques · vélos cargo", c: [0] },
        { t: "Suisse romande · Suisse alémanique · Europe", c: [2] },
      ],
      explication: "Chaque division a ses propres services (ventes, fabrication, administration, RH).",
    },
    {
      id: "s3", type: "tableau", sujet: "Avantages", revoir: "matricielle",
      q: "Avantage ou inconvénient de la structure matricielle ?",
      colonnes: ["Avantage", "Inconvénient"],
      lignes: [
        { t: "Les spécialistes d'une fonction travaillent pour tous les produits", c: [0] },
        { t: "Deux chefs peuvent donner des ordres contradictoires", c: [1] },
        { t: "Les décisions demandent plus de coordination", c: [1] },
        { t: "Chaque produit a un responsable qui le suit de bout en bout", c: [0] },
      ],
      explication: "La matrice est souple mais exige beaucoup de communication.",
    },
    {
      id: "s4", type: "vf", sujet: "Fonctionnelle", revoir: "fonctionnelle",
      q: "Vrai ou faux ?",
      items: [
        { t: "La structure fonctionnelle regroupe les tâches par fonction (production, ventes…).", v: true },
        { t: "Elle convient bien à une PME avec une gamme de produits peu variée.", v: true },
        { t: "Dans une structure fonctionnelle, chaque produit a sa propre comptabilité séparée.", v: false, note: "C'est plutôt le cas dans une structure divisionnelle." },
      ],
    },
    {
      id: "p1", type: "choix", multiple: true, sujet: "Centres de profit", revoir: "profit",
      q: "Qu'est-ce qui caractérise un centre de profit ? (plusieurs réponses)",
      options: ["Une unité autonome", "Un budget propre", "Une direction indépendante", "Des objectifs libres, dans un cadre fixé par la direction", "Aucun objectif de bénéfice"],
      correct: [0, 1, 2, 3],
      explication: "Exemple : l'atelier de réparation de Sarine Cycles, qui doit dégager son propre bénéfice.",
    },

    /* ============ POSTES ============ */
    {
      id: "d1", type: "tableau", sujet: "Les documents", revoir: "postes",
      q: "Description de poste, cahier des charges ou profil des exigences ?",
      colonnes: ["Description de poste", "Cahier des charges", "Profil des exigences"],
      lignes: [
        { t: "Le nom du poste, le titulaire, la classe de salaire, la place dans la hiérarchie", c: [0] },
        { t: "Les responsabilités et les activités principales, en détail", c: [1] },
        { t: "Les compétences requises : CFC, langues, permis de conduire", c: [2] },
      ],
      explication: "Le profil des exigences se tire du cahier des charges. Parfois, les trois sont réunis dans la description de poste.",
    },
    {
      id: "d2", type: "choix", multiple: true, sujet: "Description de poste", revoir: "postes",
      q: "Que comprend une description de poste ? (plusieurs réponses)",
      options: ["La dénomination du poste (nom, titulaire, classe de salaire)", "La place dans la hiérarchie", "Les tâches", "Les rendements exigés", "Les numéros de téléphone des clients"],
      correct: [0, 1, 2, 3],
      explication: "Le profil des exigences peut aussi en faire partie.",
    },
    {
      id: "d3", type: "ouverte", sujet: "Profil des exigences", revoir: "postes",
      q: "Rédigez un court profil des exigences pour un poste de vendeur ou vendeuse au magasin Sarine Cycles de Bulle.",
      modele: "Par exemple : <b>CFC</b> de gestionnaire du commerce de détail (ou de mécanicien·ne en cycles) ; bonnes <b>connaissances des vélos électriques</b> ; <b>français</b>, allemand un atout ; aisance dans le <b>contact client</b> ; disponibilité le samedi ; permis de conduire B pour les livraisons.",
    },

    /* ============ DIAGRAMME ============ */
    {
      id: "h1", type: "tableau", sujet: "Diagramme de fonctions", revoir: "diagramme",
      q: "Que signifie chaque lettre du diagramme de fonctions ?",
      colonnes: ["P", "D", "E", "I", "C", "V"],
      lignes: [
        { t: "Décision", c: [1] },
        { t: "Exécution", c: [2] },
        { t: "Planification", c: [0] },
        { t: "Vérification, contrôle", c: [5] },
        { t: "Est informé", c: [3] },
        { t: "Conseil, collaboration", c: [4] },
      ],
      explication: "Le diagramme croise les tâches (quoi ?) et les postes (qui ?) ; la lettre dit comment chacun intervient.",
    },
    {
      id: "h2", type: "choix", sujet: "Diagramme de fonctions", revoir: "diagramme",
      q: "Dans le diagramme de fonctions de Sarine Cycles, la ligne « Commander les batteries » montre : responsable des achats = D et E, responsable de production = C, comptable = I. Qui décide ?",
      options: ["Le responsable des achats", "Le responsable de production", "Le comptable", "Personne"],
      correct: [0],
      explication: "D = décision. Le responsable de production conseille (C), le comptable est informé (I).",
    },
    {
      id: "h3", type: "choix", sujet: "Diagramme de fonctions", revoir: "diagramme",
      q: "Quel avantage le diagramme de fonctions apporte-t-il par rapport à l'organigramme ?",
      options: [
        "Il montre, tâche par tâche, qui planifie, décide, exécute, contrôle ou est informé",
        "Il remplace la comptabilité",
        "Il fixe les salaires",
        "Il n'apporte rien",
      ],
      correct: [0],
      explication: "L'organigramme montre les liens entre les postes ; le diagramme répartit les compétences pour chaque tâche.",
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "y1", type: "ouverte", sujet: "Synthèse", revoir: "divisionnelle",
      q: "Sarine Cycles grandit et lance une ligne de vélos pour enfants. Faut-il passer d'une structure fonctionnelle à une structure divisionnelle par produits ? Donnez un avantage et un inconvénient.",
      modele: "<b>Avantage</b> : chaque gamme (urbains, VTT, cargo, enfants) a son responsable et ses propres services ; elle réagit vite aux besoins de ses clients, et on voit le résultat de chaque produit. <b>Inconvénient</b> : des services en double (chaque division a ses ventes, son administration), donc des coûts plus élevés et des spécialistes dispersés.",
    },
    {
      id: "y2", type: "choix", sujet: "Synthèse", revoir: "structure",
      q: "Pourquoi l'organisation (ch. 7) vient-elle après le concept et la stratégie (ch. 6) ?",
      options: [
        "Parce que la structure doit servir la stratégie : on s'organise pour atteindre ses objectifs",
        "Parce que l'organisation est moins importante",
        "Parce que la loi l'impose",
        "Il n'y a aucun lien",
      ],
      correct: [0],
      explication: "Exemple : la stratégie « vélo cargo en Suisse romande » peut justifier une division « vélos cargo ».",
    },
    {
      id: "g5", type: "trous", sujet: "L'organigramme", revoir: "organigramme",
      q: "Complétez.",
      texte: "L'organigramme est une représentation [[*graphique|orale|comptable]] de la structure de l'entreprise. Un poste d'[[*état-major|atelier|apprentissage]] conseille sans commander : on parle de lien de [[*conseil (staff)|subordination|collaboration]].",
    },
    {
      id: "n9", type: "vf", sujet: "Ressources humaines", revoir: "autres-fonctions",
      q: "Vrai ou faux ? Les ressources humaines s'occupent…",
      items: [
        { t: "de l'embauche et de la formation", v: true },
        { t: "des salaires, des vacances et des absences", v: true },
        { t: "de la retraite et de la motivation", v: true },
        { t: "de la fabrication des vélos", v: false },
      ],
    },
    {
      id: "o3", type: "choix", sujet: "L'organisation optimale", revoir: "optimale",
      q: "Un collaborateur répond « Je ne suis pas payé pour ça » quand on lui demande de dépanner un collègue. De quel problème est-ce le signe ?",
      options: ["De surorganisation (cloisonnement des tâches)", "De sous-organisation", "D'une organisation optimale", "D'un problème de comptabilité"],
      correct: [0],
      explication: "Quand tout est trop strictement découpé, chacun s'enferme dans ses tâches.",
    },
    {
      id: "s5", type: "choix", sujet: "Divisionnelle", revoir: "divisionnelle",
      q: "Dans l'organigramme divisionnel, les services (ventes, fabrication…) sont empilés sous chaque division. Que montre ce dessin ?",
      options: [
        "Chaque division dispose de ses propres services, qui dépendent du chef de division",
        "Les services dépendent directement des clients",
        "Les services n'ont pas de chef",
        "Les divisions sont des concurrents",
      ],
      correct: [0],
      explication: "C'est pour cela qu'on retrouve « Ventes » ou « RH » trois fois : une fois par division.",
    },
    {
      id: "n10", type: "choix", sujet: "La direction dans les SA", revoir: "direction",
      q: "Qui nomme la direction générale d'une SA ?",
      options: ["Le conseil d'administration", "L'assemblée générale directement", "Le personnel", "Les clients"],
      correct: [0],
      explication: "L'assemblée générale élit le conseil d'administration et l'organe de révision ; le conseil d'administration nomme la direction (ch. 39).",
    },
    {
      id: "m3", type: "ouverte", sujet: "Mettre en place", revoir: "structure",
      q: "Un food-truck engage ses deux premiers employés. Décrivez pas à pas comment mettre en place une structure.",
      modele: "① <b>Définir les tâches</b> : acheter les produits, cuisiner, servir, encaisser, nettoyer, tenir les comptes, faire de la publicité. ② <b>Regrouper</b> : cuisine (achats, cuisine, nettoyage), service (vente, encaissement), gestion (comptes, publicité). ③ <b>Mettre en place la structure</b> : le propriétaire dirige et garde la gestion ; un employé en cuisine, un au service → petit organigramme fonctionnel.",
    },
    {
      id: "f2", type: "choix", sujet: "Deux formes", revoir: "formes",
      q: "L'organisation procédurale répond à quelle question ?",
      options: ["Comment ? (processus, procédures)", "Qui fait quoi ?", "Combien ça coûte ?", "Où vendre ?"],
      correct: [0],
      explication: "L'organisation structurelle répond à « Qui fait quoi ? ».",
    },
    {
      id: "p2", type: "choix", sujet: "Centres de profit", revoir: "profit",
      q: "L'atelier de réparation de Sarine Cycles devient un centre de profit. Qu'est-ce qui change pour son chef ?",
      options: [
        "Il gère son propre budget et doit dégager un bénéfice, dans le cadre fixé par la direction",
        "Il n'a plus aucun objectif",
        "Il ne dépend plus du tout de l'entreprise",
        "Il doit fabriquer des vélos",
      ],
      correct: [0],
      explication: "Plus d'autonomie, mais aussi plus de responsabilité.",
    },
  ],
};
