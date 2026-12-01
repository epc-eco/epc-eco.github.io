/* Banque de questions — Chapitre 20 : Contrat de vente
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-20-contrat-de-vente",
  titre: "Chapitre 20 · Contrat de vente",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 15, 18 et 19",
    bilateral: "Un contrat bilatéral",
    formes: "La forme du contrat de vente",
    principes: "Les principes de base",
    risques: "Profits et risques",
    frais: "Les frais",
    "demeure-vendeur": "La demeure du vendeur",
    garantie: "La garantie pour les défauts",
    droits: "Les droits de l'acheteur",
    acheteur: "Les obligations de l'acheteur",
    particulieres: "Les ventes particulières",
    encheres: "La vente aux enchères",
    demarchage: "Le démarchage",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 19", revoir: "rappel",
      q: "Comment se conclut un contrat de vente ?",
      options: ["Par une offre suivie d'une acceptation", "Par un jugement", "Par une inscription au registre du commerce", "Par la livraison seulement"],
      correct: [0],
      explication: "Comme tout contrat (ch. 19) : offre + acceptation = contrat.",
    },

    /* ============ 1. BILATÉRAL ET FORME ============ */
    {
      id: "b1", type: "tableau", sujet: "Obligations des parties", revoir: "bilateral",
      q: "Qui doit faire quoi dans une vente ?",
      colonnes: ["Vendeur", "Acheteur"],
      lignes: [
        { t: "Livrer la marchandise", c: [0] },
        { t: "Payer le prix", c: [1] },
        { t: "Transférer la propriété", c: [0] },
        { t: "Prendre livraison de la marchandise", c: [1] },
      ],
      explication: "La vente est un contrat bilatéral (ch. 18) : chacun a des obligations envers l'autre.",
    },
    {
      id: "b2", type: "tableau", sujet: "Forme", revoir: "formes",
      q: "Vente mobilière ou immobilière ?",
      colonnes: ["Mobilière", "Immobilière"],
      lignes: [
        { t: "Aucune forme particulière : un accord oral suffit.", c: [0] },
        { t: "Le contrat est passé en la forme authentique, devant notaire.", c: [1] },
        { t: "La propriété est transférée par l'inscription au registre foncier.", c: [1] },
        { t: "La propriété est transférée par la remise de la chose.", c: [0] },
      ],
      explication: "Rappel des ch. 15 et 19.",
    },
    {
      id: "b3", type: "choix", sujet: "Forme", revoir: "formes",
      q: "Vous achetez un vélo d'occasion à un voisin, sans rien signer. Le contrat est-il valable ?",
      options: ["Oui, la vente mobilière n'exige aucune forme", "Non, il faut un contrat écrit", "Non, il faut passer chez le notaire", "Seulement si le vélo vaut moins de 100 francs"],
      correct: [0],
      explication: "Pour prouver l'achat, un écrit ou une quittance reste toutefois utile.",
    },

    /* ============ 2. PRINCIPES ============ */
    {
      id: "r1", type: "choix", sujet: "Simultanéité", revoir: "principes",
      q: "Sauf convention contraire, quand ont lieu la livraison et le paiement ?",
      options: ["En même temps (simultanément)", "Le paiement un an après la livraison", "La livraison un mois après le paiement", "Quand le vendeur le décide"],
      correct: [0],
      explication: "Donnant, donnant : chacun peut refuser d'exécuter tant que l'autre n'exécute pas.",
    },
    {
      id: "r2", type: "choix", sujet: "Profits et risques", revoir: "risques",
      q: "Vous achetez un tableau, qui doit être livré la semaine prochaine. Entre-temps, il est détruit par la foudre chez le vendeur, sans faute de sa part. Selon le CO, qui supporte la perte ?",
      options: [
        "L'acheteur : les risques passent à l'acheteur dès la conclusion du contrat",
        "Le vendeur, dans tous les cas",
        "L'assurance de la commune",
        "Personne : le contrat est annulé et chacun récupère tout",
      ],
      correct: [0],
      explication: "Art. 185 CO : sauf convention contraire, les profits et les risques passent à l'acheteur dès la conclusion du contrat. En pratique, les contrats prévoient souvent autre chose.",
    },
    {
      id: "r3", type: "tableau", sujet: "Frais", revoir: "frais",
      q: "Sauf convention contraire, qui paie ces frais ?",
      colonnes: ["Vendeur", "Acheteur"],
      lignes: [
        { t: "Frais de préparation (emballage, pesage, mesure)", c: [0] },
        { t: "Frais de transport jusque chez l'acheteur", c: [1] },
        { t: "Frais de transport d'une vente « franco domicile »", c: [0] },
      ],
      explication: "« Franco » signifie que le vendeur prend en charge le transport.",
    },
    {
      id: "r4", type: "trous", sujet: "Principes de base", revoir: "principes",
      q: "Complétez.",
      texte: "Les frais de préparation sont à la charge du [[*vendeur|acheteur|transporteur]]. Les frais de transport sont à la charge de l'[[*acheteur|vendeur|État]], sauf en cas de vente [[*franco|à crédit|aux enchères]].",
    },

    /* ============ 3. DEMEURE DU VENDEUR ============ */
    {
      id: "d1", type: "tableau", sujet: "Demeure du vendeur", revoir: "demeure-vendeur",
      q: "Le vendeur ne livre pas. Que peut faire l'acheteur ?",
      colonnes: ["Fixer un délai, puis résilier", "Résilier immédiatement", "Aviser s'il veut encore la livraison"],
      lignes: [
        { t: "Vente civile sans date de livraison fixée", c: [0] },
        { t: "Vente civile avec une date de livraison fixée", c: [1] },
        { t: "Vente commerciale avec une date fixée (entre commerçants)", c: [2] },
      ],
      explication: "Dans les trois cas, l'acheteur peut demander des dommages-intérêts. En vente commerciale, on présume qu'il renonce à la livraison : s'il la veut quand même, il doit le dire tout de suite.",
    },
    {
      id: "d2", type: "choix", sujet: "Vente civile ou commerciale", revoir: "demeure-vendeur",
      q: "Qu'est-ce qu'une <b>vente commerciale</b> ?",
      options: [
        "Une vente entre commerçants, où l'acheteur achète pour revendre ou pour son entreprise",
        "Toute vente dans un magasin",
        "Une vente entre deux particuliers",
        "Une vente aux enchères",
      ],
      correct: [0],
      explication: "Exemple : un fleuriste commande 500 roses pour la Saint-Valentin. Sans livraison à temps, elles ne lui servent plus à rien.",
    },
    {
      id: "d3", type: "ouverte", sujet: "Demeure du vendeur", revoir: "demeure-vendeur",
      q: "Vous avez commandé une armoire chez un menuisier sans date précise. Trois mois plus tard, toujours rien. Que faites-vous ?",
      modele: "C'est une vente civile <b>sans date fixée</b> : je mets le menuisier en demeure et je lui fixe un <b>délai raisonnable</b> (par écrit, pour pouvoir le prouver). S'il ne livre pas, je peux <b>résilier</b> le contrat et demander des <b>dommages-intérêts</b>.",
    },

    /* ============ 4. GARANTIE ============ */
    {
      id: "g1", type: "choix", sujet: "Vérification", revoir: "garantie",
      q: "Que doit faire l'acheteur dès qu'il reçoit la marchandise ?",
      options: [
        "Vérifier son état et aviser le vendeur sans délai en cas de défaut",
        "Attendre la fin de la garantie avant de l'ouvrir",
        "La renvoyer systématiquement",
        "Payer le double",
      ],
      correct: [0],
      explication: "Un défaut visible non signalé tout de suite est considéré comme accepté. Un défaut caché doit être signalé dès qu'on le découvre.",
    },
    {
      id: "g2", type: "trous", sujet: "Durée de la garantie", revoir: "garantie",
      q: "Complétez.",
      texte: "La garantie légale dure [[*2 ans|6 mois|10 ans]] pour une chose mobilière et [[*5 ans|1 an|20 ans]] pour un immeuble. Pour un bien neuf à usage privé acheté chez un professionnel, elle ne peut pas être réduite en dessous de [[*2 ans|1 mois|3 mois]].",
    },
    {
      id: "g3", type: "tableau", sujet: "Défaut visible ou caché", revoir: "garantie",
      q: "Défaut visible ou caché ?",
      colonnes: ["Visible", "Caché"],
      lignes: [
        { t: "L'écran de la télévision est fissuré à l'ouverture du carton.", c: [0] },
        { t: "La batterie du téléphone ne tient plus la charge après trois mois.", c: [1] },
        { t: "Il manque un pied au canapé livré.", c: [0] },
        { t: "Le moteur de la machine à laver tombe en panne après huit mois.", c: [1] },
      ],
      explication: "Visible : on le voit en vérifiant la chose à la livraison. Caché : il n'apparaît qu'à l'usage.",
    },
    {
      id: "g4", type: "tableau", sujet: "Droits de l'acheteur", revoir: "droits",
      q: "Comment s'appelle ce droit de l'acheteur ?",
      colonnes: ["Action en réduction de prix", "Action rédhibitoire", "Remplacement"],
      lignes: [
        { t: "Le contrat est annulé : l'acheteur rend la chose et récupère son argent.", c: [1] },
        { t: "L'acheteur garde la chose mais paie moins cher.", c: [0] },
        { t: "Le vendeur fournit une autre chose identique, sans défaut.", c: [2] },
      ],
      explication: "Rédhibitoire = annulation. La réparation n'est pas prévue par le CO pour les biens mobiliers, mais elle est souvent convenue.",
    },
    {
      id: "g5", type: "vf", sujet: "Garantie", revoir: "garantie",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le vendeur doit être avisé sans délai dès qu'on découvre un défaut.", v: true },
        { t: "Si la chose a été envoyée, on peut la renvoyer sans prévenir le vendeur.", v: false, note: "Il faut d'abord demander au vendeur la marche à suivre." },
        { t: "La durée de la garantie peut être prolongée par contrat.", v: true },
        { t: "Un vendeur professionnel peut supprimer toute garantie sur un téléphone neuf vendu à un particulier.", v: false, note: "Pour les biens neufs à usage privé, la garantie ne peut pas descendre en dessous de 2 ans (1 an pour un bien d'occasion)." },
      ],
    },
    {
      id: "g6", type: "choix", sujet: "Réparation", revoir: "droits",
      q: "Le CO prévoit-il un droit à la <b>réparation</b> pour un bien mobilier défectueux ?",
      options: [
        "Non, mais elle est possible si les parties la conviennent (souvent dans la garantie du fabricant)",
        "Oui, c'est le seul droit de l'acheteur",
        "Non, et elle est interdite",
        "Oui, mais seulement pour les voitures",
      ],
      correct: [0],
      explication: "Depuis 2026, la loi prévoit un droit à la réparation gratuite pour les immeubles neufs (construits il y a moins de deux ans ou encore à construire).",
    },
    {
      id: "g7", type: "ouverte", sujet: "Garantie", revoir: "droits",
      q: "Votre machine à café neuve tombe en panne après 10 mois. Que pouvez-vous faire ?",
      modele: "C'est un <b>défaut caché</b>, découvert pendant la garantie légale de <b>2 ans</b>. J'<b>avise le vendeur sans délai</b>. Je peux demander l'<b>annulation</b> (action rédhibitoire), une <b>réduction de prix</b>, le <b>remplacement</b> par une machine identique, ou une <b>réparation</b> si elle est convenue.",
    },

    /* ============ 5. ACHETEUR ============ */
    {
      id: "a1", type: "tableau", sujet: "Demeure de l'acheteur", revoir: "acheteur",
      q: "L'acheteur ne paie pas. Que peut faire le vendeur ?",
      colonnes: ["Annuler le contrat", "Mettre en poursuite"],
      lignes: [
        { t: "Paiement prévu avant la livraison", c: [0] },
        { t: "Paiement prévu contre livraison", c: [0] },
        { t: "Vente à crédit, déjà livrée, sans réserve de propriété", c: [1] },
      ],
      explication: "Pour une vente à crédit, le vendeur ne peut que réclamer le prix (poursuite). S'il a inscrit une réserve de propriété, il peut reprendre la chose.",
    },
    {
      id: "a2", type: "choix", sujet: "Réserve de propriété", revoir: "acheteur",
      q: "À quoi sert la <b>réserve de propriété</b> en cas de vente à crédit ?",
      options: [
        "Le vendeur reste propriétaire et peut reprendre la chose si l'acheteur ne paie pas",
        "L'acheteur peut ne jamais payer",
        "Le vendeur peut revendre la chose à quelqu'un d'autre pendant le crédit",
        "Elle remplace le contrat",
      ],
      correct: [0],
      explication: "Rappel du ch. 15 : l'objet reste propriété du vendeur jusqu'au paiement complet. Elle est inscrite au registre des réserves de propriété.",
    },
    {
      id: "a3", type: "vf", sujet: "Obligations de l'acheteur", revoir: "acheteur",
      q: "Vrai ou faux ?",
      items: [
        { t: "L'acheteur est lié par le contrat : il ne peut pas changer d'avis sans raison.", v: true, note: "Sauf exceptions : démarchage, vente à l'essai." },
        { t: "Un magasin doit toujours reprendre un article qui ne plaît plus.", v: false, note: "C'est un geste commercial, pas une obligation légale." },
      ],
    },

    /* ============ 6. VENTES PARTICULIÈRES ============ */
    {
      id: "p1", type: "tableau", sujet: "Ventes particulières", revoir: "particulieres",
      q: "De quelle vente s'agit-il ?",
      colonnes: ["Sur échantillon", "À l'essai ou à l'examen", "Aux enchères"],
      lignes: [
        { t: "Vous choisissez un tissu d'après un petit morceau montré par le vendeur.", c: [0] },
        { t: "Vous gardez une chaise de bureau 14 jours chez vous avant de décider.", c: [1] },
        { t: "Le tableau est adjugé au plus offrant.", c: [2] },
      ],
      explication: "Échantillon : la marchandise doit lui être conforme. Essai : on décide après avoir essayé. Enchères : au plus offrant, paiement comptant.",
    },
    {
      id: "p2", type: "choix", sujet: "Vente à l'essai", revoir: "particulieres",
      q: "Vous avez reçu un aspirateur à l'essai pendant 10 jours. Le délai passe et vous ne dites rien. Que se passe-t-il ?",
      options: ["La vente est conclue : votre silence vaut acceptation", "La vente est annulée automatiquement", "Le vendeur doit venir chercher l'aspirateur", "Vous pouvez le garder gratuitement"],
      correct: [0],
      explication: "Attention ! Si un délai est fixé et que l'acheteur ne se manifeste pas, la vente est conclue.",
    },
    {
      id: "p3", type: "vf", sujet: "Ventes particulières", revoir: "particulieres",
      q: "Vrai ou faux ?",
      items: [
        { t: "Dans la vente sur échantillon, l'acheteur peut refuser la marchandise si elle ne correspond pas à l'échantillon.", v: true },
        { t: "Pendant l'essai, le vendeur reste propriétaire de l'objet.", v: true },
        { t: "Aux enchères, on peut en principe payer en plusieurs mensualités.", v: false, note: "Le paiement se fait en principe comptant." },
      ],
    },
    {
      id: "p4", type: "choix", sujet: "Enchères", revoir: "encheres",
      q: "À qui est adjugé l'objet dans une vente aux enchères ?",
      options: ["Au plus offrant", "Au premier arrivé", "Au plus jeune enchérisseur", "Par tirage au sort"],
      correct: [0],
      explication: "Et le paiement se fait comptant.",
    },

    /* ============ 7. DÉMARCHAGE ============ */
    {
      id: "h1", type: "trous", sujet: "Démarchage", revoir: "demarchage",
      q: "Complétez.",
      texte: "Un contrat conclu par démarchage à domicile peut être révoqué dans les [[*14 jours|3 jours|6 mois]], sauf s'il vaut moins de [[*100|1000|10]] francs.",
    },
    {
      id: "h2", type: "tableau", sujet: "Démarchage", revoir: "demarchage",
      q: "Pouvez-vous révoquer le contrat dans les 14 jours ?",
      colonnes: ["Oui", "Non"],
      lignes: [
        { t: "Un vendeur sonne chez vous sans rendez-vous et vous vend un aspirateur à 900 francs.", c: [0] },
        { t: "Vous avez vous-même invité le vendeur à venir présenter ses produits.", c: [1] },
        { t: "Vous achetez une broderie à 150 francs sur un marché artisanal.", c: [1] },
        { t: "On vous démarche au téléphone pour un abonnement à 400 francs.", c: [0] },
        { t: "Un démarcheur vous vend un livre à 40 francs sur le pas de la porte.", c: [1] },
        { t: "Vous concluez une assurance avec un agent venu chez vous.", c: [1] },
      ],
      explication: "Le droit de révocation protège contre les ventes par surprise : domicile, lieu de travail, transports publics, téléphone. Exceptions : vous avez demandé la visite, marché ou foire, moins de 100 francs, contrat d'assurance.",
    },
    {
      id: "h3", type: "choix", sujet: "Démarchage", revoir: "demarchage",
      q: "Pourquoi la loi permet-elle de révoquer un contrat conclu par démarchage ?",
      options: [
        "Pour protéger le client surpris, qui n'a pas eu le temps de réfléchir ni de comparer",
        "Pour punir les vendeurs",
        "Parce que ces contrats sont toujours nuls",
        "Pour favoriser les grands magasins",
      ],
      correct: [0],
      explication: "Le client n'a pas choisi d'aller acheter : on lui laisse 14 jours de réflexion.",
    },
    {
      id: "h4", type: "ouverte", sujet: "Démarchage", revoir: "demarchage",
      q: "Un représentant vous vend chez vous, sans rendez-vous, un purificateur d'air à 1200 francs. Le lendemain, vous regrettez. Que faites-vous ?",
      modele: "C'est un <b>démarchage à domicile</b> (je n'ai pas demandé la visite, plus de 100 francs). Je peux <b>révoquer</b> le contrat dans les <b>14 jours</b>, de préférence par écrit (lettre recommandée), sans avoir à me justifier.",
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "s1", type: "tableau", sujet: "Synthèse", revoir: "garantie",
      q: "Quel chapitre ou quelle règle s'applique ?",
      colonnes: ["Vice du consentement (ch. 19)", "Garantie pour les défauts (ch. 20)"],
      lignes: [
        { t: "Le vendeur vous a menti volontairement sur le kilométrage de la voiture.", c: [0] },
        { t: "La voiture tombe en panne de boîte de vitesses trois mois après l'achat.", c: [1] },
        { t: "Vous avez signé parce qu'on vous a menacé.", c: [0] },
      ],
      explication: "Le dol et la crainte fondée touchent la conclusion du contrat (annulable dans l'année). La garantie concerne un défaut de la chose vendue.",
    },
    {
      id: "s2", type: "choix", sujet: "Synthèse", revoir: "bilateral",
      q: "Lequel de ces contrats est un contrat de vente ?",
      options: ["Échanger une chose contre un prix en argent", "Mettre un appartement à disposition contre un loyer", "Travailler contre un salaire", "Offrir une montre gratuitement"],
      correct: [0],
      explication: "Le bail met une chose à disposition (sans transfert de propriété) ; le travail est un autre contrat ; offrir gratuitement, c'est une donation.",
    },
    {
      id: "s3", type: "vf", sujet: "Synthèse", revoir: "principes",
      q: "Vrai ou faux ?",
      items: [
        { t: "Les règles sur les frais et les risques s'appliquent seulement si les parties n'ont rien convenu d'autre.", v: true, note: "D'où le titre « sauf convention »." },
        { t: "Pour une maison, le contrat signé chez le notaire suffit à devenir propriétaire.", v: false, note: "Il faut encore l'inscription au registre foncier." },
      ],
    },
    /* ============ COMPLÉMENTS ============ */
    {
      id: "r5", type: "choix", sujet: "Frais", revoir: "frais",
      q: "Que signifie une livraison <b>franco domicile</b> ?",
      options: ["Le vendeur paie le transport jusque chez l'acheteur", "L'acheteur paie le double du transport", "La marchandise est livrée en France", "La livraison est gratuite et sans garantie"],
      correct: [0],
      explication: "Sans cette mention, les frais de transport sont en principe à la charge de l'acheteur.",
    },
    {
      id: "d4", type: "choix", sujet: "Demeure du vendeur", revoir: "demeure-vendeur",
      q: "Vous avez commandé un costume pour votre mariage, livraison promise le 10 juin. Il n'arrive pas. Que pouvez-vous faire ?",
      options: [
        "Résilier immédiatement le contrat et demander des dommages-intérêts",
        "Fixer d'abord un délai de six mois",
        "Rien, il faut attendre",
        "Déposer une plainte pénale pour vol",
      ],
      correct: [0],
      explication: "Vente civile avec une date de livraison fixée : pas besoin d'un délai supplémentaire.",
    },
    {
      id: "g8", type: "choix", sujet: "Durée de la garantie", revoir: "garantie",
      q: "Combien de temps dure la garantie légale pour l'achat d'une <b>maison</b> ?",
      options: ["5 ans", "2 ans", "6 mois", "20 ans"],
      correct: [0],
      explication: "2 ans pour une chose mobilière, 5 ans pour un immeuble. Depuis 2026, les défauts d'un immeuble doivent être signalés dans les 60 jours.",
    },
    {
      id: "g9", type: "choix", sujet: "Droits de l'acheteur", revoir: "droits",
      q: "Que signifie l'<b>action rédhibitoire</b> ?",
      options: ["L'annulation de la vente : on rend la chose et on récupère le prix", "Une réduction du prix", "Le remplacement de la chose", "Une plainte pénale"],
      correct: [0],
      explication: "Réduction du prix = action en réduction (ou action minutoire).",
    },
    {
      id: "a4", type: "choix", sujet: "Demeure de l'acheteur", revoir: "acheteur",
      q: "Un garagiste devait vous livrer une voiture contre paiement comptant. Le jour J, vous ne pouvez pas payer. Que peut faire le garagiste ?",
      options: ["Annuler le contrat et garder la voiture", "Vous livrer la voiture et attendre", "Vous mettre en prison", "Rien, il est obligé de livrer"],
      correct: [0],
      explication: "Paiement contre livraison : sans paiement, le vendeur peut annuler le contrat.",
    },
    {
      id: "p5", type: "choix", sujet: "Vente sur échantillon", revoir: "particulieres",
      q: "Le carrelage livré n'a pas la même couleur que l'échantillon que vous aviez choisi. Que pouvez-vous faire ?",
      options: ["Refuser la marchandise", "Rien, l'échantillon n'a aucune valeur", "Payer le double", "Garder le carrelage et ne jamais payer"],
      correct: [0],
      explication: "Dans la vente sur échantillon, la marchandise doit être conforme à l'échantillon.",
    },
    {
      id: "h5", type: "vf", sujet: "Démarchage", revoir: "demarchage",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un contrat conclu par téléphone, à l'initiative du vendeur, peut être révoqué dans les 14 jours.", v: true },
        { t: "Un achat de 300 francs dans une foire peut être révoqué dans les 14 jours.", v: false, note: "Les marchés et les foires font exception." },
        { t: "Pour révoquer, il faut expliquer ses raisons au vendeur.", v: false, note: "Aucune justification n'est nécessaire." },
      ],
    },
    {
      id: "p6", type: "ouverte", sujet: "Vente à l'essai", revoir: "particulieres",
      q: "Vous recevez un vélo électrique à l'essai pendant 7 jours. Que se passe-t-il si vous ne dites rien ? Qui est propriétaire pendant l'essai ?",
      modele: "Pendant l'essai, le <b>vendeur reste propriétaire</b>. Si le délai de 7 jours passe sans que je me manifeste, la <b>vente est conclue</b> : mon silence vaut acceptation. Pour refuser, je dois le dire avant la fin du délai.",
    },
  ],
};
