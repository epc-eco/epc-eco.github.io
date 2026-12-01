/* Banque de questions — Chapitre 17 : Sources du droit et procédure législative
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections").
   Demande de l'enseignant : pas de question sur les étapes du processus législatif (schéma informatif). */

window.THEME = {
  id: "eco-17-sources-du-droit",
  titre: "Chapitre 17 · Sources du droit et procédure législative",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel du chapitre 10",
    hierarchie: "La hiérarchie du droit",
    sources: "Les sources complémentaires",
    "art1": "Quand la loi ne dit rien",
    civiques: "Les droits civiques",
    initiative: "L'initiative populaire",
    "double-majorite": "La double majorité",
    referendum: "Les référendums",
    comparaison: "Initiative ou référendum ?",
    processus: "Qui peut lancer une loi ?",
  },

  questions: [
    /* ============ 1. HIÉRARCHIE ============ */
    {
      id: "h1", type: "choix", sujet: "Hiérarchie du droit", revoir: "hierarchie",
      q: "Quel texte est la <b>base</b> de tout le droit suisse ?",
      options: ["La Constitution fédérale", "Le Code civil", "Une ordonnance du Conseil fédéral", "Le règlement communal"],
      correct: [0],
      explication: "La Constitution fixe les droits et devoirs du citoyen ainsi que les institutions et les tâches de l'État. Les lois et les ordonnances doivent la respecter.",
    },
    {
      id: "h2", type: "tableau", sujet: "Hiérarchie du droit", revoir: "hierarchie",
      q: "À quel niveau de la hiérarchie se trouve chaque texte ?",
      colonnes: ["Droit international", "Constitution", "Loi", "Ordonnance"],
      lignes: [
        { t: "Convention européenne des droits de l'homme", c: [0] },
        { t: "Constitution fédérale (Cst.)", c: [1] },
        { t: "Code civil (CC)", c: [2] },
        { t: "Loi sur la circulation routière (LCR)", c: [2] },
        { t: "Ordonnance sur les règles de la circulation routière (OCR)", c: [3] },
      ],
      explication: "Une règle doit toujours respecter les règles placées au-dessus d'elle. L'ordonnance donne les détails pratiques de la loi (p. ex. les limites de vitesse).",
    },
    {
      id: "h3", type: "vf", sujet: "Hiérarchie du droit", revoir: "hierarchie",
      q: "Vrai ou faux ?",
      items: [
        { t: "Une ordonnance peut contredire une loi si le Conseil fédéral le décide.", v: false, note: "Une règle inférieure doit toujours respecter la règle supérieure." },
        { t: "Les lois fédérales sont adoptées par le Parlement.", v: true },
        { t: "Les ordonnances fédérales sont en général adoptées par le Conseil fédéral.", v: true, note: "Elles précisent comment appliquer une loi." },
        { t: "Une loi fédérale urgente peut rester en vigueur sans limite de temps.", v: false, note: "Le droit d'urgence est limité dans le temps." },
      ],
    },
    {
      id: "h4", type: "trous", sujet: "Hiérarchie du droit", revoir: "hierarchie",
      q: "Complétez.",
      texte: "L'ordonnance permet d'[[*appliquer|abroger|voter]] la loi. La loi fédérale urgente est du droit d'urgence, d'une durée [[*limitée|illimitée|de 50 ans]]. Tout en haut de la pyramide se trouve le droit [[*international|communal|cantonal]].",
    },
    {
      id: "h5", type: "choix", multiple: true, sujet: "La Constitution", revoir: "hierarchie",
      q: "Que contient la Constitution fédérale ? (plusieurs réponses)",
      options: [
        "Les droits et devoirs du citoyen",
        "Les institutions de l'État (Parlement, Conseil fédéral, Tribunal fédéral)",
        "Les tâches de l'État (qui fait quoi)",
        "Toutes les limites de vitesse sur les routes suisses",
        "Le règlement de votre école",
      ],
      correct: [0, 1, 2],
      explication: "Les limites de vitesse sont dans une ordonnance (OCR), le règlement de l'école est un règlement cantonal ou communal.",
    },
    {
      id: "h6", type: "ouverte", sujet: "L'ordonnance", revoir: "hierarchie",
      q: "Pourquoi a-t-on besoin d'ordonnances en plus des lois ?",
      modele: "La loi fixe les <b>principes</b> ; elle ne peut pas tout prévoir. L'ordonnance donne les <b>détails pratiques</b> pour <b>appliquer la loi</b> (p. ex. la LCR fixe les règles générales, l'ordonnance fixe les limites de vitesse). Elle peut aussi être <b>modifiée plus vite</b>, car elle est adoptée par le gouvernement et non par le Parlement.",
    },
    {
      id: "h7", type: "choix", sujet: "Hiérarchie du droit", revoir: "hierarchie",
      q: "Une ordonnance du Conseil fédéral contredit une loi fédérale. Que se passe-t-il ?",
      options: [
        "La loi l'emporte : l'ordonnance ne doit pas être appliquée sur ce point",
        "L'ordonnance l'emporte, car elle est plus récente",
        "Le peuple doit voter pour choisir",
        "Les deux s'appliquent en même temps",
      ],
      correct: [0],
      explication: "La règle supérieure (la loi) l'emporte toujours sur la règle inférieure (l'ordonnance).",
    },

    /* ============ 2. SOURCES COMPLÉMENTAIRES ============ */
    {
      id: "j1", type: "tableau", sujet: "Sources complémentaires", revoir: "sources",
      q: "De quelle source complémentaire s'agit-il ?",
      colonnes: ["Jurisprudence", "Coutume", "Doctrine"],
      lignes: [
        { t: "Le juge s'inspire d'une décision rendue par le Tribunal fédéral dans un cas semblable.", c: [0] },
        { t: "Dans une vallée, un usage reconnu depuis des générations fixe la date de montée à l'alpage.", c: [1] },
        { t: "Un avocat cite le commentaire d'un professeur de droit sur un article du CO.", c: [2] },
        { t: "Un livre de droit explique comment interpréter un article de la Constitution.", c: [2] },
        { t: "Les tribunaux ont toujours jugé de la même manière un type de litige.", c: [0] },
      ],
      explication: "Jurisprudence = décisions des tribunaux · coutume = usage ancien et reconnu, non écrit · doctrine = avis des spécialistes du droit.",
    },
    {
      id: "j2", type: "choix", sujet: "Jurisprudence", revoir: "sources",
      q: "Qu'est-ce que la <b>jurisprudence</b> ?",
      options: [
        "L'ensemble des décisions déjà rendues par les tribunaux",
        "Les opinions des professeurs de droit",
        "Les usages anciens et non écrits",
        "Les lois votées par le Parlement",
      ],
      correct: [0],
      explication: "Les arrêts du Tribunal fédéral, en particulier, guident les autres tribunaux pour des cas semblables.",
    },
    {
      id: "j3", type: "choix", sujet: "Coutume", revoir: "sources",
      q: "Quand un usage devient-il une <b>coutume</b> au sens du droit ?",
      options: [
        "Quand il est ancien, répété et reconnu par tous comme obligatoire",
        "Dès qu'une personne le pratique une fois",
        "Quand il est écrit dans la Constitution",
        "Quand un professeur le décrit dans un livre",
      ],
      correct: [0],
      explication: "La coutume n'est écrite nulle part : c'est sa pratique longue et générale qui lui donne de la force.",
    },
    {
      id: "j4", type: "vf", sujet: "Sources complémentaires", revoir: "sources",
      q: "Vrai ou faux ?",
      items: [
        { t: "La doctrine, ce sont les avis des spécialistes du droit.", v: true },
        { t: "Une coutume doit être écrite pour être valable.", v: false, note: "Au contraire : la coutume est une règle non écrite." },
        { t: "La jurisprudence est créée par les tribunaux.", v: true },
        { t: "Les sources complémentaires passent avant la loi.", v: false, note: "Elles complètent la loi quand celle-ci ne répond pas clairement." },
      ],
    },
    {
      id: "j5", type: "choix", sujet: "Art. 1 CC", revoir: "art1",
      q: "Selon l'art. 1 du Code civil, que fait le juge si la loi ne prévoit rien pour un cas ?",
      options: [
        "Il applique la coutume ; à défaut, il décide comme s'il était lui-même le législateur",
        "Il refuse de juger l'affaire",
        "Il renvoie l'affaire au Parlement",
        "Il tire au sort",
      ],
      correct: [0],
      explication: "Le juge ne peut pas refuser de juger. Il s'inspire alors de la doctrine et de la jurisprudence.",
    },
    {
      id: "j6", type: "trous", sujet: "Sources complémentaires", revoir: "sources",
      q: "Complétez.",
      texte: "La [[*jurisprudence|doctrine|coutume]] regroupe les décisions des tribunaux. La [[*doctrine|jurisprudence|coutume]] regroupe les avis des spécialistes. La [[*coutume|doctrine|jurisprudence]] est un usage ancien, non écrit.",
    },

    /* ============ 3. DROITS CIVIQUES ============ */
    {
      id: "d1", type: "tableau", sujet: "Droits civiques", revoir: "civiques",
      q: "Quel droit civique utilise-t-on ?",
      colonnes: ["Vote", "Élection", "Éligibilité"],
      lignes: [
        { t: "Vous glissez un bulletin « oui » dans l'urne lors d'une votation.", c: [0] },
        { t: "Vous choisissez vos députés au Grand Conseil.", c: [1] },
        { t: "Marc se présente comme candidat au Conseil communal.", c: [2] },
        { t: "Vous choisissez les deux conseillers aux États de votre canton.", c: [1] },
      ],
      explication: "Voter = se prononcer sur un objet (oui/non). Élire = choisir des personnes. Être éligible = pouvoir être soi-même élu.",
    },
    {
      id: "d2", type: "tableau", sujet: "Droits civiques", revoir: "civiques",
      q: "Quel droit civique utilise-t-on ?",
      colonnes: ["Initiative", "Référendum", "Pétition"],
      lignes: [
        { t: "Lucie signe une liste pour que le peuple vote sur une nouvelle loi fédérale.", c: [1] },
        { t: "Un comité récolte des signatures pour inscrire un nouvel article dans la Constitution.", c: [0] },
        { t: "Une classe envoie une lettre signée au Conseil communal pour demander un passage piéton.", c: [2] },
      ],
      explication: "Initiative : proposer une modification de la Constitution. Référendum : demander un vote sur une loi déjà adoptée. Pétition : adresser une demande écrite aux autorités.",
    },
    {
      id: "d3", type: "choix", sujet: "Pétition", revoir: "civiques",
      q: "Qui peut signer une <b>pétition</b> ?",
      options: ["Tout le monde, même les mineurs et les étrangers", "Seulement les citoyens suisses majeurs", "Seulement les membres du Parlement", "Seulement les personnes domiciliées dans la commune"],
      correct: [0],
      explication: "La pétition n'est pas réservée aux citoyens ayant le droit de vote. Les autorités doivent en prendre connaissance, mais ne sont pas obligées de lui donner suite.",
    },
    {
      id: "d4", type: "vf", sujet: "Droits civiques", revoir: "civiques",
      q: "Vrai ou faux ?",
      items: [
        { t: "Au niveau fédéral, on peut voter dès 18 ans.", v: true },
        { t: "Les étrangers peuvent voter lors des votations fédérales.", v: false, note: "Les droits politiques fédéraux sont réservés aux citoyens suisses. Dans le canton de Fribourg, les étrangers établis depuis au moins 5 ans peuvent toutefois voter au niveau communal." },
        { t: "Une pétition oblige les autorités à faire ce qui est demandé.", v: false, note: "Elles doivent seulement en prendre connaissance." },
        { t: "Le droit d'éligibilité permet d'être élu.", v: true },
      ],
    },
    {
      id: "d5", type: "choix", sujet: "Droits civiques", revoir: "civiques",
      q: "Quelle est la différence entre <b>voter</b> et <b>élire</b> ?",
      options: [
        "Voter = se prononcer sur un objet (oui ou non) ; élire = choisir des personnes",
        "Voter = choisir des personnes ; élire = se prononcer sur une loi",
        "Il n'y a aucune différence",
        "Voter se fait au niveau communal, élire au niveau fédéral",
      ],
      correct: [0],
      explication: "On vote sur une loi ou une initiative ; on élit le Conseil national, le Grand Conseil, le Conseil communal…",
    },

    /* ============ 4. INITIATIVE ============ */
    {
      id: "i1", type: "trous", sujet: "Initiative populaire", revoir: "initiative",
      q: "Complétez.",
      texte: "Une initiative populaire fédérale doit réunir [[*100 000|50 000|10 000]] signatures en [[*18 mois|100 jours|5 ans]]. Elle permet au peuple de modifier [[*la Constitution|une ordonnance|un jugement]].",
    },
    {
      id: "i2", type: "choix", sujet: "Contre-projet", revoir: "initiative",
      q: "Qui peut opposer un <b>contre-projet</b> à une initiative populaire ?",
      options: ["Le Parlement", "Le Tribunal fédéral", "Les cantons seuls", "Le comité d'initiative"],
      correct: [0],
      explication: "Le Parlement peut proposer sa propre version, souvent plus modérée. Le peuple vote alors sur les deux textes.",
    },
    {
      id: "i3", type: "choix", sujet: "Double majorité", revoir: "double-majorite",
      q: "Que signifie la <b>double majorité</b> ?",
      options: [
        "Il faut la majorité du peuple ET la majorité des cantons",
        "Il faut voter deux fois",
        "Il faut la majorité du Conseil national et du Conseil des États",
        "Il faut deux tiers des votants",
      ],
      correct: [0],
      explication: "Le « oui » doit l'emporter dans l'ensemble de la Suisse (peuple) et dans la majorité des 23 voix cantonales (cantons).",
    },
    {
      id: "i4", type: "tableau", sujet: "Accepté ou refusé ?", revoir: "double-majorite",
      q: "Le texte est-il accepté ? (23 voix cantonales)",
      colonnes: ["Accepté", "Refusé"],
      lignes: [
        { t: "Initiative : 52 % de oui · 10 voix cantonales oui", c: [1] },
        { t: "Initiative : 48 % de oui · 14 voix cantonales oui", c: [1] },
        { t: "Modification de la Constitution : 55 % de oui · 17 voix cantonales oui", c: [0] },
        { t: "Référendum facultatif sur une loi : 51 % de oui · 8 voix cantonales oui", c: [0] },
      ],
      explication: "Initiative et référendum obligatoire : double majorité (peuple et au moins 12 voix cantonales sur 23). Référendum facultatif : la majorité du peuple suffit.",
    },
    {
      id: "i5", type: "choix", sujet: "Double majorité", revoir: "double-majorite",
      q: "Combien de voix cantonales faut-il au minimum pour obtenir la majorité des cantons ?",
      options: ["12 sur 23", "13 sur 26", "14 sur 26", "23 sur 23"],
      correct: [0],
      explication: "20 cantons comptent pour une voix, les 6 anciens demi-cantons pour une demi-voix : 23 voix en tout. À 11,5 contre 11,5, le texte est refusé.",
    },
    {
      id: "i6", type: "ouverte", sujet: "Double majorité", revoir: "double-majorite",
      q: "Pourquoi exige-t-on aussi la majorité des <b>cantons</b> pour modifier la Constitution ?",
      modele: "Pour protéger les <b>petits cantons</b> : sans cette règle, les grands cantons très peuplés (Zurich, Berne, Vaud…) pourraient imposer seuls un changement de la Constitution. C'est une conséquence du <b>fédéralisme</b> (ch. 10).",
    },

    /* ============ 5. RÉFÉRENDUMS ============ */
    {
      id: "f1", type: "trous", sujet: "Référendum facultatif", revoir: "referendum",
      q: "Complétez.",
      texte: "Pour un référendum facultatif, il faut [[*50 000|100 000|5000]] signatures en [[*100 jours|18 mois|1 an]]. Le texte est accepté à la majorité [[*du peuple seul|du peuple et des cantons|des cantons seuls]].",
    },
    {
      id: "f2", type: "tableau", sujet: "Obligatoire ou facultatif ?", revoir: "referendum",
      q: "Référendum obligatoire ou facultatif ?",
      colonnes: ["Obligatoire", "Facultatif"],
      lignes: [
        { t: "Le Parlement modifie un article de la Constitution.", c: [0] },
        { t: "Le Parlement adopte une nouvelle loi sur l'énergie.", c: [1] },
        { t: "La Suisse veut adhérer à une organisation supranationale.", c: [0] },
        { t: "Le Parlement modifie le Code civil.", c: [1] },
      ],
      explication: "Obligatoire : toute modification de la Constitution et l'adhésion à une organisation supranationale. Facultatif : les lois et certains traités internationaux, si 50 000 citoyens le demandent.",
    },
    {
      id: "f3", type: "vf", sujet: "Référendums", revoir: "referendum",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le référendum obligatoire nécessite la récolte de 50 000 signatures.", v: false, note: "Il est automatique : aucune signature n'est nécessaire." },
        { t: "Si personne ne demande le référendum contre une loi, elle entre en vigueur sans votation.", v: true },
        { t: "Le référendum permet au peuple de contrôler une décision du Parlement.", v: true },
      ],
    },
    {
      id: "f4", type: "choix", sujet: "Référendums", revoir: "comparaison",
      q: "On dit souvent que l'initiative est un <b>moteur</b> et le référendum un <b>frein</b>. Pourquoi ?",
      options: [
        "L'initiative propose du nouveau ; le référendum permet de bloquer une décision du Parlement",
        "L'initiative est plus rapide que le référendum",
        "Le référendum est réservé aux automobilistes",
        "L'initiative ne passe jamais",
      ],
      correct: [0],
      explication: "Avec l'initiative, le peuple pousse le droit en avant. Avec le référendum, il peut dire non à ce que le Parlement a décidé.",
    },
    {
      id: "f5", type: "tableau", sujet: "Quel instrument ?", revoir: "comparaison",
      q: "Quel instrument correspond à chaque cas ?",
      colonnes: ["Initiative", "Réf. obligatoire", "Réf. facultatif"],
      lignes: [
        { t: "Un groupe veut inscrire dans la Constitution un congé parental de 6 mois.", c: [0] },
        { t: "Le Parlement modifie la Constitution : le peuple vote automatiquement.", c: [1] },
        { t: "Une association s'oppose à une loi votée par le Parlement.", c: [2] },
      ],
      explication: "Initiative : le peuple propose. Référendum obligatoire : vote automatique. Référendum facultatif : le peuple demande un vote sur une loi.",
    },
    {
      id: "f6", type: "ouverte", sujet: "Initiative ou référendum ?", revoir: "comparaison",
      q: "En une ou deux phrases, expliquez la différence entre une initiative populaire et un référendum.",
      modele: "Avec l'<b>initiative</b>, le peuple <b>propose lui-même</b> une modification de la Constitution. Avec le <b>référendum</b>, il se prononce sur une décision <b>déjà prise par le Parlement</b> : il peut l'accepter ou la refuser.",
    },

    /* ============ 6. QUI PEUT LANCER UNE LOI ============ */
    {
      id: "k1", type: "choix", multiple: true, sujet: "Qui peut lancer une loi ?", revoir: "processus",
      q: "Qui peut faire en sorte qu'une loi soit créée ? (plusieurs réponses)",
      options: [
        "Le peuple, par l'initiative populaire",
        "Le Parlement",
        "Le gouvernement (Conseil fédéral)",
        "Les associations : partis, groupes d'intérêts, lobbys",
        "Le Tribunal fédéral",
      ],
      correct: [0, 1, 2, 3],
      explication: "Les tribunaux appliquent les lois, ils ne les créent pas (séparation des pouvoirs).",
    },
    {
      id: "k2", type: "choix", sujet: "Qui peut lancer une loi ?", revoir: "processus",
      q: "Comment un <b>lobby</b> peut-il agir sur la création d'une loi ?",
      options: [
        "En influençant les parlementaires et en participant à la consultation",
        "En votant au Parlement à la place des élus",
        "En rendant un jugement",
        "En signant la loi à la place du Conseil fédéral",
      ],
      correct: [0],
      explication: "Les groupes d'intérêts défendent leur point de vue auprès des élus et donnent leur avis lors des consultations. Ils peuvent aussi lancer une initiative ou un référendum.",
    },
  ],
};
