/* Banque de questions — Chapitre 15 : Droit privé
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-15-droit-prive",
  titre: "Chapitre 15 · Droit privé",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel du chapitre 10",
    principes: "Les principes généraux",
    physiques: "Les personnes physiques",
    "droits-civils": "Jouissance et exercice des droits civils",
    discernement: "La capacité de discernement",
    morales: "Les personnes morales",
    choses: "Qu'est-ce qu'une chose ?",
    "meubles-immeubles": "Choses mobilières et immobilières",
    propriete: "Possession et propriété",
    limites: "Les limites à la propriété",
    acquisition: "L'acquisition de la propriété",
    mobiliere: "Limites de la propriété mobilière",
    "objets-trouves": "Les objets trouvés",
    fonciere: "Limites de la propriété foncière",
    gage: "La mise en gage",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "tableau", sujet: "Rappel du ch. 10", revoir: "rappel",
      q: "Dans quel code se trouve chaque domaine ?",
      colonnes: ["Code civil (CC)", "Code des obligations (CO)"],
      lignes: [
        { t: "Droit des personnes", c: [0] },
        { t: "Droit de la famille", c: [0] },
        { t: "Droit des successions", c: [0] },
        { t: "Droits réels (propriété, possession, gages)", c: [0] },
        { t: "Contrats (vente, bail, travail)", c: [1] },
        { t: "Sociétés (SA, Sàrl)", c: [1] },
      ],
      explication: "Le CC compte quatre livres : personnes, famille, successions, droits réels. Le CO en est officiellement le 5e livre.",
    },

    /* ============ 1. PRINCIPES ============ */
    {
      id: "g1", type: "tableau", sujet: "Principes généraux", revoir: "principes",
      q: "Quel principe général s'applique ?",
      colonnes: ["Bonne foi", "Abus de droit", "Appréciation du juge", "Fardeau de la preuve"],
      lignes: [
        { t: "Pierre réclame 2000 francs à Paul, qui nie lui devoir quoi que ce soit : Pierre doit prouver la dette.", c: [3] },
        { t: "Un propriétaire plante une haie de 4 m, inutile pour lui, dans le seul but de gâcher la vue de son voisin.", c: [1] },
        { t: "Le juge fixe le montant que l'auteur d'un accident devra verser à la victime.", c: [2] },
        { t: "Lisa achète une montre à un particulier sans savoir qu'elle avait été volée : on admet qu'elle était honnête.", c: [0] },
      ],
      explication: "Bonne foi : présumée (art. 3 CC). Abus de droit : pas protégé (art. 2 CC). Appréciation du juge : il décide selon les circonstances (art. 4 CC). Fardeau de la preuve : à celui qui affirme un fait (art. 8 CC).",
    },
    {
      id: "g2", type: "choix", sujet: "Bonne foi", revoir: "principes",
      q: "Que signifie « la bonne foi est <b>présumée</b> » ?",
      options: [
        "On admet que chacun agit honnêtement ; c'est à celui qui prétend le contraire de le prouver",
        "Chacun doit prouver qu'il a agi honnêtement",
        "Seuls les juges sont de bonne foi",
        "La bonne foi ne compte pas en droit",
      ],
      correct: [0],
      explication: "Art. 3 CC : la bonne foi est présumée. Celui qui accuse l'autre de mauvaise foi doit le prouver.",
    },
    {
      id: "g3", type: "choix", sujet: "Fardeau de la preuve", revoir: "principes",
      q: "En principe, qui doit <b>prouver</b> un fait devant le juge ?",
      options: ["Celui qui l'affirme, en général le plaignant", "Toujours le défendeur", "Le juge lui-même", "Personne : le juge devine"],
      correct: [0],
      explication: "Art. 8 CC : chaque partie doit prouver les faits qu'elle allègue pour en déduire son droit.",
    },
    {
      id: "g4", type: "vf", sujet: "Principes généraux", revoir: "principes",
      q: "Vrai ou faux ?",
      items: [
        { t: "On peut utiliser un droit uniquement pour nuire à quelqu'un, puisque c'est son droit.", v: false, note: "C'est un abus de droit : la loi ne le protège pas (art. 2 al. 2 CC)." },
        { t: "La loi ne peut pas tout prévoir : le juge dispose d'un pouvoir d'appréciation.", v: true },
        { t: "La bonne foi doit toujours être prouvée par celui qui l'invoque.", v: false, note: "Elle est présumée." },
      ],
    },

    /* ============ 2. PERSONNES PHYSIQUES ============ */
    {
      id: "y1", type: "choix", multiple: true, sujet: "Personne physique", revoir: "physiques",
      q: "Par quels éléments se distingue une personne physique ? (plusieurs réponses)",
      options: ["Un nom", "Un domicile", "Une nationalité", "Un état civil", "Une raison sociale", "Un siège social"],
      correct: [0, 1, 2, 3],
      explication: "La raison sociale et le siège social sont les équivalents pour une personne morale.",
    },
    {
      id: "y2", type: "trous", sujet: "Le nom", revoir: "physiques",
      q: "Complétez.",
      texte: "Le nom est [[*immuable|provisoire|facultatif]] et [[*incessible|vendable|héréditaire seulement]] : on ne peut ni le changer librement, ni le céder à quelqu'un. Le domicile est le lieu où l'on [[*s'établit durablement|passe ses vacances|travaille une fois]].",
    },
    {
      id: "y3", type: "choix", multiple: true, sujet: "État civil", revoir: "physiques",
      q: "Qu'enregistre l'<b>état civil</b> ? (plusieurs réponses)",
      options: ["La naissance", "Le mariage", "Le décès", "La filiation", "Le salaire", "Le métier"],
      correct: [0, 1, 2, 3],
      explication: "L'état civil enregistre aussi le nom, l'origine et la nationalité.",
    },
    {
      id: "y4", type: "choix", sujet: "Nationalité", revoir: "physiques",
      q: "Que confère la <b>nationalité</b> ?",
      options: [
        "Une certaine liberté et une protection (p. ex. droits politiques, protection à l'étranger)",
        "Le droit de choisir son nom à volonté",
        "Un domicile automatique à Berne",
        "L'exercice des droits civils dès la naissance",
      ],
      correct: [0],
      explication: "Un citoyen suisse a par exemple les droits politiques fédéraux et la protection consulaire de la Suisse à l'étranger.",
    },

    /* ============ 3. DROITS CIVILS ============ */
    {
      id: "e1", type: "choix", sujet: "Jouissance", revoir: "droits-civils",
      q: "Quelle est la condition pour avoir la <b>jouissance</b> des droits civils ?",
      options: ["Être né vivant", "Être majeur", "Être capable de discernement", "Être de nationalité suisse"],
      correct: [0],
      explication: "Toute personne a la jouissance des droits civils, même un bébé : elle peut être titulaire de droits.",
    },
    {
      id: "e2", type: "choix", multiple: true, sujet: "Exercice", revoir: "droits-civils",
      q: "Quelles sont les conditions de l'<b>exercice</b> des droits civils ? (plusieurs réponses)",
      options: [
        "Être majeur (18 ans)",
        "Être capable de discernement",
        "Ne pas être sous curatelle de portée générale",
        "Avoir un emploi",
        "Être marié",
      ],
      correct: [0, 1, 2],
      explication: "Les trois conditions doivent être remplies ensemble.",
    },
    {
      id: "e3", type: "tableau", multiple: true, sujet: "Jouissance ou exercice ?", revoir: "droits-civils",
      q: "Cochez ce que possède chaque personne (une ou deux cases).",
      colonnes: ["Jouissance", "Exercice"],
      lignes: [
        { t: "Un bébé de 3 mois", c: [0] },
        { t: "Léa, 19 ans, en bonne santé", c: [0, 1] },
        { t: "Marc, 16 ans, très mûr pour son âge", c: [0] },
        { t: "Un adulte de 45 ans sous curatelle de portée générale", c: [0] },
      ],
      explication: "Tout le monde a la jouissance. L'exercice demande en plus la majorité, le discernement et l'absence de curatelle de portée générale.",
    },
    {
      id: "e4", type: "tableau", sujet: "Jouissance ou exercice ?", revoir: "droits-civils",
      q: "Cet exemple relève-t-il de la jouissance ou de l'exercice des droits civils ?",
      colonnes: ["Jouissance", "Exercice"],
      lignes: [
        { t: "Recevoir un héritage", c: [0] },
        { t: "Signer seul un contrat de bail", c: [1] },
        { t: "Être propriétaire d'une maison", c: [0] },
        { t: "Agir seul en justice", c: [1] },
        { t: "Le droit à la vie", c: [0] },
        { t: "Répondre de ses actes", c: [1] },
      ],
      explication: "Jouissance = bénéficier de droits. Exercice = s'engager soi-même par ses actes.",
    },
    {
      id: "e5", type: "ouverte", sujet: "Jouissance et exercice", revoir: "droits-civils",
      q: "Un enfant de 10 ans hérite d'une maison de sa grand-mère. Peut-il en être propriétaire ? Peut-il la vendre seul ? Expliquez.",
      modele: "Il peut en être <b>propriétaire</b> : il a la <b>jouissance</b> des droits civils (il est né vivant). Il ne peut pas la <b>vendre seul</b> : il n'a pas l'<b>exercice</b> des droits civils (il n'est pas majeur). Ses <b>parents</b> (représentants légaux) agissent pour lui.",
    },
    {
      id: "e6", type: "choix", sujet: "Discernement", revoir: "discernement",
      q: "Qu'est-ce que la <b>capacité de discernement</b> ?",
      options: [
        "Pouvoir comprendre la portée de ses actes et agir raisonnablement",
        "Avoir 18 ans révolus",
        "Avoir un diplôme",
        "Être inscrit au registre du commerce",
      ],
      correct: [0],
      explication: "Une personne très ivre ou gravement malade peut perdre momentanément sa capacité de discernement, même adulte.",
    },
    {
      id: "e7", type: "vf", sujet: "Droits civils", revoir: "droits-civils",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un jeune de 17 ans capable de discernement a l'exercice des droits civils.", v: false, note: "Il lui manque la majorité (18 ans)." },
        { t: "Un nouveau-né a la jouissance des droits civils.", v: true },
        { t: "Une personne de 30 ans tellement ivre qu'elle ne sait plus ce qu'elle fait ne peut pas s'engager valablement à ce moment-là.", v: true, note: "Elle n'a plus sa capacité de discernement." },
      ],
    },

    /* ============ 4. PERSONNES MORALES ============ */
    {
      id: "m1", type: "choix", sujet: "Personne morale", revoir: "morales",
      q: "Que signifie : « la personne morale est <b>juridiquement séparée</b> des individus qui la composent » ?",
      options: [
        "Elle a ses propres droits et ses propres dettes, distincts de ceux de ses membres",
        "Ses membres n'ont pas le droit de se rencontrer",
        "Elle ne peut pas avoir de membres",
        "Elle n'a aucun droit",
      ],
      correct: [0],
      explication: "Exemple : les dettes d'une SA sont celles de la SA, pas celles de ses actionnaires.",
    },
    {
      id: "m2", type: "tableau", sujet: "Physique ou morale ?", revoir: "morales",
      q: "De quel type de personne s'agit-il ?",
      colonnes: ["Physique", "Morale de droit privé", "Morale de droit public"],
      lignes: [
        { t: "La commune de Bulle", c: [2] },
        { t: "Votre enseignant", c: [0] },
        { t: "Le club de foot du village (association)", c: [1] },
        { t: "Nestlé SA", c: [1] },
        { t: "L'Université de Fribourg", c: [2] },
      ],
      explication: "Droit privé : sociétés du CO (SA, Sàrl, coopérative) et du CC (association, fondation). Droit public : collectivités et établissements publics.",
    },
    {
      id: "m3", type: "tableau", sujet: "CO ou CC ?", revoir: "morales",
      q: "Quel code prévoit cette personne morale de droit privé ?",
      colonnes: ["Code des obligations", "Code civil"],
      lignes: [
        { t: "Société anonyme (SA)", c: [0] },
        { t: "Association", c: [1] },
        { t: "Société à responsabilité limitée (Sàrl)", c: [0] },
        { t: "Fondation", c: [1] },
        { t: "Coopérative", c: [0] },
      ],
      explication: "CO : sociétés à caractère commercial. CC : groupements à caractère civil (association, fondation). Voir aussi le ch. 39.",
    },
    {
      id: "m4", type: "tableau", sujet: "Équivalents", revoir: "morales",
      q: "Quel élément d'une personne morale correspond à celui d'une personne physique ?",
      colonnes: ["Raison sociale", "Siège social", "Statut juridique"],
      lignes: [
        { t: "Le nom", c: [0] },
        { t: "Le domicile", c: [1] },
        { t: "L'état civil", c: [2] },
      ],
      explication: "La nationalité existe pour les deux. Le statut juridique est la forme de société : SA, Sàrl, coopérative…",
    },
    {
      id: "m5", type: "trous", sujet: "Personne morale", revoir: "morales",
      q: "Complétez.",
      texte: "Le nom d'une personne morale s'appelle la [[*raison sociale|marque|signature]]. Le lieu de son établissement principal est son [[*siège social|domicile privé|bureau de vote]]. Sa forme (SA, Sàrl…) est son [[*statut juridique|état civil|origine]].",
    },

    /* ============ 5. CHOSES ============ */
    {
      id: "o1", type: "choix", multiple: true, sujet: "Qu'est-ce qu'une chose ?", revoir: "choses",
      q: "Quelles conditions doit remplir une chose au sens du droit ? (plusieurs réponses)",
      options: ["Être un objet matériel", "Pouvoir être possédée par quelqu'un", "Valoir plus de 10 francs", "Être neuve"],
      correct: [0, 1],
      explication: "L'air ou la mer ne sont pas des choses : personne ne peut se les approprier.",
    },
    {
      id: "o2", type: "tableau", sujet: "Chose ou pas ?", revoir: "meubles-immeubles",
      q: "Est-ce une chose ? Si oui, mobilière ou immobilière ?",
      colonnes: ["Pas une chose", "Chose mobilière", "Chose immobilière"],
      lignes: [
        { t: "Un chalet", c: [2] },
        { t: "Votre chat", c: [0] },
        { t: "Un terrain agricole", c: [2] },
        { t: "L'air que l'on respire", c: [0] },
        { t: "Une caravane", c: [1] },
      ],
      explication: "Mobilière = déplaçable ; immobilière = non déplaçable (terrain, bâtiment). Les animaux et les êtres humains ne sont pas des choses.",
    },
    {
      id: "o3", type: "vf", sujet: "Les choses", revoir: "choses",
      q: "Vrai ou faux ?",
      items: [
        { t: "Au sens du droit, un chien est une chose.", v: false, note: "Les animaux ne sont pas des choses (art. 641a CC), même si les règles des droits réels s'y appliquent." },
        { t: "On peut être propriétaire d'un animal.", v: true },
        { t: "Une forêt est une chose immobilière.", v: true },
      ],
    },

    /* ============ 6. PROPRIÉTÉ ============ */
    {
      id: "q1", type: "choix", sujet: "Possession et propriété", revoir: "propriete",
      q: "Julie loue un appartement à M. Rossi. Qui est <b>propriétaire</b> et qui est <b>possesseur</b> ?",
      options: [
        "M. Rossi est propriétaire, Julie est possesseur",
        "Julie est propriétaire, M. Rossi est possesseur",
        "Les deux sont propriétaires",
        "Personne n'est possesseur",
      ],
      correct: [0],
      explication: "Le propriétaire peut disposer de la chose ; le possesseur en a la maîtrise de fait (il l'utilise).",
    },
    {
      id: "q2", type: "tableau", sujet: "Propriété ou possession ?", revoir: "propriete",
      q: "Ce droit appartient-il au propriétaire ou au simple possesseur ?",
      colonnes: ["Propriétaire", "Possesseur"],
      lignes: [
        { t: "Vendre la chose", c: [0] },
        { t: "Utiliser la voiture en leasing chaque jour", c: [1] },
        { t: "Mettre la chose en gage (la nantir)", c: [0] },
        { t: "Réclamer la chose à celui qui la détient sans droit (revendication)", c: [0] },
      ],
      explication: "Le propriétaire peut utiliser, vendre, aliéner, nantir et revendiquer. Le possesseur a seulement la maîtrise de fait.",
    },
    {
      id: "q3", type: "ouverte", sujet: "Possession et propriété", revoir: "propriete",
      q: "Expliquez la différence entre possession et propriété avec l'exemple d'une voiture en leasing.",
      modele: "La <b>société de leasing</b> est <b>propriétaire</b> : elle peut disposer de la voiture (la vendre, la revendiquer). La personne qui a signé le leasing est <b>possesseur</b> : elle a la <b>maîtrise de fait</b>, elle utilise la voiture et paie les mensualités, mais elle ne peut pas la vendre.",
    },
    {
      id: "q4", type: "choix", multiple: true, sujet: "Limites à la propriété", revoir: "limites",
      q: "Lesquelles sont des <b>limites</b> à la propriété ? (plusieurs réponses)",
      options: [
        "L'expropriation pour construire une route",
        "Les normes minimales d'isolation d'une maison",
        "Le droit de voisinage",
        "Les règlements de construction",
        "Le droit de choisir la couleur de son vélo",
      ],
      correct: [0, 1, 2, 3],
      explication: "Le besoin commun prime sur le besoin privé : protection de l'environnement, voisinage, règles de construction, expropriation.",
    },
    {
      id: "q5", type: "vf", sujet: "Limites à la propriété", revoir: "limites",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un propriétaire peut faire tout ce qu'il veut sur son terrain.", v: false, note: "Il doit respecter la loi : règlements de construction, droit de voisinage, environnement." },
        { t: "En cas d'expropriation, le propriétaire reçoit une indemnité.", v: true },
        { t: "Le contrôle obligatoire des véhicules est une limite à la propriété.", v: true, note: "Il protège l'environnement et la sécurité." },
      ],
    },
    {
      id: "q6", type: "tableau", sujet: "Acquisition", revoir: "acquisition",
      q: "Mobilier ou foncier : complétez.",
      colonnes: ["Propriété mobilière", "Propriété foncière"],
      lignes: [
        { t: "Le contrat ne demande aucune forme (oral possible).", c: [0] },
        { t: "Le contrat doit être passé en la forme authentique (chez le notaire).", c: [1] },
        { t: "On devient propriétaire à la remise de la chose.", c: [0] },
        { t: "On devient propriétaire à l'inscription au registre foncier.", c: [1] },
      ],
      explication: "Un smartphone s'achète sans forme et appartient à l'acheteur dès qu'il le reçoit. Une maison demande un acte notarié et l'inscription au registre foncier.",
    },
    {
      id: "q7", type: "choix", sujet: "Acquisition", revoir: "acquisition",
      q: "La famille Morel signe chez le notaire l'achat d'une villa à Morat. Quand devient-elle propriétaire ?",
      options: ["À l'inscription au registre foncier", "À la signature d'un simple courriel", "Dès qu'elle visite la maison", "Après 5 ans"],
      correct: [0],
      explication: "Pour un immeuble, c'est l'inscription au registre foncier qui transfère la propriété.",
    },

    /* ============ 7. LIMITES MOBILIÈRES ============ */
    {
      id: "w1", type: "choix", sujet: "Réserve de propriété", revoir: "mobiliere",
      q: "Tom achète un scooter avec <b>réserve de propriété</b>. Il a payé 3 mensualités sur 10. Qui est propriétaire ?",
      options: ["Le vendeur, jusqu'au paiement complet", "Tom, dès la première mensualité", "La banque de Tom", "Personne"],
      correct: [0],
      explication: "Avec la réserve de propriété, l'objet reste au vendeur jusqu'au paiement complet. Tom n'est que possesseur.",
    },
    {
      id: "w2", type: "choix", sujet: "Droit de rétention", revoir: "mobiliere",
      q: "Le garagiste refuse de rendre votre voiture réparée tant que la facture n'est pas payée. De quel droit s'agit-il ?",
      options: ["Le droit de rétention", "La réserve de propriété", "L'usufruit", "La servitude"],
      correct: [0],
      explication: "Le droit de rétention permet de conserver une chose jusqu'au paiement.",
    },
    {
      id: "w3", type: "trous", sujet: "Objets trouvés", revoir: "objets-trouves",
      q: "Vous trouvez un porte-monnaie avec 200 francs. Complétez.",
      texte: "Vous devez d'abord [[*rechercher le propriétaire|le garder|le jeter]]. Comme l'objet vaut plus de [[*10|100|1000]] francs, vous devez aviser la police. Si personne ne le réclame, il devient votre propriété après [[*5 ans|1 mois|20 ans]].",
    },
    {
      id: "w4", type: "vf", sujet: "Objets trouvés", revoir: "objets-trouves",
      q: "Vrai ou faux ?",
      items: [
        { t: "Celui qui trouve un objet en devient immédiatement propriétaire.", v: false, note: "Seulement après 5 ans, si personne ne l'a réclamé." },
        { t: "Pour un stylo de 2 francs, il n'y a pas d'obligation d'aviser la police.", v: true, note: "L'obligation commence au-delà de 10 francs ; il faut quand même chercher le propriétaire." },
      ],
    },

    /* ============ 8. LIMITES FONCIÈRES ============ */
    {
      id: "u1", type: "tableau", sujet: "Limites de la propriété foncière", revoir: "fonciere",
      q: "De quelle limite de la propriété foncière s'agit-il ?",
      colonnes: ["Servitude", "Charge foncière", "Usufruit"],
      lignes: [
        { t: "M. Blanc doit livrer chaque année 5 stères de bois à la commune.", c: [1] },
        { t: "Le voisin a le droit de passer sur mon chemin pour rejoindre sa maison.", c: [0] },
        { t: "Mme Favre a donné son appartement à sa fille, mais continue d'y vivre.", c: [2] },
        { t: "Le propriétaire doit entretenir un chemin utilisé par d'autres.", c: [1] },
        { t: "Un parent garde le droit de louer un chalet et d'encaisser les loyers.", c: [2] },
      ],
      explication: "Servitude : le propriétaire doit tolérer (droit de passage). Charge foncière : il doit faire (livrer, entretenir). Usufruit : un autre a la jouissance de la chose (l'utiliser, la louer, y habiter).",
    },
    {
      id: "u2", type: "choix", sujet: "Servitude", revoir: "fonciere",
      q: "Dans un droit de passage, la parcelle qui <b>doit laisser passer</b> s'appelle…",
      options: ["le fonds servant", "le fonds dominant", "le registre foncier", "la cédule hypothécaire"],
      correct: [0],
      explication: "Le fonds dominant profite du passage ; le fonds servant doit le tolérer.",
    },
    {
      id: "u3", type: "ouverte", sujet: "Servitude et charge foncière", revoir: "fonciere",
      q: "Quelle est la différence entre une servitude et une charge foncière ? Donnez un exemple de chacune.",
      modele: "Avec une <b>servitude</b>, le propriétaire doit <b>tolérer</b> quelque chose (p. ex. laisser passer le voisin : droit de passage). Avec une <b>charge foncière</b>, il doit <b>faire</b> quelque chose (p. ex. entretenir un chemin, livrer du bois).",
    },

    /* ============ 9. GAGE ============ */
    {
      id: "k1", type: "tableau", sujet: "Mise en gage", revoir: "gage",
      q: "Gage mobilier ou immobilier ?",
      colonnes: ["Gage mobilier", "Gage immobilier"],
      lignes: [
        { t: "La maison garantit l'hypothèque auprès de la banque.", c: [1] },
        { t: "Vous déposez votre montre chez un prêteur en échange de 300 francs.", c: [0] },
        { t: "Il faut la forme authentique et une inscription au registre foncier.", c: [1] },
        { t: "L'objet est remis au créancier gagiste (nantissement).", c: [0] },
        { t: "Il est attesté par une cédule hypothécaire.", c: [1] },
      ],
      explication: "Gage mobilier : on remet l'objet au créancier. Gage immobilier : l'immeuble reste chez le propriétaire, la garantie est inscrite au registre foncier.",
    },
    {
      id: "k2", type: "choix", sujet: "Mise en gage", revoir: "gage",
      q: "Que se passe-t-il si la dette garantie par un gage n'est <b>pas payée</b> ?",
      options: ["Le bien peut être mis en vente pour payer le créancier", "La dette disparaît", "Le créancier doit rendre l'objet", "Le débiteur devient propriétaire du créancier"],
      correct: [0],
      explication: "C'est tout l'intérêt du gage pour le créancier : il est payé sur le prix de vente du bien.",
    },
    {
      id: "k3", type: "vf", sujet: "Mise en gage", revoir: "gage",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le créancier gagiste doit entretenir l'objet qu'on lui a remis.", v: true },
        { t: "Pour une hypothèque, la maison est remise à la banque, qui y habite.", v: false, note: "Le propriétaire garde sa maison ; la garantie est inscrite au registre foncier." },
      ],
    },
  ],
};
