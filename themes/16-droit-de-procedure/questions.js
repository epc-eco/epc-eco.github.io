/* Banque de questions — Chapitre 16 : Droit de procédure
   Pour ajouter une question : copier un bloc existant du même type et l'adapter.
   "revoir" = identifiant de la section de la théorie (voir la liste "sections"). */

window.THEME = {
  id: "eco-16-droit-de-procedure",
  titre: "Chapitre 16 · Droit de procédure",
  theorie: "theorie.html",
  accueil: "../../index.html",
};

window.QUESTIONS = {
  sections: {
    rappel: "Rappel du chapitre 10",
    principes: "Les principes de base",
    trois: "Trois procédures",
    civile: "La procédure civile",
    conciliation: "La conciliation",
    "types-civils": "Simplifiée, sommaire, ordinaire",
    recours: "Les voies de recours",
    penale: "La procédure pénale",
    plainte: "Sur plainte ou d'office",
    "ministere-public": "Le Ministère public",
    "tribunaux-penaux": "Les tribunaux pénaux",
    administrative: "La procédure administrative",
    synthese: "Une histoire, trois procédures",
  },

  questions: [
    /* ============ 0. RAPPEL DU CHAPITRE 10 ============ */
    {
      id: "r1", type: "choix", sujet: "Rappel du ch. 10", revoir: "rappel",
      q: "Les tribunaux forment quel pouvoir de l'État ?",
      options: ["Le pouvoir judiciaire", "Le pouvoir législatif", "Le pouvoir exécutif", "Le pouvoir fédéral"],
      correct: [0],
      explication: "Législatif = fait les lois (parlement) ; exécutif = les applique (gouvernement) ; judiciaire = tranche les litiges et sanctionne (tribunaux).",
    },
    {
      id: "r2", type: "tableau", sujet: "Tribunaux fédéraux", revoir: "rappel",
      q: "Où siège chaque tribunal ?",
      colonnes: ["Lausanne", "Bellinzone", "Saint-Gall", "Strasbourg"],
      lignes: [
        { t: "Tribunal fédéral", c: [0] },
        { t: "Tribunal pénal fédéral", c: [1] },
        { t: "Tribunal administratif fédéral", c: [2] },
        { t: "Cour européenne des droits de l'homme", c: [3] },
      ],
      explication: "Le Tribunal fédéral est la plus haute autorité judiciaire suisse. La Cour européenne des droits de l'homme n'est pas un tribunal suisse : elle juge si un État a respecté la Convention européenne des droits de l'homme.",
    },
    {
      id: "r3", type: "choix", sujet: "Rappel du ch. 10", revoir: "rappel",
      q: "Quelle est la <b>dernière instance</b> en Suisse ?",
      options: ["Le Tribunal fédéral", "Le Tribunal cantonal", "Le Conseil fédéral", "Le Ministère public de la Confédération"],
      correct: [0],
      explication: "Le Tribunal fédéral (Lausanne) est la dernière instance en matière civile, pénale et administrative.",
    },

    /* ============ 1. PRINCIPES ============ */
    {
      id: "p1", type: "choix", sujet: "Principes de base", revoir: "principes",
      q: "Pourquoi est-il <b>interdit de se faire justice soi-même</b> ?",
      options: [
        "Pour éviter la loi du plus fort : seule une autorité neutre peut trancher un conflit et faire exécuter la décision",
        "Parce que les tribunaux ont besoin de travail",
        "Parce que les conflits entre particuliers ne concernent pas le droit",
        "Parce que seule la police peut avoir raison",
      ],
      correct: [0],
      explication: "Si chacun réglait ses conflits par la force, le plus fort gagnerait toujours. En échange, l'État garantit l'accès à une autorité impartiale.",
    },
    {
      id: "p2", type: "choix", multiple: true, sujet: "Garanties", revoir: "principes",
      q: "Que garantit l'État à toute personne impliquée dans une procédure ? (plusieurs réponses)",
      options: [
        "L'accès au dossier",
        "L'assistance d'un avocat",
        "Un jugement impartial",
        "La possibilité de recourir",
        "Un jugement toujours en sa faveur",
        "Un procès gratuit dans tous les cas",
      ],
      correct: [0, 1, 2, 3],
      explication: "L'État garantit aussi l'accès à une autorité judiciaire et le droit de déposer des preuves. Il ne garantit évidemment pas de gagner, et un procès a en principe un coût.",
    },
    {
      id: "p3", type: "vf", sujet: "Principes de base", revoir: "principes",
      q: "Vrai ou faux ?",
      items: [
        { t: "Chaque partie peut apporter des preuves pour défendre sa position.", v: true },
        { t: "Le juge peut décider sans écouter l'une des parties.", v: false, note: "Chaque partie a le droit d'être entendue." },
        { t: "Celui qui n'est pas d'accord avec un jugement peut en principe le contester devant une instance supérieure.", v: true, note: "C'est la possibilité de recourir." },
        { t: "Le juge doit être impartial : il ne favorise aucune des parties.", v: true },
      ],
    },
    {
      id: "p4", type: "ouverte", sujet: "Se faire justice", revoir: "principes",
      q: "Votre voisin refuse de vous rendre la tondeuse que vous lui avez prêtée. Avez-vous le droit d'entrer dans son garage pour la reprendre ? Que devez-vous faire ?",
      modele: "<b>Non</b> : il est <b>interdit de se faire justice soi-même</b> (vous commettriez peut-être vous-même une infraction, comme une violation de domicile). Il faut d'abord essayer de discuter, puis s'adresser à l'<b>autorité de conciliation</b> : c'est le début d'une <b>procédure civile</b>.",
    },

    /* ============ 2. TROIS PROCÉDURES ============ */
    {
      id: "t1", type: "tableau", sujet: "Quelle procédure ?", revoir: "trois",
      q: "Quelle procédure s'applique ?",
      colonnes: ["Civile", "Pénale", "Administrative"],
      lignes: [
        { t: "Un couple marié veut divorcer.", c: [0] },
        { t: "Un automobiliste est flashé à 85 km/h en localité.", c: [1] },
        { t: "M. Dubois conteste sa taxation d'impôt.", c: [2] },
        { t: "Un locataire et son bailleur se disputent la garantie de loyer.", c: [0] },
        { t: "Une personne falsifie des fiches de salaire pour obtenir un crédit.", c: [1] },
        { t: "La commune refuse votre permis de construire.", c: [2] },
      ],
      explication: "Civile : un conflit entre particuliers. Pénale : l'État poursuit l'auteur d'une infraction. Administrative : un particulier conteste une décision de l'administration.",
    },
    {
      id: "t2", type: "tableau", sujet: "Quelle procédure ?", revoir: "trois",
      q: "Quelle procédure s'applique ?",
      colonnes: ["Civile", "Pénale", "Administrative"],
      lignes: [
        { t: "Trois frères se disputent l'héritage de leur père.", c: [0] },
        { t: "Un dealer est arrêté avec 2 kg de cocaïne.", c: [1] },
        { t: "Une entreprise se voit refuser une subvention cantonale.", c: [2] },
        { t: "Un employé licencié réclame son salaire de décembre.", c: [0] },
        { t: "Un comptable blanchit de l'argent d'origine criminelle.", c: [1] },
        { t: "Deux voisins se disputent à cause d'une haie trop haute.", c: [0] },
      ],
      explication: "Succession, contrat de travail et voisinage : procédure civile. Trafic de drogue et blanchiment : procédure pénale. Subvention : procédure administrative.",
    },
    {
      id: "t3", type: "choix", sujet: "Trois procédures", revoir: "trois",
      q: "La procédure <b>administrative</b> oppose…",
      options: [
        "un particulier et l'administration, à propos d'une décision de celle-ci",
        "deux particuliers à propos d'un contrat",
        "l'État et l'auteur d'une infraction",
        "deux cantons entre eux",
      ],
      correct: [0],
      explication: "Exemples : taxation d'impôt, permis de construire, subvention, retrait de permis de conduire.",
    },
    {
      id: "t4", type: "choix", sujet: "Trois procédures", revoir: "trois",
      q: "Dans une procédure <b>pénale</b>, qui poursuit l'auteur de l'infraction ?",
      options: ["L'État, par le Ministère public", "La victime seule", "L'avocat de la victime", "Le Grand Conseil"],
      correct: [0],
      explication: "Même si la victime dépose plainte, c'est l'État (le Ministère public) qui mène la poursuite pénale.",
    },
    {
      id: "t5", type: "trous", sujet: "Trois procédures", revoir: "trois",
      q: "Complétez.",
      texte: "Un excès de vitesse est une infraction à la [[*LCR|CC|Constitution]] et relève de la procédure [[*pénale|civile|administrative]]. Un conflit entre un employeur et un employé relève de la procédure [[*civile|pénale|administrative]].",
    },

    /* ============ 3. PROCÉDURE CIVILE ============ */
    {
      id: "c1", type: "choix", sujet: "Procédure civile", revoir: "conciliation",
      q: "Par quoi commence en général une procédure civile ?",
      options: ["Par une tentative de conciliation", "Par les plaidoiries", "Par le jugement", "Par une enquête de police"],
      correct: [0],
      explication: "L'autorité de conciliation essaie d'abord d'amener les parties à un accord. Ce n'est qu'en cas d'échec que l'affaire va devant le tribunal.",
    },
    {
      id: "c2", type: "vf", sujet: "Conciliation", revoir: "conciliation",
      q: "Vrai ou faux ?",
      items: [
        { t: "Si les parties trouvent un accord en conciliation, le conflit est terminé.", v: true },
        { t: "La conciliation est un jugement rendu après les plaidoiries.", v: false, note: "La conciliation a lieu avant le procès : on cherche un accord, on ne juge pas." },
        { t: "Sans accord en conciliation, le demandeur peut porter l'affaire devant le tribunal.", v: true },
      ],
    },
    {
      id: "c3", type: "ouverte", sujet: "Conciliation", revoir: "conciliation",
      q: "Pourquoi la loi impose-t-elle une tentative de conciliation avant le procès ? Donnez deux avantages.",
      modele: "Un accord trouvé à l'amiable est <b>plus rapide</b> et <b>moins cher</b> qu'un procès. Il <b>décharge les tribunaux</b> et permet souvent aux parties de <b>préserver leur relation</b> (voisins, employeur et employé, membres d'une famille).",
    },
    {
      id: "c4", type: "tableau", sujet: "Types de procédure", revoir: "types-civils",
      q: "Quelle procédure civile convient le mieux ?",
      colonnes: ["Simplifiée", "Sommaire", "Ordinaire"],
      lignes: [
        { t: "Un fournisseur réclame une facture impayée de 12 000 francs.", c: [0] },
        { t: "Une entreprise réclame 250 000 francs de dommages-intérêts.", c: [2] },
        { t: "Un parent demande des mesures urgentes et provisoires pendant une séparation.", c: [1] },
        { t: "Un locataire conteste une hausse de loyer.", c: [0] },
      ],
      explication: "Simplifiée : litiges jusqu'à 30 000 francs et certains domaines (bail, travail). Sommaire : cas urgents ou simples. Ordinaire : les autres litiges.",
    },
    {
      id: "c5", type: "trous", sujet: "Types de procédure", revoir: "types-civils",
      q: "Complétez.",
      texte: "La procédure simplifiée s'applique aux litiges jusqu'à [[*30 000|3000|300 000]] francs. Pour un cas urgent, on choisit la procédure [[*sommaire|ordinaire|pénale]].",
    },
    {
      id: "c6", type: "choix", sujet: "Étapes du procès", revoir: "civile",
      q: "Dans quel ordre se déroule un procès civil devant le tribunal de 1<sup>re</sup> instance ?",
      options: [
        "Échange entre les parties → instruction (preuves, témoins) → plaidoiries → jugement",
        "Jugement → plaidoiries → instruction → échange entre les parties",
        "Instruction → jugement → échange entre les parties → plaidoiries",
        "Plaidoiries → échange entre les parties → jugement → instruction",
      ],
      correct: [0],
      explication: "Les parties présentent d'abord leurs positions par écrit, puis le tribunal établit les faits (preuves, témoins). Les avocats plaident, et le juge rend son jugement.",
    },
    {
      id: "c7", type: "choix", sujet: "Tribunaux civils", revoir: "civile",
      q: "Dans le canton de Fribourg, quel tribunal juge en 1<sup>re</sup> instance un divorce sans accord ?",
      options: ["Le tribunal civil d'arrondissement", "Le Tribunal fédéral", "Le juge de police", "Le Conseil d'État"],
      correct: [0],
      explication: "Le canton est découpé en arrondissements (Sarine, Gruyère, Glâne, Broye, Veveyse, Lac, Singine) ; chacun a son tribunal civil de 1re instance.",
    },
    {
      id: "c8", type: "choix", sujet: "Recours", revoir: "recours",
      q: "Vous n'êtes pas d'accord avec le jugement du tribunal civil d'arrondissement. Où faites-vous recours ?",
      options: ["Au Tribunal cantonal", "Directement au Tribunal fédéral", "À la Cour européenne des droits de l'homme", "Au Grand Conseil"],
      correct: [0],
      explication: "On remonte les instances une à une : Tribunal cantonal, puis Tribunal fédéral.",
    },
    {
      id: "c9", type: "vf", sujet: "Recours", revoir: "recours",
      q: "Vrai ou faux ?",
      items: [
        { t: "La Cour européenne des droits de l'homme siège à Strasbourg.", v: true },
        { t: "On peut saisir la Cour européenne des droits de l'homme pour n'importe quel désaccord, avant même le Tribunal fédéral.", v: false, note: "Il faut d'abord avoir épuisé les voies de recours suisses, et invoquer la violation d'un droit garanti par la Convention." },
        { t: "Le Tribunal cantonal est une 2e instance.", v: true },
      ],
    },

    /* ============ 4. PROCÉDURE PÉNALE ============ */
    {
      id: "n1", type: "choix", sujet: "Sur plainte", revoir: "plainte",
      q: "Que signifie « une infraction poursuivie <b>sur plainte</b> » ?",
      options: [
        "Elle n'est poursuivie que si la victime dépose plainte",
        "La police la poursuit dès qu'elle en a connaissance",
        "Seul le Tribunal fédéral peut la juger",
        "Elle ne peut jamais être punie",
      ],
      correct: [0],
      explication: "Pour une infraction poursuivie d'office, au contraire, les autorités agissent d'elles-mêmes, même sans plainte.",
    },
    {
      id: "n2", type: "tableau", sujet: "Plainte ou office ?", revoir: "plainte",
      q: "Sur plainte ou d'office ?",
      colonnes: ["Sur plainte", "D'office"],
      lignes: [
        { t: "Votre voisin vous injurie.", c: [0] },
        { t: "Un meurtre", c: [1] },
        { t: "Conduite en état d'ivresse", c: [1] },
        { t: "Quelqu'un raye volontairement la carrosserie de votre voiture.", c: [0] },
        { t: "Un excès de vitesse", c: [1] },
      ],
      explication: "Les infractions graves ou qui touchent toute la société sont poursuivies d'office. Pour les infractions moins graves qui ne touchent que la victime (injure, dommages à la propriété), c'est elle qui décide de porter plainte.",
    },
    {
      id: "n3", type: "choix", sujet: "Ministère public", revoir: "ministere-public",
      q: "Qui dirige l'<b>instruction</b> pénale (l'enquête) ?",
      options: ["Le Ministère public (le procureur), avec la police", "Le juge de police seul", "La victime", "Le Grand Conseil"],
      correct: [0],
      explication: "Depuis 2011, le Ministère public dirige l'enquête dans toute la Suisse ; l'ancien juge d'instruction a disparu.",
    },
    {
      id: "n4", type: "choix", multiple: true, sujet: "Fin de l'instruction", revoir: "ministere-public",
      q: "Comment le Ministère public peut-il terminer l'instruction ? (plusieurs réponses)",
      options: [
        "Par un classement",
        "Par une ordonnance pénale",
        "Par une mise en accusation devant le tribunal",
        "Par une tentative de conciliation",
        "Par une votation populaire",
      ],
      correct: [0, 1, 2],
      explication: "Classement : pas d'infraction ou pas de preuve. Ordonnance pénale : il condamne lui-même (cas simples). Mise en accusation : le tribunal jugera.",
    },
    {
      id: "n5", type: "trous", sujet: "Ordonnance pénale", revoir: "ministere-public",
      q: "Complétez.",
      texte: "Par une ordonnance pénale, le [[*Ministère public|Tribunal fédéral|policier]] peut condamner lui-même l'auteur à une peine privative de liberté de [[*6 mois|2 ans|10 ans]] au maximum. Le condamné qui n'est pas d'accord peut faire [[*opposition|une initiative|une pétition]] : l'affaire va alors devant le tribunal.",
    },
    {
      id: "n6", type: "vf", sujet: "Procédure pénale", revoir: "penale",
      q: "Vrai ou faux ?",
      items: [
        { t: "Un classement signifie que l'affaire s'arrête sans condamnation.", v: true },
        { t: "La police décide seule de la peine.", v: false, note: "La police enquête ; ce sont le Ministère public (ordonnance pénale) ou le tribunal qui condamnent." },
        { t: "Le juge d'instruction a été remplacé par le Ministère public en 2011.", v: true, note: "Code de procédure pénale suisse, entré en vigueur le 1er janvier 2011." },
        { t: "Une ordonnance pénale peut prononcer une peine de 3 ans de prison.", v: false, note: "Au maximum 6 mois de peine privative de liberté." },
      ],
    },
    {
      id: "n7", type: "choix", sujet: "Tribunaux pénaux", revoir: "tribunaux-penaux",
      q: "Dans le canton de Fribourg, qui juge en 1<sup>re</sup> instance les cas pénaux <b>les moins graves</b> ?",
      options: ["Le juge de police", "Le tribunal pénal d'arrondissement", "Le Tribunal fédéral", "Le Conseil communal"],
      correct: [0],
      explication: "Le juge de police juge seul les cas moins graves ; le tribunal pénal d'arrondissement (plusieurs juges) les cas graves. Le Tribunal pénal économique juge la criminalité économique importante.",
    },
    {
      id: "n8", type: "ouverte", sujet: "Classement ou ordonnance", revoir: "ministere-public",
      q: "Quelle est la différence entre un <b>classement</b> et une <b>ordonnance pénale</b> ?",
      modele: "Avec un <b>classement</b>, l'affaire est terminée <b>sans condamnation</b> (pas d'infraction, pas de preuve suffisante…). Avec une <b>ordonnance pénale</b>, le Ministère public <b>condamne</b> lui-même l'auteur, sans procès, pour les cas simples (au maximum 6 mois de peine privative de liberté).",
    },
    {
      id: "n9", type: "choix", sujet: "Procédure pénale", revoir: "penale",
      q: "Après une plainte pour injure, quelle est l'étape suivante ?",
      options: [
        "Le Ministère public ouvre une instruction, avec l'aide de la police",
        "Le Tribunal fédéral rend immédiatement un jugement",
        "La victime fixe elle-même la peine",
        "Une votation populaire est organisée",
      ],
      correct: [0],
      explication: "La plainte déclenche la poursuite. Ensuite, la procédure est la même que pour une infraction poursuivie d'office.",
    },

    /* ============ 5. PROCÉDURE ADMINISTRATIVE ============ */
    {
      id: "a1", type: "choix", sujet: "Procédure administrative", revoir: "administrative",
      q: "Laquelle de ces situations commence par une <b>décision de l'administration</b> ?",
      options: [
        "Le Service des contributions envoie votre taxation d'impôt",
        "Votre voisin vous réclame 500 francs",
        "Un cambrioleur est arrêté",
        "Un couple se sépare",
      ],
      correct: [0],
      explication: "La taxation est une décision de l'administration cantonale. Si vous n'êtes pas d'accord, vous pouvez la contester.",
    },
    {
      id: "a2", type: "choix", sujet: "Recours administratif", revoir: "administrative",
      q: "Contre une décision <b>cantonale</b>, quelle est la dernière instance de recours ?",
      options: ["Le Tribunal fédéral, à Lausanne", "Le Tribunal administratif fédéral, à Saint-Gall", "Le Conseil fédéral", "Le préfet"],
      correct: [0],
      explication: "Décision communale ou cantonale : autorité de recours cantonale, puis Tribunal cantonal, puis Tribunal fédéral. Le Tribunal administratif fédéral juge les décisions de l'administration fédérale.",
    },
    {
      id: "a3", type: "choix", sujet: "Recours administratif", revoir: "administrative",
      q: "Le Secrétariat d'État aux migrations (administration fédérale) refuse une demande d'asile. Où peut-on recourir ?",
      options: ["Au Tribunal administratif fédéral, à Saint-Gall", "Au tribunal civil d'arrondissement", "Au juge de police", "Au Tribunal pénal fédéral, à Bellinzone"],
      correct: [0],
      explication: "Le Tribunal administratif fédéral juge les recours contre les décisions de l'administration fédérale.",
    },
    {
      id: "a4", type: "vf", sujet: "Procédure administrative", revoir: "administrative",
      q: "Vrai ou faux ?",
      items: [
        { t: "En procédure administrative, on conteste une décision déjà prise.", v: true },
        { t: "On peut contester une décision administrative quand on veut, sans délai.", v: false, note: "Il faut respecter le délai indiqué dans la décision (souvent 30 jours)." },
        { t: "La procédure administrative commence par une tentative de conciliation.", v: false, note: "La conciliation appartient à la procédure civile." },
      ],
    },
    {
      id: "a5", type: "choix", sujet: "Ordre des recours", revoir: "administrative",
      q: "La commune refuse votre permis de construire. Dans quel ordre pouvez-vous recourir ?",
      options: [
        "Autorité de recours cantonale (p. ex. le préfet) → Tribunal cantonal → Tribunal fédéral",
        "Tribunal fédéral → Tribunal cantonal → préfet",
        "Juge de police → tribunal pénal d'arrondissement → Tribunal fédéral",
        "Conciliation → tribunal civil d'arrondissement → Tribunal cantonal",
      ],
      correct: [0],
      explication: "On remonte les instances une à une. La dernière instance est le Tribunal fédéral.",
    },

    /* ============ 6. SYNTHÈSE ============ */
    {
      id: "s1", type: "tableau", sujet: "Une histoire, trois procédures", revoir: "synthese",
      q: "Sarah roule à 150 km/h sur l'autoroute et emboutit la voiture de Jean. Quelle procédure correspond à chaque élément ?",
      colonnes: ["Civile", "Pénale", "Administrative"],
      lignes: [
        { t: "Sarah est condamnée à une amende pour excès de vitesse.", c: [1] },
        { t: "Jean exige que Sarah lui rembourse la réparation de sa voiture.", c: [0] },
        { t: "L'Office de la circulation retire le permis de conduire de Sarah.", c: [2] },
      ],
      explication: "Un seul événement peut déclencher les trois procédures, chacune avec ses propres parties et ses propres autorités.",
    },
    {
      id: "s2", type: "ouverte", sujet: "Une histoire, trois procédures", revoir: "synthese",
      q: "Pour l'histoire de Sarah, indiquez pour chaque procédure qui s'oppose à qui.",
      modele: "<b>Pénale</b> : l'État (le Ministère public) contre Sarah. <b>Civile</b> : Jean contre Sarah (en pratique, souvent son assurance). <b>Administrative</b> : Sarah contre l'Office de la circulation, si elle conteste le retrait de permis.",
    },
    {
      id: "s3", type: "choix", sujet: "Une histoire, trois procédures", revoir: "synthese",
      q: "Jean et Sarah ne s'entendent pas sur le montant des réparations. Quelle est la première étape ?",
      options: ["La conciliation", "L'ordonnance pénale", "Le recours au Tribunal fédéral", "La décision de l'Office de la circulation"],
      correct: [0],
      explication: "C'est un conflit entre deux particuliers : procédure civile, qui commence par une tentative de conciliation.",
    },
    {
      id: "s4", type: "choix", sujet: "Une histoire, trois procédures", revoir: "synthese",
      q: "L'excès de vitesse de Sarah est poursuivi…",
      options: ["d'office", "seulement si Jean dépose plainte", "seulement si Sarah est d'accord", "par l'Office de la circulation"],
      correct: [0],
      explication: "Les infractions à la LCR comme l'excès de vitesse sont poursuivies d'office.",
    },
  ],
};
