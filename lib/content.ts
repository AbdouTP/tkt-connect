/**
 * Tout le contenu du site est ici.
 * Règle : aucun numéro, organisme ou chiffre inventé. Chaque info vient d'une source officielle
 * (listée dans `sources` sur chaque sujet). Vérifié en novembre 2026.
 */

export type Helpline = {
  id: string;
  name: string;
  /** Numéro tel qu'affiché. */
  number: string;
  /** Lien cliquable (tel: ou sms:). */
  href: string;
  /** Texte du bouton. */
  action: string;
  hours: string;
  cost: string;
  anonymous: boolean;
  /** C'est quoi, en une phrase. */
  what: string;
  /** Pourquoi / quand appeler. */
  when: string;
  /** Qui répond (seulement si l'info est publiée par le service). */
  who?: string;
  online?: { label: string; url: string };
};

export const HELPLINES = {
  filSanteJeunes: {
    id: "fil-sante-jeunes",
    name: "Fil Santé Jeunes",
    number: "0 800 235 236",
    href: "tel:+33800235236",
    action: "Appeler",
    hours: "Tous les jours, 9 h – 23 h",
    cost: "Gratuit",
    anonymous: true,
    what: "La ligne des 12-25 ans pour parler de tout : moral, santé, consos, écrans, relations, sexualité.",
    when: "Appelle si quelque chose te prend la tête et que tu ne sais pas à qui en parler. Pas besoin d’avoir « un vrai problème ».",
    online: { label: "Tchat et forum sur filsantejeunes.com", url: "https://www.filsantejeunes.com" },
  },
  droguesInfo: {
    id: "drogues-info-service",
    name: "Drogues Info Service",
    number: "0 800 23 13 13",
    href: "tel:+33800231313",
    action: "Appeler",
    hours: "Tous les jours, 8 h – 2 h",
    cost: "Gratuit",
    anonymous: true,
    what: "Le service public d’information et d’aide sur toutes les drogues : cannabis, proto, cocaïne, ecstasy…",
    when: "Appelle pour une question, si tu as l’impression de ne plus gérer, ou si un pote t’inquiète. On peut aussi te donner l’adresse d’une consultation gratuite près de chez toi.",
    online: { label: "Chat et infos sur drogues-info-service.fr", url: "https://www.drogues-info-service.fr" },
  },
  ecouteCannabis: {
    id: "ecoute-cannabis",
    name: "Écoute Cannabis",
    number: "0 980 980 940",
    href: "tel:+33980980940",
    action: "Appeler",
    hours: "Tous les jours, 8 h – 2 h",
    cost: "Prix d’un appel normal, pas surtaxé",
    anonymous: true,
    what: "Une ligne dédiée au cannabis, pour les personnes qui consomment et pour leur entourage.",
    when: "Appelle si tu fumes plus que prévu, si tu veux réduire ou arrêter, ou si tu as eu un bad trip qui t’a fait peur.",
    online: { label: "Infos sur drogues-info-service.fr", url: "https://www.drogues-info-service.fr" },
  },
  alcoolInfo: {
    id: "alcool-info-service",
    name: "Alcool Info Service",
    number: "0 980 980 930",
    href: "tel:+33980980930",
    action: "Appeler",
    hours: "Tous les jours, 8 h – 2 h",
    cost: "Prix d’un appel normal, pas surtaxé",
    anonymous: true,
    what: "Le service public d’information et d’aide sur l’alcool, pour toi ou pour un proche.",
    when: "Appelle si tu bois plus que tu ne voudrais, si les soirées finissent souvent mal, ou si l’alcool d’un proche te pèse.",
    online: { label: "Chat et infos sur alcool-info-service.fr", url: "https://www.alcool-info-service.fr" },
  },
  tabacInfo: {
    id: "tabac-info-service",
    name: "Tabac Info Service",
    number: "39 89",
    href: "tel:3989",
    action: "Appeler",
    hours: "Du lundi au samedi, 8 h – 20 h",
    cost: "Service gratuit, prix d’un appel normal",
    anonymous: false,
    what: "La ligne pour arrêter de fumer ou de vapoter, avec un suivi personnalisé.",
    when: "Appelle si tu veux arrêter ou réduire. Un tabacologue peut te suivre sur plusieurs rendez-vous téléphoniques.",
    who: "Des tabacologues",
    online: { label: "Appli et conseils sur tabac-info-service.fr", url: "https://www.tabac-info-service.fr" },
  },
  joueursInfo: {
    id: "joueurs-info-service",
    name: "Joueurs Info Service",
    number: "09 74 75 13 13",
    href: "tel:+33974751313",
    action: "Appeler",
    hours: "Tous les jours, 8 h – 2 h",
    cost: "Prix d’un appel normal, pas surtaxé",
    anonymous: true,
    what: "Le service public d’aide pour les jeux d’argent : paris sportifs, casino en ligne, poker, grattage, loto.",
    when: "Appelle si tu mises plus que prévu, si tu rejoues pour te refaire, si tu caches tes pertes, ou si un proche joue trop. Attention : ce n’est pas la ligne pour les jeux vidéo.",
    online: { label: "Chat et tests sur joueurs-info-service.fr", url: "https://www.joueurs-info-service.fr" },
  },
  e3018: {
    id: "3018",
    name: "3018",
    number: "3018",
    href: "tel:3018",
    action: "Appeler",
    hours: "Tous les jours, 9 h – 23 h",
    cost: "Gratuit",
    anonymous: true,
    what: "Le numéro national contre le harcèlement, le cyberharcèlement et les violences en ligne.",
    when: "Appelle si on te harcèle, si une photo ou une vidéo de toi circule, ou si tu es témoin. Le 3018 peut faire supprimer des contenus ou des comptes.",
    who: "Des psychologues et des juristes",
    online: { label: "Tchat sur l’appli 3018 (infos sur e-enfance.org)", url: "https://e-enfance.org/besoin-daide/" },
  },
  // Urgences
  samu: {
    id: "15",
    name: "SAMU",
    number: "15",
    href: "tel:15",
    action: "Appeler le 15",
    hours: "24 h/24",
    cost: "Gratuit",
    anonymous: false,
    what: "Urgence médicale.",
    when: "Quelqu’un ne répond plus, respire mal, a fait un malaise, a trop bu ou trop consommé.",
  },
  urgenceEurope: {
    id: "112",
    name: "Numéro d’urgence européen",
    number: "112",
    href: "tel:112",
    action: "Appeler le 112",
    hours: "24 h/24",
    cost: "Gratuit",
    anonymous: false,
    what: "Toutes les urgences, partout en Europe, même sans crédit.",
    when: "Danger immédiat, accident, agression : si tu ne sais pas quel numéro appeler.",
  },
  sourds: {
    id: "114",
    name: "Urgence par SMS",
    number: "114",
    href: "sms:114",
    action: "Envoyer un SMS",
    hours: "24 h/24",
    cost: "Gratuit",
    anonymous: false,
    what: "Les urgences par SMS, tchat ou visio, pour les personnes sourdes ou malentendantes.",
    when: "Tu ne peux pas parler ou entendre au téléphone et tu as besoin des secours.",
  },
  suicide: {
    id: "3114",
    name: "Prévention du suicide",
    number: "3114",
    href: "tel:3114",
    action: "Appeler le 3114",
    hours: "24 h/24, 7 j/7",
    cost: "Gratuit",
    anonymous: false,
    what: "Le numéro national de prévention du suicide.",
    when: "Tu as des idées noires, tu penses à mourir, ou tu t’inquiètes pour quelqu’un.",
    online: { label: "3114.fr", url: "https://3114.fr" },
  },
  enfance: {
    id: "119",
    name: "Allô 119",
    number: "119",
    href: "tel:119",
    action: "Appeler le 119",
    hours: "24 h/24, 7 j/7",
    cost: "Gratuit",
    anonymous: false,
    what: "Pour les enfants et ados en danger ou en risque de l’être, et pour les adultes inquiets.",
    when: "Tu subis des violences, chez toi ou ailleurs, ou tu penses qu’un mineur est en danger. Tchat pour les jeunes jusqu’à 21 ans.",
    online: { label: "allo119.gouv.fr", url: "https://www.allo119.gouv.fr" },
  },
} satisfies Record<string, Helpline>;

export type HelplineKey = keyof typeof HELPLINES;

export const EMERGENCY: HelplineKey[] = ["samu", "urgenceEurope", "suicide", "sourds", "enfance"];

export const HELPLINE_GROUPS: { title: string; intro: string; keys: HelplineKey[] }[] = [
  {
    title: "Consos et addictions",
    intro: "Pour une question, un doute, une envie d’arrêter, ou un proche qui t’inquiète.",
    keys: ["droguesInfo", "ecouteCannabis", "alcoolInfo", "tabacInfo", "joueursInfo"],
  },
  {
    title: "Pour parler de tout",
    intro: "Quand ça ne va pas, même si tu ne sais pas trop pourquoi.",
    keys: ["filSanteJeunes"],
  },
  {
    title: "Réseaux et harcèlement",
    intro: "Quand ce qui se passe en ligne te fait du mal.",
    keys: ["e3018"],
  },
];

export type Video = {
  youtubeId: string;
  title: string;
  author: string;
  note?: string;
};

export type Topic = {
  slug: string;
  title: string;
  /** Nom court pour les menus. */
  label: string;
  /** Phrase d'accroche. */
  hook: string;
  /** Message « pression des potes » utilisé sur l'accueil. */
  pressure: string;
  intro: string;
  law: string[];
  why: string[];
  risks: { title: string; text: string }[];
  myths: { heard: string; real: string }[];
  reflexes?: { title: string; items: string[] };
  signs: string[];
  helplines: HelplineKey[];
  video?: Video;
  sources: { label: string; url: string }[];
};

export const TOPICS: Topic[] = [
  {
    slug: "puff",
    title: "La puff et la vape",
    label: "Puff et vape",
    hook: "Goût mangue, nicotine bien réelle.",
    pressure: "Tiens, goûte ma puff, c’est goût mangue",
    intro:
      "La puff, c’est une cigarette électronique jetable, souvent colorée et parfumée (fruit, bonbon, soda). Derrière le goût sucré, la plupart contiennent de la nicotine : la même substance qui rend accro à la cigarette.",
    law: [
      "Depuis le 26 février 2025, vendre ou offrir des puffs est interdit en France.",
      "La vente de cigarettes électroniques et de liquides est interdite aux moins de 18 ans.",
    ],
    why: [
      "Le goût sucré fait oublier la nicotine",
      "Tout le monde en a dans le groupe",
      "Facile à cacher, discret",
      "On pense que c’est moins grave que la clope",
      "Pour gérer le stress",
    ],
    risks: [
      {
        title: "Tu deviens accro vite",
        text: "La nicotine crée une dépendance, et elle s’installe d’autant plus facilement que tu es jeune. Beaucoup de puffs étaient dosées au maximum autorisé.",
      },
      {
        title: "Le manque te gâche la journée",
        text: "Sans ta dose : nervosité, difficultés à te concentrer, envie qui revient sans arrêt. Ce n’est pas toi qui es stressé, c’est le manque.",
      },
      {
        title: "Ta gorge et tes poumons trinquent",
        text: "Toux, gorge irritée, souffle plus court quand tu fais du sport.",
      },
      {
        title: "La porte d’entrée vers la clope",
        text: "Une fois habitué à la nicotine, passer à la cigarette devient plus facile. C’est exactement ce que les autorités de santé redoutent.",
      },
    ],
    myths: [
      {
        heard: "C’est juste de la vapeur qui sent bon.",
        real: "La plupart contiennent de la nicotine. Le parfum sert à rendre ça agréable, pas inoffensif.",
      },
      {
        heard: "J’arrête quand je veux.",
        real: "C’est ce que pensent presque tous ceux qui sont devenus dépendants. La nicotine agit avant que tu t’en rendes compte.",
      },
    ],
    signs: [
      "Tu cherches ta puff dès le réveil",
      "Tu deviens irritable quand tu n’en as pas",
      "Tu en prends même quand tu n’en as pas envie",
      "Tu as essayé d’arrêter sans y arriver",
    ],
    helplines: ["tabacInfo", "filSanteJeunes"],
    sources: [
      {
        label: "Service-public.fr : la vente de cigarettes électroniques jetables est interdite",
        url: "https://www.service-public.gouv.fr/particuliers/actualites/A18103",
      },
      { label: "Tabac Info Service", url: "https://www.tabac-info-service.fr" },
      { label: "Agence régionale de santé Île-de-France", url: "https://www.iledefrance.ars.sante.fr" },
    ],
  },
  {
    slug: "reseaux-sociaux",
    title: "Les réseaux sociaux",
    label: "Réseaux sociaux",
    hook: "Gratuit ? C’est ton temps qui paie.",
    pressure: "Regarde vite fait, c’est 5 minutes",
    intro:
      "TikTok, Insta, Snap, YouTube… Les réseaux, ce n’est pas le mal. Mais ils sont conçus pour te garder le plus longtemps possible : notifications, vidéos qui s’enchaînent, scroll sans fin. Plus tu restes, plus ils gagnent d’argent.",
    law: [
      "Le cyberharcèlement est puni par la loi. Dans un harcèlement en groupe, chaque participant peut être poursuivi, même pour un seul commentaire, partage ou like.",
      "Le 3018 peut faire supprimer un contenu ou un compte qui te harcèle.",
    ],
    why: [
      "Peur de rater quelque chose",
      "L’ennui, le soir dans le lit",
      "Les likes font du bien sur le moment",
      "L’algorithme sait ce qui te retient",
      "Fuir ce qui ne va pas",
    ],
    risks: [
      {
        title: "Tu dors moins, et moins bien",
        text: "Le scroll du soir repousse l’heure du coucher. Le lendemain : fatigue, humeur en vrac, concentration à zéro.",
      },
      {
        title: "Tu te compares à des vies retouchées",
        text: "Filtres, angles, meilleurs moments : se comparer à ça en permanence peut faire baisser la confiance en soi.",
      },
      {
        title: "Le harcèlement te suit partout",
        text: "En ligne, ça ne s’arrête pas à la sortie des cours. Selon l’association e-Enfance, plus d’un jeune sur trois a déjà été confronté au harcèlement ou au cyberharcèlement.",
      },
      {
        title: "Tu perds des heures sans t’en rendre compte",
        text: "Temps de devoirs, de sport, de potes en vrai : c’est souvent là que le temps d’écran est pris.",
      },
    ],
    myths: [
      {
        heard: "Je scrolle juste deux minutes.",
        real: "Les applis sont pensées pour que tu ne voies pas le temps passer. Regarde ton temps d’écran réel : il surprend souvent.",
      },
      {
        heard: "Un like, ce n’est pas du harcèlement.",
        real: "Dans un raid, un like ou un partage suffit pour être poursuivi. Et pour la personne visée, chaque like compte.",
      },
    ],
    signs: [
      "Tu prends ton téléphone sans même y penser",
      "Tu te couches de plus en plus tard à cause des écrans",
      "Tu te sens mal après avoir scrollé",
      "Ce qui se passe en ligne te fait peur ou te fait honte",
    ],
    helplines: ["e3018", "filSanteJeunes"],
    sources: [
      {
        label: "Association e-Enfance / 3018 : harcèlement et cyberharcèlement",
        url: "https://e-enfance.org/wp-content/uploads/2026/09/Fiche-rubrique-harcelement-cyberharcelement.pdf",
      },
      {
        label: "Association e-Enfance / 3018 : livret hyperconnexion",
        url: "https://e-enfance.org/wp-content/uploads/2026/03/Livret_Hyperconnexion_web.pdf",
      },
      { label: "Fil Santé Jeunes", url: "https://www.filsantejeunes.com" },
    ],
  },
  {
    slug: "tabac",
    title: "Le tabac",
    label: "Tabac",
    hook: "Ce n’est pas toi qui fumes la clope. C’est elle qui te tient.",
    pressure: "Tire une taffe, ça va te détendre",
    intro:
      "Une cigarette, c’est de la nicotine, qui rend dépendant, et une fumée pleine de substances toxiques, dont beaucoup provoquent des cancers. En France, le tabac tue environ 75 000 personnes par an.",
    law: [
      "La vente de tabac est interdite aux moins de 18 ans.",
      "Il est interdit de fumer dans les lieux publics fermés et dans les établissements scolaires.",
    ],
    why: [
      "Faire comme les potes",
      "Se donner un style, faire plus grand",
      "Des parents ou des frères et sœurs qui fument",
      "Croire que ça calme le stress",
      "La curiosité",
    ],
    risks: [
      {
        title: "Tu deviens dépendant",
        text: "Plus on commence jeune, plus on a de risques de fumer longtemps. La plupart des fumeurs adultes ont commencé ado.",
      },
      {
        title: "Ton souffle et ton corps le sentent vite",
        text: "Essoufflement au sport, toux, haleine, dents et doigts qui jaunissent, peau plus terne.",
      },
      {
        title: "Ça te coûte une fortune",
        text: "Un paquet par semaine, c’est plusieurs centaines d’euros par an qui partent en fumée.",
      },
      {
        title: "Les maladies arrivent plus tard",
        text: "Cancers, infarctus, maladies des poumons : elles mettent des années à apparaître, c’est pour ça qu’on les sous-estime.",
      },
    ],
    myths: [
      {
        heard: "Quelques clopes en soirée, ça ne compte pas.",
        real: "Il n’y a pas de petite consommation sans risque. Et les « clopes de soirée » sont souvent le début d’une habitude.",
      },
      {
        heard: "Fumer, ça déstresse.",
        real: "La cigarette calme surtout… le manque de cigarette. Les ex-fumeurs disent souvent qu’ils sont moins stressés après avoir arrêté.",
      },
    ],
    signs: [
      "Tu fumes dès le matin",
      "Tu prévois toujours d’avoir des clopes sur toi",
      "Tu sors fumer même quand il fait froid ou que tu es malade",
      "Tu as déjà essayé d’arrêter",
    ],
    helplines: ["tabacInfo", "filSanteJeunes"],
    video: {
      youtubeId: "c45OdCtzZmE",
      title: "J’arrête de fumer, pour me sentir plus libre",
      author: "Santé publique France",
    },
    sources: [
      { label: "Santé publique France : le tabagisme chez les jeunes", url: "https://www.santepubliquefrance.fr/tabac/le-tabagisme-chez-les-jeunes-de-15-30-ans" },
      { label: "Santé publique France : outils tabac", url: "https://www.santepubliquefrance.fr/tabac/outils" },
      { label: "Tabac Info Service", url: "https://www.tabac-info-service.fr" },
    ],
  },
  {
    slug: "cannabis",
    title: "Le cannabis (shit, beuh)",
    label: "Cannabis",
    hook: "Naturel ne veut pas dire sans danger.",
    pressure: "Fais tourner, c’est que de la beuh",
    intro:
      "Le cannabis se fume sous forme de résine (le shit) ou d’herbe (la beuh). Sa substance active, le THC, agit sur le cerveau. Et les produits vendus aujourd’hui sont beaucoup plus dosés en THC qu’avant.",
    law: [
      "Consommer, acheter, transporter ou vendre du cannabis est interdit en France, même en petite quantité.",
      "Conduire après avoir consommé du cannabis est un délit.",
    ],
    why: [
      "Se détendre, décompresser",
      "Faire comme le groupe",
      "Oublier les soucis",
      "S’endormir plus facilement",
      "La curiosité",
    ],
    risks: [
      {
        title: "Ta mémoire et ta concentration décrochent",
        text: "Le cannabis perturbe la mémoire, l’attention et la prise de décision. Chez les ados et jeunes adultes, dont le cerveau se développe encore, les effets peuvent durer.",
      },
      {
        title: "Le bad trip",
        text: "Angoisse, cœur qui s’emballe, impression d’être observé, malaise. Ça arrive même à ceux qui « ont l’habitude ».",
      },
      {
        title: "Tes poumons prennent plus qu’avec une clope",
        text: "Selon Santé publique France, la fumée de cannabis contient plus de substances toxiques que celle du tabac.",
      },
      {
        title: "Ta santé mentale peut basculer",
        text: "Chez certaines personnes, surtout quand on commence jeune, le cannabis peut déclencher ou aggraver des troubles psychiques graves.",
      },
      {
        title: "La dépendance s’installe sans bruit",
        text: "D’abord le week-end, puis le soir pour dormir, puis tous les jours : beaucoup ne voient pas le moment où ça a basculé.",
      },
    ],
    myths: [
      {
        heard: "C’est naturel, donc pas dangereux.",
        real: "Le THC agit directement sur ton cerveau, naturel ou pas. Et les taux de THC ont fortement augmenté.",
      },
      {
        heard: "Un joint, c’est moins grave qu’une clope.",
        real: "La fumée de cannabis contient plus de substances toxiques que celle du tabac. Et un joint contient souvent du tabac en plus.",
      },
    ],
    signs: [
      "Tu fumes seul, plus seulement entre potes",
      "Tu as besoin d’un joint pour dormir ou te détendre",
      "Tu as du mal à te concentrer en cours ou au travail",
      "Tu dépenses plus que prévu",
    ],
    helplines: ["ecouteCannabis", "droguesInfo", "filSanteJeunes"],
    video: {
      youtubeId: "Rd6rtLbxA5s",
      title: "L’avis de l’expert : cannabis et concentration",
      author: "Santé publique France",
      note: "Version avec interprète en langue des signes (LSF).",
    },
    sources: [
      { label: "Santé publique France : le cannabis, l’info accessible à tous", url: "https://www.santepubliquefrance.fr/linfo-accessible-a-tous/cannabis" },
      { label: "Drogues Info Service", url: "https://www.drogues-info-service.fr" },
    ],
  },
  {
    slug: "proto",
    title: "Le proto (les ballons)",
    label: "Proto",
    hook: "Deux minutes de rire. Parfois des mois pour s’en remettre.",
    pressure: "Prends un ballon, c’est juste pour rigoler",
    intro:
      "Le protoxyde d’azote, ou « proto », est le gaz des cartouches de siphon à chantilly. On l’inhale dans un ballon pour un fou rire et une sensation d’ivresse qui durent deux à trois minutes. Le problème, c’est ce qu’il laisse après.",
    law: [
      "La vente de protoxyde d’azote aux mineurs est interdite depuis 2021.",
      "Inciter un mineur à en consommer est puni par la loi.",
    ],
    why: [
      "L’effet est rapide et marrant",
      "C’est pas cher et facile à trouver",
      "En soirée, tout le monde en prend",
      "On croit que c’est juste du gaz inoffensif",
    ],
    risks: [
      {
        title: "Ton cerveau manque d’oxygène",
        text: "Inhaler du gaz pur, c’est autant d’air que tu ne respires pas. Risque de perte de connaissance et d’asphyxie.",
      },
      {
        title: "Tes nerfs peuvent être abîmés",
        text: "Fourmillements, mains et pieds qui ne sentent plus rien, difficultés à marcher, jusqu’à la paralysie. Certaines personnes gardent des séquelles.",
      },
      {
        title: "Brûlures et chutes",
        text: "Le gaz sort glacé et peut brûler lèvres et gorge. Les vertiges font tomber, parfois gravement.",
      },
      {
        title: "Tu peux en devenir dépendant",
        text: "Certains passent du ballon de soirée aux bonbonnes entières, tous les jours.",
      },
    ],
    myths: [
      {
        heard: "C’est juste le gaz de la chantilly.",
        real: "Dans un siphon, il sert à cuisiner. Inhalé, il prive ton cerveau d’oxygène et peut abîmer ta moelle épinière.",
      },
      {
        heard: "Ça dure deux minutes, donc ce n’est pas grave.",
        real: "L’effet est court, les dégâts ne le sont pas toujours. Les problèmes neurologiques peuvent apparaître après plusieurs prises.",
      },
    ],
    reflexes: {
      title: "Si quelqu’un fait un malaise",
      items: [
        "Appelle le 15 ou le 112 tout de suite.",
        "Ne le laisse pas seul.",
        "S’il est inconscient mais respire, mets-le sur le côté (position latérale de sécurité).",
      ],
    },
    signs: [
      "Tu en prends à chaque soirée, ou même sans soirée",
      "Tu as des fourmillements dans les mains ou les pieds",
      "Tu achètes des bonbonnes plutôt que des cartouches",
      "Tu as du mal à t’arrêter une fois lancé",
    ],
    helplines: ["droguesInfo", "filSanteJeunes"],
    video: {
      youtubeId: "4KaXkVNOYJ0",
      title: "Le proto, c’est trop risqué d’en rire !",
      author: "Parlons Proto (ARS Hauts-de-France et Île-de-France)",
    },
    sources: [
      { label: "Parlons Proto, campagne des ARS", url: "https://www.parlons-proto.fr" },
      { label: "Drogues Info Service", url: "https://www.drogues-info-service.fr" },
    ],
  },
  {
    slug: "alcool",
    title: "L’alcool",
    label: "Alcool",
    hook: "Bien tenir l’alcool ne protège de rien.",
    pressure: "Allez, un dernier verre !",
    intro:
      "L’alcool est légal pour les majeurs, mais c’est une drogue : il agit sur ton cerveau et ton corps dès le premier verre. En France, il cause près de 41 000 décès par an, et en 2022, 81 % des jeunes de 17 ans l’avaient déjà testé.",
    law: [
      "La vente d’alcool est interdite aux moins de 18 ans.",
      "Avec un permis probatoire, la limite est de 0,2 g/l de sang : en pratique, zéro verre avant de conduire.",
    ],
    why: [
      "C’est la norme en soirée",
      "Se sentir moins timide",
      "Faire comme les autres, ne pas passer pour le relou",
      "Oublier une mauvaise journée",
    ],
    risks: [
      {
        title: "Le coma éthylique",
        text: "Boire beaucoup en peu de temps peut faire perdre connaissance et empêcher de respirer correctement. C’est une urgence vitale.",
      },
      {
        title: "Les soirées qui dérapent",
        text: "Accidents, bagarres, rapports sexuels non voulus ou non protégés, photos regrettées : l’alcool fait baisser la vigilance.",
      },
      {
        title: "Les trous noirs",
        text: "Ne plus se souvenir de sa soirée, c’est le signe que le cerveau a été débordé.",
      },
      {
        title: "La dépendance et les maladies",
        text: "L’alcool favorise plusieurs cancers et maladies du foie et du cœur. Et l’habitude de boire à chaque occasion peut devenir un besoin.",
      },
    ],
    myths: [
      {
        heard: "Je tiens bien l’alcool.",
        real: "Tenir l’alcool veut surtout dire que ton corps s’y habitue. C’est un signal d’alerte, pas une protection.",
      },
      {
        heard: "Un café ou une douche froide, et ça repart.",
        real: "Seul le temps fait baisser l’alcool dans le sang. Ni café, ni douche, ni sport n’accélèrent les choses.",
      },
    ],
    reflexes: {
      title: "Si un pote est mal en soirée",
      items: [
        "Il ne répond plus ou respire mal : appelle le 15 ou le 112 direct.",
        "Ne le laisse jamais seul pour « cuver ».",
        "S’il est inconscient mais respire, mets-le sur le côté (position latérale de sécurité).",
        "Et pour toi : mange avant, bois de l’eau, garde un œil sur tes potes.",
      ],
    },
    signs: [
      "Tu bois pour être à l’aise, plus pour le goût",
      "Tu as souvent des trous de mémoire",
      "Tu bois plus que ce que tu avais prévu",
      "On t’a déjà fait des remarques sur ta façon de boire",
    ],
    helplines: ["alcoolInfo", "filSanteJeunes"],
    video: {
      youtubeId: "c5zMWsGb9R8",
      title: "Appeler direct les secours si ton pote est en bad, c’est la base",
      author: "Santé publique France",
    },
    sources: [
      {
        label: "Santé publique France : campagne « C’est la base » pour les 17-25 ans",
        url: "https://www.santepubliquefrance.fr/alcool-1/campagne-cest-la-base-a-destination-des-jeunes-de-17-25-ans",
      },
      { label: "Alcool Info Service", url: "https://www.alcool-info-service.fr" },
    ],
  },
  {
    slug: "jeux-video",
    title: "Les jeux vidéo",
    label: "Jeux vidéo",
    hook: "Le jeu est fait pour te garder. À toi de garder la main.",
    pressure: "Encore une game et on arrête",
    intro:
      "Jouer, c’est cool, et jouer beaucoup ne veut pas dire être accro. Mais l’Organisation mondiale de la santé reconnaît le « trouble du jeu vidéo » : quand on perd le contrôle, que le jeu passe avant tout le reste et qu’on continue malgré les problèmes.",
    law: [
      "Chaque jeu a une classification par âge (PEGI), affichée sur la boîte ou la boutique en ligne.",
      "Les achats dans les jeux (skins, loot boxes, passes) se paient avec de l’argent réel.",
    ],
    why: [
      "Les récompenses et missions quotidiennes",
      "Retrouver ses potes en ligne",
      "S’évader quand ça ne va pas",
      "Ne pas vouloir perdre son rang",
    ],
    risks: [
      {
        title: "Tes nuits raccourcissent",
        text: "« Encore une partie » à 2 h du matin, c’est la fatigue et l’humeur en vrac le lendemain.",
      },
      {
        title: "Le reste passe au second plan",
        text: "Cours, boulot, sport, famille, potes en vrai : quand tout tourne autour du jeu, c’est un signal.",
      },
      {
        title: "Tu dépenses sans compter",
        text: "Skins, loot boxes, passes de combat : les petits achats s’additionnent vite. Les loot boxes fonctionnent comme un tirage au sort.",
      },
      {
        title: "Tu t’énerves quand tu ne joues pas",
        text: "Irritabilité, besoin d’y retourner, impossible de penser à autre chose.",
      },
    ],
    myths: [
      {
        heard: "Je joue beaucoup, donc je suis accro.",
        real: "Pas forcément. Le problème, c’est quand tu n’arrives plus à t’arrêter et que ça abîme ta vie depuis des mois.",
      },
      {
        heard: "Les skins, ce n’est pas vraiment de l’argent.",
        real: "Si, c’est de l’argent réel. Regarde le total de tes achats sur un an.",
      },
    ],
    signs: [
      "Tu n’arrives pas à t’arrêter quand tu l’avais décidé",
      "Le jeu passe avant le reste (cours, sommeil, potes)",
      "Tu continues alors que ça pose des problèmes",
      "Tu mens sur ton temps de jeu ou tes dépenses",
    ],
    helplines: ["filSanteJeunes", "droguesInfo"],
    sources: [
      {
        label: "Organisation mondiale de la santé : le trouble du jeu vidéo (en anglais)",
        url: "https://www.who.int/standards/classifications/frequently-asked-questions/gaming-disorder",
      },
      { label: "Fil Santé Jeunes", url: "https://www.filsantejeunes.com" },
      { label: "Drogues Info Service : trouver une consultation jeunes", url: "https://www.drogues-info-service.fr" },
    ],
  },
  {
    slug: "jeux-d-argent",
    title: "Les jeux d’argent et les paris",
    label: "Jeux d’argent",
    hook: "Sur la durée, c’est toujours le site qui gagne.",
    pressure: "Mise 10 balles, tu doubles direct",
    intro:
      "Paris sportifs, casino en ligne, poker, grattage, loto… Les paris sportifs touchent surtout les jeunes adultes : 64 % des parieurs sportifs ont entre 18 et 34 ans. Et environ 15 parieurs sportifs sur 100 ont une pratique à risque.",
    law: [
      "Les jeux d’argent sont interdits aux moins de 18 ans, en ligne comme au bureau de tabac.",
      "Parier sur l’e-sport est interdit en France, et les sites non autorisés par l’Autorité nationale des jeux sont illégaux.",
    ],
    why: [
      "Les pubs et les influenceurs partout",
      "Croire qu’on peut gagner parce qu’on connaît le foot",
      "L’adrénaline pendant le match",
      "L’envie d’argent facile",
      "Les potes qui parient",
    ],
    risks: [
      {
        title: "L’illusion de contrôle",
        text: "Connaître son sport donne l’impression de pouvoir prédire les matchs. En réalité, le hasard pèse lourd, et les cotes sont calculées pour que l’opérateur gagne.",
      },
      {
        title: "Rejouer pour se refaire",
        text: "Après une perte, on remise pour récupérer. C’est le mécanisme qui fait plonger, et il est bien connu.",
      },
      {
        title: "Dettes et mensonges",
        text: "Emprunter, cacher ses pertes, mentir à ses proches : les problèmes d’argent arrivent vite.",
      },
      {
        title: "Ton moral et ton sommeil",
        text: "Stress, insomnies, isolement, déprime : les conséquences touchent toute ta vie, pas seulement ton compte.",
      },
    ],
    myths: [
      {
        heard: "Je connais le foot, donc je vais gagner.",
        real: "Même les parieurs très expérimentés ne gagnent pas sur la durée. Le modèle des sites repose sur tes pertes.",
      },
      {
        heard: "Je vais me refaire.",
        real: "Rejouer pour récupérer ses pertes est l’un des premiers signes d’un jeu qui devient problématique.",
      },
    ],
    signs: [
      "Tu mises plus que ce que tu avais prévu",
      "Tu rejoues pour récupérer ce que tu as perdu",
      "Tu caches tes paris ou tes pertes",
      "Tu empruntes de l’argent pour jouer",
    ],
    helplines: ["joueursInfo", "filSanteJeunes"],
    sources: [
      { label: "Santé.fr : paris sportifs, connaître les risques", url: "https://www.sante.fr/node/20057331" },
      { label: "Joueurs Info Service", url: "https://www.joueurs-info-service.fr" },
      { label: "Autorité nationale des jeux (ANJ)", url: "https://anj.fr" },
    ],
  },
];

export function getTopic(slug: string) {
  return TOPICS.find((t) => t.slug === slug);
}
