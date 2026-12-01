/* Banque de questions — Chapitre 29 : Contrat de bail
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-29-contrat-de-bail",
  titre: "Chapitre 29 · Contrat de bail",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel des chapitres 15, 19 et 21",
    bail: "Le contrat de bail",
    forme: "La forme du bail",
    bailleur: "Les obligations du bailleur",
    "etat-des-lieux": "L'état des lieux",
    locataire: "Les obligations du locataire",
    garantie: "La garantie de loyer",
    demeure: "La demeure du locataire",
    diligence: "La violation du devoir de diligence",
    defauts: "Les défauts pendant le bail",
    fin: "La fin du bail : délais",
    "ex-resiliation": "Exemples de résiliation",
    usages: "La résiliation en pratique (Fribourg)",
    depart: "Partir avant la fin du bail",
    prolongation: "La prolongation du bail",
    loyer: "Le loyer et son augmentation",
    "conge-abusif": "Le congé abusif",
    commercial: "Le bail commercial",
    ferme: "Le bail à ferme",
  },

  questions: [
    /* ============ 0. RAPPEL ============ */
    {
      id: "z1", type: "choix", sujet: "Rappel du ch. 15", revoir: "rappel",
      q: "Dans un bail, qui est <b>propriétaire</b> et qui est <b>possesseur</b> de l'appartement ?",
      options: ["Le bailleur est propriétaire, le locataire est possesseur", "Le locataire est propriétaire", "Les deux sont propriétaires", "Personne n'est possesseur"],
      correct: [0],
      explication: "Rappel du ch. 15 : le locataire a la maîtrise de fait (possession), le bailleur garde la propriété.",
    },

    /* ============ 1. BAIL ============ */
    {
      id: "b1", type: "tableau", sujet: "Obligations des parties", revoir: "bail",
      q: "Qui doit faire quoi ?",
      colonnes: ["Bailleur", "Locataire"],
      lignes: [
        { t: "Mettre la chose à disposition à la date convenue", c: [0] },
        { t: "Payer le loyer et les charges", c: [1] },
        { t: "Utiliser la chose avec soin", c: [1] },
        { t: "Effectuer les gros travaux d'entretien", c: [0] },
        { t: "Fournir la garantie de loyer", c: [1] },
        { t: "Supporter les charges liées à la propriété (impôt foncier, assurance du bâtiment)", c: [0] },
      ],
      explication: "Le bail est un contrat bilatéral : le bailleur cède l'usage d'une chose, le locataire paie un loyer.",
    },
    {
      id: "b2", type: "choix", sujet: "Bail ou vente ?", revoir: "bail",
      q: "Quelle est la différence entre un bail et une vente ?",
      options: [
        "Le bail met une chose à disposition pour un temps ; la vente transfère la propriété",
        "Il n'y en a aucune",
        "Le bail est toujours gratuit",
        "La vente se fait toujours chez le notaire",
      ],
      correct: [0],
      explication: "À la fin du bail, le locataire rend la chose au bailleur.",
    },
    {
      id: "b3", type: "vf", sujet: "Forme", revoir: "forme",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un bail d'habitation conclu oralement est valable.", v: true },
        { t: "La résiliation d'un bail d'habitation par le locataire peut se faire par téléphone.", v: false, note: "Elle doit être écrite et signée par tous les colocataires." },
        { t: "Le bailleur doit utiliser une formule officielle pour résilier un bail d'habitation.", v: true },
      ],
    },

    /* ============ 2. OBLIGATIONS ============ */
    {
      id: "o1", type: "choix", multiple: true, sujet: "Obligations du bailleur", revoir: "bailleur",
      q: "Que doit faire le bailleur, sur demande du locataire ? (plusieurs réponses)",
      options: ["Indiquer l'ancien loyer", "Montrer le procès-verbal de sortie de l'ancien locataire", "Payer l'électricité du locataire", "Repeindre l'appartement chaque année"],
      correct: [0, 1],
      explication: "Ces informations permettent au nouveau locataire de vérifier son loyer et l'état de l'appartement.",
    },
    {
      id: "o2", type: "choix", sujet: "État des lieux", revoir: "etat-des-lieux",
      q: "À quoi sert l'<b>état des lieux</b> d'entrée ?",
      options: [
        "À établir, à la sortie, quels dégâts ont été causés pendant le bail",
        "À fixer le montant du loyer",
        "À inscrire le bail au registre foncier",
        "À rien, il est facultatif et sans effet",
      ],
      correct: [0],
      explication: "Conseil : tout vérifier (frigo, plaques, stores…) et relire avant de signer. Ce qui n'est pas noté pourrait vous être reproché à la sortie.",
    },
    {
      id: "o3", type: "tableau", sujet: "Obligations du locataire", revoir: "locataire",
      q: "Le locataire doit-il le faire ?",
      colonnes: ["Oui", "Non"],
      lignes: [
        { t: "Signaler une fuite d'eau importante au bailleur", c: [0] },
        { t: "Tolérer les gros travaux de rénovation de la façade", c: [0] },
        { t: "Repeindre les murs jaunis par l'usure normale de 10 ans", c: [1] },
        { t: "Demander une autorisation écrite pour sous-louer", c: [0] },
        { t: "Respecter le voisinage", c: [0] },
      ],
      explication: "L'usure normale est tolérée. S'il ne signale pas un défaut important, le locataire peut être tenu pour responsable des dégâts.",
    },
    {
      id: "o4", type: "trous", sujet: "Garantie de loyer", revoir: "garantie",
      q: "Complétez.",
      texte: "La garantie de loyer d'un logement est de [[*3|6|12]] mois de loyer au maximum. Elle est déposée sur un compte bloqué au nom du [[*locataire|bailleur|notaire]] et débloquée à la fin du bail.",
    },
    {
      id: "o5", type: "choix", sujet: "Réduction de loyer", revoir: "locataire",
      q: "Le bailleur fait rénover la cage d'escalier pendant 3 mois ; le bruit est important. Que peut demander le locataire ?",
      options: ["Une réduction de loyer en fonction de la gêne", "Rien, il doit tout tolérer sans compensation", "La résiliation immédiate de son bail sans délai", "Que le bailleur lui paie un hôtel pendant 3 mois"],
      correct: [0],
      explication: "Le locataire doit tolérer les gros travaux, mais il peut obtenir une réduction de loyer proportionnelle à la gêne.",
    },

    /* ============ 3. DEMEURE ET DILIGENCE ============ */
    {
      id: "d1", type: "tableau", sujet: "Demeure du locataire", revoir: "demeure",
      q: "Le locataire ne paie pas. Quelles règles ?",
      colonnes: ["Habitation", "Chose mobilière"],
      lignes: [
        { t: "Délai de paiement de 30 jours", c: [0] },
        { t: "Délai de paiement de 10 jours", c: [1] },
        { t: "Faute de paiement : résiliation avec 30 jours de délai, pour la fin d'un mois", c: [0] },
        { t: "Faute de paiement : résiliation immédiate", c: [1] },
      ],
      explication: "Le bailleur doit d'abord fixer un délai de paiement par écrit, en annonçant qu'il résiliera faute de paiement.",
    },
    {
      id: "d2", type: "choix", sujet: "Devoir de diligence", revoir: "diligence",
      q: "Votre voisin joue de la batterie tous les soirs jusqu'à 2 h du matin. Que peut faire le bailleur ?",
      options: [
        "Lui adresser un avertissement écrit, puis résilier son bail avec un délai d'au moins 30 jours",
        "Le mettre dehors le soir même",
        "Rien, chacun fait ce qu'il veut chez lui",
        "Saisir sa batterie lui-même",
      ],
      correct: [0],
      explication: "C'est une violation du devoir de diligence (respecter le voisinage). L'avertissement écrit est obligatoire avant la résiliation.",
    },
    {
      id: "d3", type: "trous", sujet: "Devoir de diligence", revoir: "diligence",
      q: "Complétez.",
      texte: "En cas de violation du devoir de diligence, le bailleur envoie d'abord un [[*avertissement écrit|commandement de payer|bulletin de vote]]. Si le locataire continue, il peut résilier le bail avec un délai minimum de [[*30 jours|3 jours|6 mois]].",
    },

    /* ============ 4. DÉFAUTS ============ */
    {
      id: "f1", type: "tableau", sujet: "Défauts", revoir: "defauts",
      q: "Qui répare, ou que peut faire le locataire ?",
      colonnes: ["Le locataire répare", "Remise en état, réduction"],
      lignes: [
        { t: "Une ampoule grillée", c: [0] },
        { t: "Le chauffage ne fonctionne plus en janvier", c: [1] },
        { t: "Un joint de robinet qui goutte", c: [0] },
        { t: "De l'humidité et des moisissures dans la chambre", c: [1] },
      ],
      explication: "Défauts mineurs : le locataire. Défauts moyens à graves : remise en état, réduction, consignation, voire résiliation (défaut grave).",
    },
    {
      id: "f2", type: "choix", sujet: "Consignation", revoir: "defauts",
      q: "Dans quel ordre le locataire doit-il agir pour <b>consigner</b> son loyer ?",
      options: [
        "Donner au bailleur un délai raisonnable pour réparer, l'aviser par écrit de la consignation, puis déposer le loyer à l'office de consignation",
        "Arrêter de payer sans rien dire",
        "Déposer le loyer sur son propre compte d'épargne",
        "Payer le loyer à un voisin",
      ],
      correct: [0],
      explication: "Sinon, le locataire serait en demeure et risquerait la résiliation.",
    },
    {
      id: "f3", type: "vf", sujet: "Défauts", revoir: "defauts",
      q: "Vrai ou faux ?",
      items: [
        { t: "Pour un défaut grave (appartement inhabitable), le locataire peut résilier le bail immédiatement.", v: true },
        { t: "Pour une petite tache sur un mur, le locataire peut résilier immédiatement.", v: false, note: "La résiliation immédiate est réservée aux défauts graves." },
      ],
    },

    /* ============ 5. FIN ============ */
    {
      id: "r1", type: "tableau", sujet: "Délais de congé", revoir: "fin",
      q: "Quel est le délai légal de congé ?",
      colonnes: ["3 jours", "2 semaines", "3 mois", "6 mois"],
      lignes: [
        { t: "Un appartement (habitation)", c: [2] },
        { t: "Un local commercial", c: [3] },
        { t: "Une place de parc", c: [1] },
        { t: "Une chambre meublée", c: [1] },
        { t: "Une remorque louée (chose mobilière)", c: [0] },
      ],
      explication: "Habitation : 3 mois pour la fin d'un trimestre de bail (ou le terme de l'usage local). Local commercial : 6 mois. Chambre, parc : 2 semaines pour la fin d'un mois. Chose mobilière : 3 jours.",
    },
    {
      id: "r2", type: "tableau", sujet: "Forme de la résiliation", revoir: "fin",
      q: "Qui doit respecter cette exigence ?",
      colonnes: ["Locataires", "Bailleur"],
      lignes: [
        { t: "Résiliation écrite, signée par tous les colocataires", c: [0] },
        { t: "Résiliation sur formule officielle", c: [1] },
        { t: "Résiliation envoyée séparément à chaque colocataire (et à chaque époux)", c: [1] },
      ],
      explication: "Une résiliation qui ne respecte pas la forme est nulle.",
    },
    {
      id: "r3", type: "choix", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Bail commencé le 1er juin. Le 15 mars, vous décidez de résilier. Quand le bail prendra-t-il fin (trimestres de bail, 3 mois) ?",
      options: ["Le 31 août", "Le 31 mai", "Le 15 juin", "Le 30 novembre"],
      correct: [0],
      explication: "Trimestres : fin août, novembre, février, mai. 15 mars + 3 mois = 15 juin → prochain terme : 31 août. La résiliation doit arriver au plus tard le 31 mai.",
    },
    {
      id: "r4", type: "choix", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Bail commencé le 1er février. Le 25 juin, vous décidez de résilier. Quand le bail prendra-t-il fin ?",
      options: ["Le 31 octobre", "Le 31 juillet", "Le 25 septembre", "Le 31 janvier"],
      correct: [0],
      explication: "Trimestres : fin avril, juillet, octobre, janvier. 25 juin + 3 mois = 25 septembre → prochain terme : 31 octobre. Résiliation au plus tard le 31 juillet.",
    },
    {
      id: "r5", type: "ouverte", sujet: "Exemple de résiliation", revoir: "ex-resiliation",
      q: "Votre bail a commencé le 1er octobre. Le 10 décembre, vous décidez de résilier. Résolvez pas à pas : jusqu'à quand la résiliation doit-elle arriver, et quand le bail finit-il ?",
      modele: "① Trimestres de bail : fin <b>décembre</b>, <b>mars</b>, <b>juin</b>, <b>septembre</b>. ② 10 décembre + 3 mois = <b>10 mars</b>. ③ Prochain terme après le 10 mars : <b>31 mars</b>. ④ Le bail finit le <b>31 mars</b> ; la résiliation devait arriver au plus tard le <b>31 décembre</b>, c'est donc encore possible.",
    },
    {
      id: "r6", type: "choix", sujet: "Usages fribourgeois", revoir: "usages",
      q: "Selon l'usage fribourgeois présenté dans la théorie, pour quels termes peut-on résilier un appartement ?",
      options: ["Fin mars, fin juin, fin septembre (souvent pas décembre)", "Seulement fin décembre", "Chaque fin de mois", "Seulement le 1er janvier"],
      correct: [0],
      explication: "Les usages cantonaux et le contrat peuvent fixer d'autres termes que les trimestres de bail : il faut toujours vérifier son contrat.",
    },
    {
      id: "r7", type: "choix", multiple: true, sujet: "Partir avant la fin", revoir: "depart",
      q: "Vous devez quitter votre appartement avant le terme. Quelles solutions ? (plusieurs réponses)",
      options: [
        "Sous-louer, avec l'autorisation écrite du bailleur et sous votre responsabilité",
        "Présenter un autre locataire solvable, prêt à reprendre le bail",
        "Payer le loyer jusqu'à la fin du bail",
        "Partir sans rien dire et ne plus payer",
      ],
      correct: [0, 1, 2],
      explication: "Si vous présentez un locataire de remplacement solvable et acceptable, vous êtes libéré.",
    },
    {
      id: "r8", type: "vf", sujet: "Prolongation", revoir: "prolongation",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le locataire peut demander la prolongation du bail si la résiliation a pour lui des conséquences pénibles.", v: true },
        { t: "La prolongation d'un bail d'habitation peut durer jusqu'à 4 ans.", v: true, note: "6 ans pour un local commercial." },
        { t: "Un locataire résilié pour retard de paiement peut obtenir une prolongation.", v: false, note: "Pas de prolongation en cas de résiliation pour demeure ou violation du devoir de diligence." },
      ],
    },

    /* ============ 6. LOYER ============ */
    {
      id: "l1", type: "choix", multiple: true, sujet: "Loyer abusif", revoir: "loyer",
      q: "Quand un loyer est-il <b>abusif</b> ? (plusieurs réponses)",
      options: [
        "Il permet un rendement excessif de la chose louée",
        "Il résulte d'un prix d'achat excessif",
        "Il dépasse nettement les loyers usuels du quartier",
        "Il est plus cher que celui de votre ancien appartement",
      ],
      correct: [0, 1, 2],
      explication: "Le locataire peut contester le loyer initial dans les 30 jours, par écrit, devant l'autorité de conciliation (ch. 16).",
    },
    {
      id: "l2", type: "choix", multiple: true, sujet: "Hausse de loyer", revoir: "loyer",
      q: "Quels motifs peuvent justifier une <b>hausse de loyer</b> ? (plusieurs réponses)",
      options: ["La hausse du taux hypothécaire de référence", "La hausse de l'indice des prix à la consommation", "La hausse des impôts ou des primes d'assurance", "Le bailleur trouve que le locataire gagne bien sa vie"],
      correct: [0, 1, 2],
      explication: "La hausse doit être communiquée sur formule officielle et motivée.",
    },
    {
      id: "l3", type: "trous", sujet: "Hausse de loyer", revoir: "loyer",
      q: "Complétez.",
      texte: "Une hausse de loyer doit être envoyée sur [[*formule officielle|carte postale|courriel]], au moins [[*10 jours|1 jour|6 mois]] avant le début du délai de résiliation. Le locataire peut la contester dans les [[*30 jours|3 jours|2 ans]], par écrit.",
    },
    {
      id: "l4", type: "choix", sujet: "Contestation", revoir: "loyer",
      q: "À qui le locataire adresse-t-il sa contestation de loyer ?",
      options: ["À l'autorité de conciliation en matière de bail", "Au Tribunal fédéral directement", "À l'office des poursuites", "Au Grand Conseil"],
      correct: [0],
      explication: "C'est le début d'une procédure civile (ch. 16) : on tente d'abord la conciliation.",
    },
    {
      id: "a1", type: "tableau", sujet: "Congé abusif", revoir: "conge-abusif",
      q: "Le congé est-il abusif ?",
      colonnes: ["Abusif", "Pas abusif"],
      lignes: [
        { t: "Le bailleur résilie parce que le locataire a demandé une baisse de loyer justifiée (représailles).", c: [0] },
        { t: "Le bailleur résilie pendant une procédure de conciliation en cours.", c: [0] },
        { t: "Le bailleur résilie après plusieurs avertissements pour tapage nocturne.", c: [1] },
        { t: "Le bailleur résilie pour forcer le locataire à acheter l'appartement (congé-vente).", c: [0] },
      ],
      explication: "Le congé abusif est annulable : le locataire le conteste dans les 30 jours devant l'autorité de conciliation. Il peut demander le motif du congé.",
    },

    /* ============ 7. COMMERCIAL ET FERME ============ */
    {
      id: "c1", type: "tableau", sujet: "Habitation ou commercial ?", revoir: "commercial",
      q: "Cette règle vaut-elle pour le bail d'habitation ou pour le bail commercial ?",
      colonnes: ["Habitation", "Commercial"],
      lignes: [
        { t: "Garantie de loyer limitée à 3 mois", c: [0] },
        { t: "Pas de maximum pour la garantie", c: [1] },
        { t: "Délai de congé de 6 mois", c: [1] },
        { t: "Prolongation jusqu'à 6 ans", c: [1] },
        { t: "Droit de rétention du bailleur sur les meubles du local", c: [1] },
      ],
      explication: "Le bail commercial suit les mêmes règles que le bail d'habitation, avec ces différences. Le bailleur ne peut refuser le transfert du bail que pour de justes motifs.",
    },
    {
      id: "c2", type: "choix", sujet: "Bail à ferme", revoir: "ferme",
      q: "Qu'est-ce qui distingue le <b>bail à ferme</b> du bail ordinaire ?",
      options: [
        "Le fermier reçoit l'usage ET les fruits d'un bien productif (terre, entreprise)",
        "Le fermier devient propriétaire",
        "Le loyer est toujours gratuit",
        "Il ne concerne que les appartements",
      ],
      correct: [0],
      explication: "Exemple : un agriculteur prend à ferme un domaine agricole. Il doit maintenir sa productivité et paie un fermage en argent ou en part des récoltes.",
    },
    {
      id: "c3", type: "vf", sujet: "Bail à ferme", revoir: "ferme",
      q: "Vrai ou faux ?",
      items: [
        { t: "Le fermier doit maintenir la productivité du bien.", v: true },
        { t: "Le fermage peut être payé en part des récoltes.", v: true },
      ],
    },

    /* ============ SYNTHÈSE ============ */
    {
      id: "s1", type: "ouverte", sujet: "Synthèse", revoir: "defauts",
      q: "Depuis un mois, l'eau chaude ne fonctionne plus dans votre appartement. Le bailleur ne réagit pas. Que pouvez-vous faire, et dans quel ordre ?",
      modele: "C'est un défaut <b>moyen à grave</b>. ① <b>Aviser</b> le bailleur par écrit et lui fixer un <b>délai raisonnable</b> pour réparer. ② Exiger la <b>remise en état</b> et une <b>réduction de loyer</b> pour la gêne. ③ S'il ne fait rien, <b>consigner</b> le loyer à l'office de consignation (après l'avoir annoncé par écrit). ④ En cas de défaut grave, résiliation immédiate possible.",
    },
    {
      id: "s2", type: "choix", sujet: "Synthèse", revoir: "demeure",
      q: "Le bailleur veut récupérer un loyer impayé de 4000 francs. Le locataire a déjà quitté l'appartement. Quelle voie ?",
      options: ["Une poursuite (ch. 21), éventuellement en se payant d'abord sur la garantie de loyer", "Une ordonnance pénale", "Un référendum", "Une prolongation du bail"],
      correct: [0],
      explication: "La garantie de loyer sert à couvrir les loyers impayés et les dégâts ; pour le reste, le bailleur peut poursuivre le locataire.",
    },
    {
      id: "s3", type: "choix", sujet: "Synthèse", revoir: "garantie",
      q: "Vous louez un appartement à 1500 francs par mois. Quelle garantie le bailleur peut-il exiger au maximum ?",
      options: ["4500 francs", "1500 francs", "9000 francs", "Aucune"],
      correct: [0],
      explication: "3 mois de loyer : 3 × 1500 = 4500 francs, sur un compte bloqué au nom du locataire.",
    },
    /* ============ COMPLÉMENTS ============ */
    {
      id: "o6", type: "vf", sujet: "État des lieux", revoir: "etat-des-lieux",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un dégât qui n'est pas noté dans l'état des lieux d'entrée pourra être reproché au locataire à la sortie.", v: true },
        { t: "Il est inutile de vérifier le frigo et les plaques de cuisson.", v: false, note: "Il faut tout vérifier." },
      ],
    },
    {
      id: "d4", type: "choix", sujet: "Demeure du locataire", revoir: "demeure",
      q: "Le délai de paiement de 30 jours est passé sans paiement. Le locataire reçoit la résiliation le 5 avril. Quand le bail prend-il fin au plus tôt ?",
      options: ["Le 31 mai", "Le 5 mai", "Le 30 avril", "Le 5 avril"],
      correct: [0],
      explication: "Habitation : 30 jours de délai, pour la fin d'un mois. 5 avril + 30 jours = 5 mai → fin du mois : 31 mai.",
    },
    {
      id: "r9", type: "choix", sujet: "Place de parc", revoir: "fin",
      q: "Vous résiliez votre place de parc ; le bailleur reçoit la lettre le 20 mars. Quand le bail prend-il fin ?",
      options: ["Le 30 avril", "Le 3 avril", "Le 31 mars", "Le 30 juin"],
      correct: [0],
      explication: "2 semaines pour la fin d'un mois : 20 mars + 2 semaines = 3 avril → fin du mois : 30 avril.",
    },
    {
      id: "r10", type: "choix", sujet: "Prolongation", revoir: "prolongation",
      q: "Le bailleur résilie le bail d'une famille avec trois enfants scolarisés dans le quartier, alors que les logements sont rares. Que peut demander la famille ?",
      options: ["Une prolongation du bail (jusqu'à 4 ans)", "Une réduction de loyer de 50 %", "Le transfert de propriété", "Rien du tout"],
      correct: [0],
      explication: "La résiliation a des conséquences pénibles pour la famille : l'autorité peut accorder une prolongation.",
    },
    {
      id: "c4", type: "choix", sujet: "Bail commercial", revoir: "commercial",
      q: "Une boulangère vend son commerce et veut transférer son bail au repreneur. Le bailleur peut-il refuser ?",
      options: ["Seulement pour de justes motifs", "Toujours, sans raison", "Jamais", "Seulement si le loyer est payé d'avance"],
      correct: [0],
      explication: "Le transfert d'un bail commercial ne peut être refusé que pour de justes motifs (p. ex. repreneur insolvable).",
    },
    {
      id: "l5", type: "vf", sujet: "Le loyer", revoir: "loyer",
      q: "Vrai ou faux ?",
      items: [
        { t: "Une hausse de loyer annoncée par simple courriel est valable.", v: false, note: "Il faut la formule officielle." },
        { t: "Le locataire peut contester un loyer initial qu'il juge abusif.", v: true, note: "Dans les 30 jours, devant l'autorité de conciliation." },
      ],
    },
  ],
};
