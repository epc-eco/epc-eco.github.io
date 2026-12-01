/* Banque de questions — Chapitre 19 : Droit des contrats
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-19-droit-des-contrats",
  titre: "Chapitre 19 · Droit des contrats",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 15 et 18",
    conclusion: "La conclusion d'un contrat",
    "offre-duree": "Combien de temps dure une offre ?",
    "non-commande": "L'envoi non commandé (art. 6a CO)",
    forme: "La forme des contrats",
    contenu: "Le contenu du contrat",
    nullite: "Un contrat nul",
    vices: "Les vices du consentement",
    lesion: "La lésion",
    execution: "L'exécution du contrat",
    inexecution: "L'inexécution",
    "demeure-debiteur": "La demeure du débiteur",
    garanties: "Arrhes, dédit, clause pénale",
    "autres-garanties": "Cautionnement et nantissement",
    fin: "La fin des obligations",
    prescription: "La prescription",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 18", revoir: "rappel",
      q: "Un contrat est l'une des quatre sources d'obligations. Quelles sont les trois autres ?",
      options: [
        "L'acte illicite, l'enrichissement illégitime et la loi",
        "La coutume, la doctrine et la jurisprudence",
        "L'initiative, le référendum et la pétition",
        "Le vote, l'élection et l'éligibilité",
      ],
      correct: [0],
      explication: "Ch. 18 : contrat, acte illicite (responsabilité civile), enrichissement illégitime, loi.",
    },

    /* ============ 1. CONCLUSION ============ */
    {
      id: "k1", type: "trous", sujet: "Conclusion", revoir: "conclusion",
      q: "Complétez.",
      texte: "Un contrat est conclu par une [[*offre|plainte|facture]] suivie d'une [[*acceptation|opposition|livraison]]. La volonté peut être exprimée de façon expresse ou [[*tacite|écrite seulement|notariée]].",
    },
    {
      id: "k2", type: "tableau", sujet: "Expresse ou tacite ?", revoir: "conclusion",
      q: "La volonté est-elle exprimée de façon expresse ou tacite ?",
      colonnes: ["Expresse", "Tacite"],
      lignes: [
        { t: "Vous dites « Oui, je le prends » au vendeur.", c: [0] },
        { t: "Vous posez un article sur le tapis de la caisse.", c: [1] },
        { t: "Vous signez un bon de commande.", c: [0] },
        { t: "Vous montez dans un bus et validez votre billet.", c: [1] },
      ],
      explication: "Expresse : par des mots ou un écrit. Tacite : par un comportement qui montre clairement sa volonté.",
    },
    {
      id: "k3", type: "tableau", sujet: "Offre ou pas ?", revoir: "conclusion",
      q: "Est-ce une offre au sens du CO ?",
      colonnes: ["Offre", "Pas une offre"],
      lignes: [
        { t: "Un pull exposé en vitrine avec son prix", c: [0] },
        { t: "Un catalogue publicitaire envoyé à tous les ménages", c: [1] },
        { t: "Un livre que vous recevez sans l'avoir commandé", c: [1] },
        { t: "« Je vous vends ma voiture 8000 francs, réponse d'ici vendredi. »", c: [0] },
      ],
      explication: "L'exposition d'une marchandise avec son prix est une offre (art. 7 CO). Un catalogue ou un tarif n'en est pas une. Un envoi non commandé non plus (art. 6a CO).",
    },
    {
      id: "k4", type: "choix", sujet: "Durée de l'offre", revoir: "offre-duree",
      q: "Vous faites une offre à un ami <b>au téléphone</b>, sans fixer de délai. Jusqu'à quand est-elle valable ?",
      options: ["Le temps de la discussion", "Le temps d'une réponse normale par courrier", "Un mois", "Sans limite"],
      correct: [0],
      explication: "Entre personnes présentes (ou au téléphone), l'offre sans délai doit être acceptée immédiatement.",
    },
    {
      id: "k5", type: "choix", sujet: "Durée de l'offre", revoir: "offre-duree",
      q: "Une entreprise vous envoie une offre <b>par lettre</b>, sans délai. Jusqu'à quand pouvez-vous l'accepter ?",
      options: ["Pendant le temps nécessaire à une réponse normale", "Seulement le jour même", "Pendant 10 ans", "Jamais : une offre par lettre n'est pas valable"],
      correct: [0],
      explication: "Par correspondance, l'offre reste valable le temps qu'il faut pour qu'une réponse arrive normalement.",
    },
    {
      id: "k6", type: "vf", sujet: "Retrait", revoir: "offre-duree",
      q: "Vrai ou faux ?",
      items: [
        { t: "Pour annuler une offre envoyée par lettre, l'annulation doit arriver au plus tard en même temps que l'offre.", v: true },
        { t: "Une offre limitée (« jusqu'à épuisement du stock ») n'est valable que dans cette limite.", v: true },
        { t: "On peut annuler son acceptation une semaine après qu'elle est arrivée.", v: false, note: "Le retrait doit arriver avant ou en même temps que l'acceptation." },
      ],
    },
    {
      id: "k7", type: "choix", multiple: true, sujet: "Envoi non commandé", revoir: "non-commande",
      q: "Vous recevez par la poste un livre que vous n'avez pas commandé, avec une facture. Que devez-vous faire ? (plusieurs réponses)",
      options: ["Rien : vous n'avez pas à le payer", "Vous n'avez pas à le renvoyer", "Vous n'avez pas à le conserver", "Le payer dans les 30 jours", "Le renvoyer à vos frais"],
      correct: [0, 1, 2],
      explication: "Art. 6a CO : l'envoi d'une chose non commandée n'est pas une offre. Aucune obligation de payer, de renvoyer ou de conserver.",
    },

    /* ============ 2. FORME ============ */
    {
      id: "m1", type: "tableau", sujet: "Forme du contrat", revoir: "forme",
      q: "Quelle forme exige la loi ?",
      colonnes: ["Aucune (orale)", "Écrite", "Authentique"],
      lignes: [
        { t: "Achat d'un vélo", c: [0] },
        { t: "Contrat d'apprentissage", c: [1] },
        { t: "Achat d'une maison", c: [2] },
        { t: "Contrat de travail ordinaire", c: [0] },
        { t: "Contrat de mariage (régime matrimonial)", c: [2] },
        { t: "Crédit à la consommation (LCC)", c: [1] },
      ],
      explication: "La règle est la liberté de la forme. La forme écrite ou authentique (devant notaire) n'est exigée que là où la loi le prévoit.",
    },
    {
      id: "m2", type: "tableau", sujet: "Registres publics", revoir: "forme",
      q: "Dans quel registre l'acte est-il inscrit ?",
      colonnes: ["Registre foncier", "État civil", "Registre du commerce", "Réserves de propriété"],
      lignes: [
        { t: "Vente d'une maison", c: [0] },
        { t: "Mariage", c: [1] },
        { t: "Création d'une SA", c: [2] },
        { t: "Vente d'une voiture avec réserve de propriété", c: [3] },
      ],
      explication: "Le registre rend l'acte public : tout le monde peut savoir qui est propriétaire d'un immeuble, qui est marié, quelles sociétés existent.",
    },
    {
      id: "m3", type: "vf", sujet: "Forme du contrat", revoir: "forme",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un contrat de vente d'un objet mobilier conclu oralement est valable.", v: true },
        { t: "Un contrat de bail doit toujours être signé chez le notaire.", v: false, note: "Le bail n'exige aucune forme particulière." },
        { t: "La forme authentique signifie que le contrat est établi par un notaire.", v: true },
      ],
    },

    /* ============ 3. CONTENU ============ */
    {
      id: "c1", type: "choix", sujet: "Liberté du contenu", revoir: "contenu",
      q: "Que dit l'art. 19 CO sur le contenu d'un contrat ?",
      options: [
        "Il est libre, dans les limites de la loi",
        "Il doit être approuvé par la commune",
        "Il doit toujours être écrit par un avocat",
        "Il est fixé par le Conseil fédéral",
      ],
      correct: [0],
      explication: "Les parties décident librement de ce qu'elles veulent (donner, faire, ne pas faire), tant qu'elles respectent la loi.",
    },
    {
      id: "c2", type: "tableau", sujet: "Contrat nul", revoir: "nullite",
      q: "Pourquoi le contrat est-il nul ?",
      colonnes: ["Impossible", "Illicite", "Immoral"],
      lignes: [
        { t: "Vente d'un séjour balnéaire sur Mars", c: [0] },
        { t: "Contrat pour faire assassiner quelqu'un", c: [1] },
        { t: "Contrat de travail à vie", c: [2] },
        { t: "Vente de 2 kg de cocaïne", c: [1] },
      ],
      explication: "Art. 20 CO : un contrat dont l'objet est impossible, illicite (contraire à la loi) ou contraire aux mœurs est nul. Le travail à vie est jugé contraire aux mœurs : on ne peut pas s'engager pour toujours.",
    },
    {
      id: "c3", type: "choix", sujet: "Contrat nul", revoir: "nullite",
      q: "Qu'est-ce que cela change qu'un contrat soit <b>nul</b> ?",
      options: [
        "Il est sans effet dès le départ : personne ne peut en exiger l'exécution",
        "Il reste valable pendant un an",
        "Il doit être exécuté à moitié",
        "Seule la partie la plus riche doit l'exécuter",
      ],
      correct: [0],
      explication: "Un contrat nul n'a jamais produit d'effet. À distinguer du contrat annulable (vices du consentement).",
    },

    /* ============ 4. VICES ============ */
    {
      id: "v1", type: "tableau", sujet: "Vices du consentement", revoir: "vices",
      q: "Quel vice du consentement ?",
      colonnes: ["Erreur essentielle", "Dol", "Crainte fondée"],
      lignes: [
        { t: "Une bague annoncée par erreur à 240 francs au lieu de 2400 francs", c: [0] },
        { t: "Le vendeur trafique le compteur kilométrique de la voiture pour en tirer un meilleur prix.", c: [1] },
        { t: "« Tu sais ce que tu risques si tu refuses ? » « D'accord, je signe… »", c: [2] },
        { t: "Le vendeur cache volontairement que la maison est infestée de termites.", c: [1] },
      ],
      explication: "Erreur essentielle : on se trompe sur un point essentiel (art. 23 CO). Dol : on est trompé volontairement (art. 28 CO). Crainte fondée : on signe sous la menace (art. 29 CO).",
    },
    {
      id: "v2", type: "choix", sujet: "Vices du consentement", revoir: "vices",
      q: "Un contrat conclu sous l'effet d'un vice du consentement est…",
      options: ["annulable : la victime a une année pour le faire annuler", "nul dès le départ", "toujours valable", "annulable pendant 10 ans"],
      correct: [0],
      explication: "Si la victime ne réagit pas dans l'année, le contrat reste valable.",
    },
    {
      id: "v3", type: "vf", sujet: "Vices du consentement", revoir: "vices",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le dol, c'est être trompé volontairement par l'autre partie.", v: true },
        { t: "Si la victime ne fait rien pendant un an, le contrat reste valable.", v: true },
        { t: "Toute petite erreur permet d'annuler un contrat.", v: false, note: "Seule une erreur essentielle le permet." },
      ],
    },
    {
      id: "v4", type: "choix", sujet: "Lésion", revoir: "lesion",
      q: "Quelles sont les deux conditions de la <b>lésion</b> (art. 21 CO) ?",
      options: [
        "Une disproportion évidente entre les prestations, et l'exploitation de la gêne, de la légèreté ou de l'inexpérience de la victime",
        "Un contrat oral et un prix élevé",
        "Une erreur de calcul et une signature",
        "Un vendeur professionnel et un acheteur majeur",
      ],
      correct: [0],
      explication: "Exemple : vendre une vieille voiture 15 000 francs à un jeune qui ne connaît rien aux voitures et qui est pressé.",
    },
    {
      id: "v5", type: "ouverte", sujet: "Nul ou annulable ?", revoir: "vices",
      q: "Quelle est la différence entre un contrat <b>nul</b> et un contrat <b>annulable</b> ? Donnez un exemple de chacun.",
      modele: "Un contrat <b>nul</b> n'a jamais d'effet (objet impossible, illicite ou immoral : p. ex. un contrat d'assassinat). Un contrat <b>annulable</b> est valable tant que la victime ne le fait pas annuler ; elle a <b>un an</b> pour agir (vices du consentement, lésion : p. ex. une voiture au compteur trafiqué).",
    },

    /* ============ 5. EXÉCUTION ============ */
    {
      id: "x1", type: "tableau", sujet: "Lieu d'exécution", revoir: "execution",
      q: "Sauf convention contraire, où l'obligation doit-elle être exécutée (art. 74 CO) ?",
      colonnes: ["Chez le créancier", "Là où se trouvait l'objet", "Chez le débiteur"],
      lignes: [
        { t: "Payer une somme d'argent", c: [0] },
        { t: "Livrer un objet déterminé (cette table-là)", c: [1] },
        { t: "Une autre obligation", c: [2] },
      ],
      explication: "On paie chez le créancier (« les dettes d'argent sont portables ») ; l'objet est remis là où il se trouvait à la conclusion du contrat ; les autres obligations s'exécutent chez le débiteur.",
    },
    {
      id: "x2", type: "choix", sujet: "Date d'exécution", revoir: "execution",
      q: "Le contrat ne fixe aucune date. Quand l'obligation doit-elle être exécutée ?",
      options: ["Immédiatement", "Dans les 30 jours", "Dans l'année", "Quand le débiteur le veut"],
      correct: [0],
      explication: "Sans délai prévu : immédiatement. Avec délai : à la date prévue.",
    },
    {
      id: "x3", type: "tableau", sujet: "Inexécution", revoir: "inexecution",
      q: "Quelle solution le créancier peut-il utiliser ?",
      colonnes: ["Exécution forcée", "Réparation du dommage", "Consignation ou vente d'urgence"],
      lignes: [
        { t: "Le débiteur ne paie pas du tout.", c: [0] },
        { t: "La cuisine a été montée, mais avec des défauts.", c: [1] },
        { t: "Le client refuse de prendre livraison de 500 kg de fraises.", c: [2] },
      ],
      explication: "Inexécution : poursuite ou juge. Exécution imparfaite : le juge accorde la réparation du dommage. Demeure du créancier : le débiteur peut consigner la chose ou, avec l'autorisation du juge, la vendre d'urgence (denrées périssables).",
    },
    {
      id: "x4", type: "choix", sujet: "Demeure du créancier", revoir: "inexecution",
      q: "Qu'est-ce que la <b>demeure du créancier</b> ?",
      options: [
        "Le créancier empêche l'exécution, p. ex. en refusant la livraison",
        "Le domicile du créancier",
        "Le retard de paiement du débiteur",
        "La prescription d'une dette",
      ],
      correct: [0],
      explication: "Le débiteur peut alors consigner la chose aux frais du créancier, la vendre d'urgence avec l'autorisation du juge ou résilier le contrat.",
    },
    {
      id: "x5", type: "choix", sujet: "Demeure du débiteur", revoir: "demeure-debiteur",
      q: "Votre client ne paie pas une facture de 900 francs malgré plusieurs rappels. Que pouvez-vous faire ?",
      options: ["Le mettre en poursuite", "Prendre de l'argent dans sa caisse", "Annoncer son nom sur les réseaux sociaux", "Rien"],
      correct: [0],
      explication: "Pour une somme d'argent, la voie est la poursuite (ch. 21). Se faire justice soi-même est interdit (ch. 16).",
    },
    {
      id: "x6", type: "choix", sujet: "Demeure du débiteur", revoir: "demeure-debiteur",
      q: "Le menuisier n'a pas livré la table promise, et le contrat ne fixait pas de date précise. Que devez-vous faire avant de résilier le contrat ?",
      options: ["Lui fixer un délai raisonnable", "Rien, résilier tout de suite", "Déposer une plainte pénale", "Attendre 10 ans"],
      correct: [0],
      explication: "Sans date fixe : mise en demeure et délai raisonnable, puis résiliation et dommages-intérêts. Avec une date fixe, on peut résilier sans délai supplémentaire.",
    },

    /* ============ 6. GARANTIES ============ */
    {
      id: "g1", type: "tableau", sujet: "Garanties", revoir: "garanties",
      q: "De quelle garantie s'agit-il ?",
      colonnes: ["Arrhes", "Dédit", "Clause pénale"],
      lignes: [
        { t: "Une somme versée à la conclusion du contrat, qui s'ajoute au prix", c: [0] },
        { t: "Une somme qui permet de se retirer du contrat en la perdant", c: [1] },
        { t: "« En cas de retard, l'entreprise paiera 200 francs par jour. »", c: [2] },
      ],
      explication: "Arrhes : signe de la conclusion. Dédit : prix de la sortie du contrat. Clause pénale : dédommagement prévu à l'avance en cas de non-respect.",
    },
    {
      id: "g2", type: "choix", sujet: "Dédit", revoir: "garanties",
      q: "L'acheteur a versé un dédit de 500 francs. C'est le <b>vendeur</b> qui annule le contrat. Que doit-il faire ?",
      options: ["Rembourser les 500 francs et verser en plus 500 francs", "Garder les 500 francs", "Rembourser seulement 250 francs", "Rien"],
      correct: [0],
      explication: "Si l'acheteur se retire, il perd le dédit. Si le vendeur se retire, il le rend et paie en plus la même somme : 1000 francs en tout.",
    },
    {
      id: "g3", type: "tableau", sujet: "Caution simple ou solidaire", revoir: "autres-garanties",
      q: "Caution simple ou solidaire ?",
      colonnes: ["Simple", "Solidaire"],
      lignes: [
        { t: "La banque doit d'abord poursuivre le débiteur avant de s'adresser à la caution.", c: [0] },
        { t: "La banque peut s'adresser directement à la caution dès que le débiteur ne paie pas.", c: [1] },
      ],
      explication: "La caution solidaire est plus risquée pour la caution, et donc plus sûre pour le créancier.",
    },
    {
      id: "g4", type: "choix", sujet: "Cautionnement", revoir: "autres-garanties",
      q: "Qu'est-ce que le <b>cautionnement</b> ?",
      options: [
        "L'engagement d'une personne de payer à la place d'une autre si celle-ci ne paie pas",
        "Un dépôt d'argent sur un compte d'épargne",
        "Un objet donné en garantie",
        "Une amende",
      ],
      correct: [0],
      explication: "Exemple : vos parents se portent caution pour votre premier crédit. Donner un objet en garantie, c'est le nantissement (gage, ch. 15).",
    },
    {
      id: "g5", type: "choix", sujet: "Nantissement", revoir: "autres-garanties",
      q: "Un <b>crédit lombard</b> est garanti par…",
      options: ["des titres (actions, obligations) remis en gage à la banque", "une caution solidaire", "une clause pénale", "une donation"],
      correct: [0],
      explication: "C'est un nantissement : on donne un bien en garantie. Pour un prêt hypothécaire, c'est l'immeuble qui sert de gage.",
    },

    /* ============ 7. FIN ============ */
    {
      id: "p1", type: "choix", multiple: true, sujet: "Fin des obligations", revoir: "fin",
      q: "Comment une obligation peut-elle s'éteindre ? (plusieurs réponses)",
      options: ["Par l'exécution", "Par l'impossibilité d'exécuter sans faute du débiteur", "Par la prescription", "Par le simple oubli du créancier pendant une semaine"],
      correct: [0, 1, 2],
      explication: "Exemple d'impossibilité : le tableau vendu brûle dans un incendie dû à la foudre avant la livraison.",
    },
    {
      id: "p2", type: "tableau", sujet: "Prescription", revoir: "prescription",
      q: "Quel est le délai de prescription ?",
      colonnes: ["3 ans", "5 ans", "10 ans"],
      lignes: [
        { t: "Un prêt entre amis (règle générale)", c: [2] },
        { t: "Un loyer impayé", c: [1] },
        { t: "La facture d'un artisan", c: [1] },
        { t: "Des dommages-intérêts pour un acte illicite (dès qu'on connaît le dommage et l'auteur)", c: [0] },
        { t: "Une prestation d'assurance", c: [1] },
      ],
      explication: "Règle générale : 10 ans. Loyers, intérêts, salaires, factures d'artisans et du commerce de détail : 5 ans. Dommages-intérêts pour acte illicite et enrichissement illégitime : 3 ans. Assurance : 5 ans depuis 2022.",
    },
    {
      id: "p3", type: "choix", sujet: "Prescription", revoir: "prescription",
      q: "Que signifie qu'une dette est <b>prescrite</b> ?",
      options: [
        "Le créancier ne peut plus en exiger le paiement en justice",
        "Le débiteur doit payer le double",
        "La dette passe aux enfants",
        "La dette devient un impôt",
      ],
      correct: [0],
      explication: "Le débiteur peut invoquer la prescription. S'il paie quand même, il ne peut pas réclamer l'argent.",
    },
    {
      id: "p4", type: "trous", sujet: "Prescription", revoir: "prescription",
      q: "Complétez.",
      texte: "En règle générale, une créance se prescrit par [[*10 ans|1 an|50 ans]]. Les loyers et les intérêts se prescrivent par [[*5 ans|10 ans|6 mois]].",
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "s1", type: "ouverte", sujet: "Synthèse", revoir: "vices",
      q: "Léa achète une voiture d'occasion 8500 francs. Deux mois plus tard, elle apprend que le vendeur avait volontairement trafiqué le compteur. Que peut-elle faire, et dans quel délai ?",
      modele: "C'est un <b>dol</b> (tromperie volontaire, art. 28 CO). Le contrat est <b>annulable</b> : Léa doit déclarer au vendeur qu'elle ne le maintient pas, dans un délai d'<b>un an</b> dès la découverte. Elle récupère son argent (le vendeur s'est enrichi sans cause qui subsiste, ch. 18) et peut demander des dommages-intérêts.",
    },
    {
      id: "s2", type: "choix", sujet: "Synthèse", revoir: "conclusion",
      q: "Dans un magasin, vous prenez un article exposé avec son prix et le posez à la caisse. Le caissier dit que le prix affiché est faux et plus élevé. Qu'en est-il ?",
      options: [
        "L'exposition avec prix est une offre : en principe, elle vaut au prix affiché (sauf erreur essentielle évidente)",
        "Le magasin peut toujours exiger le prix qu'il veut",
        "Il n'y a jamais de contrat dans un magasin",
        "Vous devez payer le double",
      ],
      correct: [0],
      explication: "Art. 7 CO : l'exposition d'une marchandise avec son prix est une offre. Une erreur grossière et évidente (240 au lieu de 2400 francs) pourrait toutefois être invoquée comme erreur essentielle.",
    },
    /* ============ COMPLÉMENTS ============ */
    {
      id: "c4", type: "vf", sujet: "Contenu du contrat", revoir: "contenu",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un contrat peut obliger quelqu'un à ne pas faire quelque chose.", v: true, note: "Par exemple, une clause de non-concurrence." },
        { t: "On peut mettre absolument tout ce qu'on veut dans un contrat.", v: false, note: "Le contenu est libre, mais dans les limites de la loi (art. 19-20 CO)." },
      ],
    },
    {
      id: "x7", type: "vf", sujet: "Exécution", revoir: "execution",
      q: "Vrai ou faux ?",
      items: [
        { t: "Sauf convention contraire, une dette d'argent se paie chez le créancier.", v: true },
        { t: "Les parties peuvent convenir d'un autre lieu d'exécution que celui prévu par la loi.", v: true, note: "L'art. 74 CO ne s'applique que s'il n'y a pas de convention." },
        { t: "Un objet déterminé doit toujours être livré au domicile de l'acheteur.", v: false, note: "Sauf convention, il est remis là où il se trouvait à la conclusion du contrat." },
      ],
    },
    {
      id: "g6", type: "choix", sujet: "Arrhes", revoir: "garanties",
      q: "Vous versez 300 francs d'arrhes pour un canapé à 3000 francs. Sauf convention contraire, combien payez-vous en tout ?",
      options: ["3300 francs", "3000 francs", "2700 francs", "300 francs"],
      correct: [0],
      explication: "Les arrhes s'ajoutent au prix : celui qui les reçoit les garde sans les déduire du prix (art. 158 CO), sauf convention ou usage contraire.",
    },
    {
      id: "p5", type: "choix", sujet: "Impossibilité", revoir: "fin",
      q: "Le cheval que vous avez acheté meurt d'une maladie soudaine avant la livraison, sans faute du vendeur. Que se passe-t-il pour l'obligation de livrer ?",
      options: ["Elle s'éteint : l'exécution est devenue impossible sans faute du débiteur", "Le vendeur doit livrer un autre cheval identique", "Le vendeur va en prison", "Rien ne change"],
      correct: [0],
      explication: "L'impossibilité sans faute du débiteur met fin à l'obligation. Qui supporte la perte du prix ? C'est la question des « profits et risques » (ch. 20).",
    },
    {
      id: "k8", type: "ouverte", sujet: "Conclusion", revoir: "conclusion",
      q: "Expliquez comment se forme un contrat et donnez un exemple d'acceptation tacite.",
      modele: "Un contrat se forme par une <b>offre</b> suivie d'une <b>acceptation</b> qui y correspond. L'acceptation peut être <b>expresse</b> (paroles, écrit) ou <b>tacite</b> : par un comportement, p. ex. poser un article sur le tapis de la caisse ou monter dans un bus.",
    },
  ],
};
