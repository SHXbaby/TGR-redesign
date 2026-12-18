// Données structurées à partir des rubriques publiques réelles du portail TGR
// (Contenus de démonstration locaux — zéro publicité, zéro parcours réel de connexion/paiement)
// Mention obligatoire : Prototype non officiel - exercice interne

export const INSTITUTION_INFO = {
  nameFr: 'Trésorerie Générale du Royaume',
  nameAr: 'الخزينة العامة للمملكة',
  nameAmazigh: 'ⵜⴰⵎⵀⵍⴰ ⵜⴰⵎⴰⵜⴰⵢⵜ ⵏ ⵜⵖⵣⵉⵏⵜ',
  ministry: 'Ministère de l’Économie et des Finances · Royaume du Maroc',
  address: 'Rue Al Andaloussia, Hay Riad, Rabat',
  postalBox: 'Boîte postale n° 21495 – Avenue Annakhil, Hay Riad, Rabat',
  phone: '05 37 57 81 90',
  hours: 'Lundi au vendredi · 08h30 – 16h30',
  disclaimerShort: 'Prototype non officiel - exercice interne',
  disclaimerFull:
    'Simulation front-end interne (Wonderful & Co). Ce prototype n’est pas le portail officiel de la TGR et ne collecte aucune donnée personnelle ou bancaire.',
};

// Présentation institutionnelle & missions statutaires (exigées sur Accueil par le cahier des charges)
export const INSTITUTION_MISSIONS = [
  {
    id: 'tutelle',
    code: '01',
    title: 'Ancrage institutionnel & tutelle',
    description:
      'Direction clé du Ministère de l’Économie et des Finances, la TGR assure depuis plus d’un siècle la régularité et la modernisation de la gestion des deniers publics du Royaume.',
  },
  {
    id: 'recouvrement',
    code: '02',
    title: 'Recouvrement des créances publiques',
    description:
      'Prise en charge et recouvrement des impôts locaux, taxes territoriales, amendes et créances publiques via un réseau territorial et des canaux de paiement dématérialisés.',
  },
  {
    id: 'depenses',
    code: '03',
    title: 'Contrôle & paiement des dépenses publiques',
    description:
      'Contrôle de régularité des engagements, règlement des marchés publics et traitement centralisé de la paie des fonctionnaires et des collectivités territoriales.',
  },
  {
    id: 'finances-locales',
    code: '04',
    title: 'Comptabilité publique, Banque TGR & statistiques',
    description:
      'Tenue de la comptabilité générale de l’État et des collectivités, services bancaires publics et publication mensuelle des statistiques des finances publiques et locales.',
  },
];

// Services phares issus du portail E-Services TGR (mode démonstration sécurisé sans collecte réelle)
export const ESERVICES_HIGHLIGHTS = [
  {
    id: 'verification-attestation',
    tag: 'Destinataire d’attestation',
    title: 'Vérifier l’authenticité d’une attestation (QR / Code)',
    description:
      'Contrôle public d’authenticité des documents délivrés par la TGR par scan du code QR ou saisie du code de vérification.',
    demoNote:
      'Dans le portail officiel E-Services, ce module public permet de vérifier une attestation TGR via son QR code ou son code de vérification. Aucun téléversement de fichier réel n’est actif dans cette maquette.',
  },
  {
    id: 'paiement-multicanal',
    tag: 'Contribuable · E-Services',
    title: 'Paiement multi-canal & panier fiscal',
    description:
      'Consultation par référence de paiement et regroupement de plusieurs avis pour un règlement global sécurisé.',
    demoNote:
      'Le module réel de paiement multi-canal (référence de paiement, montant et contrôle anti-robot) est désactivé par sécurité dans ce prototype interne.',
  },
  {
    id: 'suivi-virement',
    tag: 'Contribuable · Banque',
    title: 'Suivi de virement bancaire',
    description:
      'Consultation de l’état d’avancement d’un virement bancaire à partir de votre référence de virement et date d’opération.',
    demoNote:
      'La recherche par RIB et référence de virement bancaire nécessite le système réel et n’est pas activée dans ce prototype front-end.',
  },
];

// Guides bilingues (FR / AR) issus de la rubrique « Guides » du portail E-Services TGR
export const ESERVICES_GUIDES = [
  {
    id: 'guide-4t',
    ref: 'GUIDE-4T',
    titleFr: 'Introduction du module 4T',
    titleAr: 'مقدمة حول وحدة 4T',
    summary: 'Prise en main générale du portail E-Services et des démarches liées aux taxes territoriales.',
  },
  {
    id: 'guide-inscription',
    ref: 'GUIDE-COMPTE',
    titleFr: 'Création de compte & Inscription',
    titleAr: 'التسجيل وإنشاء الحساب',
    summary: 'Étapes d’inscription, validation de l’identité usager et récupération d’identifiant.',
  },
  {
    id: 'guide-email',
    ref: 'GUIDE-EMAIL',
    titleFr: 'Changement d’adresse e-mail',
    titleAr: 'تغيير العنوان الإلكتروني',
    summary: 'Procédure sécurisée pour mettre à jour votre adresse électronique de contact.',
  },
  {
    id: 'guide-password',
    ref: 'GUIDE-MDP',
    titleFr: 'Changement & réinitialisation du mot de passe',
    titleAr: 'تغيير القن السري',
    summary: 'Modifier votre mot de passe périodiquement ou réinitialiser un accès oublié.',
  },
  {
    id: 'guide-2fa',
    ref: 'GUIDE-2FA',
    titleFr: 'Authentification à deux facteurs (2FA)',
    titleAr: 'التحقق بخطوتين (2FA)',
    summary: 'Activation et utilisation de la double authentification pour renforcer la sécurité du compte.',
  },
];

// Annuaire du réseau territorial TGR (données locales de démonstration)
export const REGIONAL_ANNUAIRE = [
  {
    id: 'ann-rabat',
    region: 'Rabat-Salé-Kénitra',
    city: 'Rabat',
    office: 'Siège Central & Trésorerie Préfectorale de Rabat',
    address: 'Rue Al Andaloussia, Hay Riad, Rabat',
    phone: '05 37 57 81 90',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-casa',
    region: 'Casablanca-Settat',
    city: 'Casablanca',
    office: 'Trésorerie Régionale de Casablanca-Anfa',
    address: 'Quartier administratif, Avenue des FAR, Casablanca (démo)',
    phone: '05 22 00 01 10 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-tanger',
    region: 'Tanger-Tétouan-Al Hoceïma',
    city: 'Tanger',
    office: 'Trésorerie Régionale de Tanger-Assilah',
    address: 'Boulevard Mohammed V, Tanger (démo)',
    phone: '05 39 00 02 20 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-marrakech',
    region: 'Marrakech-Safi',
    city: 'Marrakech',
    office: 'Trésorerie Régionale de Marrakech-Ménara',
    address: 'Avenue Mohammed VI, Guéliz, Marrakech (démo)',
    phone: '05 24 00 03 30 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-fes',
    region: 'Fès-Meknès',
    city: 'Fès',
    office: 'Trésorerie Régionale de Fès',
    address: 'Avenue Hassan II, Ville Nouvelle, Fès (démo)',
    phone: '05 35 00 04 40 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-agadir',
    region: 'Souss-Massa',
    city: 'Agadir',
    office: 'Trésorerie Régionale d’Agadir Ida-Outanane',
    address: 'Avenue du Prince Moulay Abdellah, Agadir (démo)',
    phone: '05 28 00 05 50 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-oujda',
    region: 'Oriental',
    city: 'Oujda',
    office: 'Trésorerie Régionale d’Oujda-Angad',
    address: 'Boulevard Zerktouni, Oujda (démo)',
    phone: '05 36 00 06 60 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
  {
    id: 'ann-laayoune',
    region: 'Laâyoune-Sakia El Hamra',
    city: 'Laâyoune',
    office: 'Trésorerie Régionale de Laâyoune',
    address: 'Avenue de la Mecque, Laâyoune (démo)',
    phone: '05 28 00 07 70 (démo)',
    hours: 'Lun–Ven · 08h30 – 16h30',
  },
];

export const QUICK_SERVICES = [
  {
    id: 'paiement-en-ligne',
    title: 'Paiement en ligne',
    subtitle:
      'Taxe d’habitation et Taxe de services communaux, Taxe professionnelle, Amendes transactionnelles forfaitaires (Radars fixes).',
    category: 'Téléservice',
    badge: 'Démo',
    demoNote:
      'Le parcours réel de télépaiement bancaire (TH/TSC, Taxe professionnelle, Radars fixes) est volontairement désactivé dans ce prototype front-end non officiel.',
  },
  {
    id: 'avis-imposition',
    title: 'Avis d’imposition',
    subtitle: 'Vous n’avez pas reçu votre avis d’imposition ? Consultez les démarches dédiées.',
    category: 'Consultation',
    badge: 'Démo',
    demoNote:
      'La recherche nominative d’un avis d’imposition non reçu nécessite une connexion sécurisée au système réel et n’est pas active dans cette maquette.',
  },
  {
    id: 'quittances',
    title: 'Téléchargement de quittances',
    subtitle: 'Éditer et télécharger vos quittances électroniques après règlement.',
    category: 'Justificatif',
    badge: 'Démo',
    demoNote:
      'La délivrance de quittances officielles est hors périmètre de cet exercice interne. Des fiches de démonstration sont téléchargeables dans la page Documentation.',
  },
  {
    id: 'espace-teleservices',
    title: 'Connexion à vos Téléservices',
    subtitle: 'Accès espace personnel, services bancaires TGR et suivi de vos démarches.',
    category: 'Espace privé',
    badge: 'Hors périmètre',
    demoNote:
      'Conformément au cahier des charges, aucun parcours réel d’authentification ou d’inscription n’est activé dans ce prototype public.',
  },
];

// Les 7 profils exacts issus du menu « Accès personnalisés » du portail TGR
export const USER_PROFILES = [
  {
    id: 'contribuable',
    label: 'Contribuable',
    shortLabel: 'Contribuable',
    summary:
      'Réglez vos impôts locaux (Taxe d’habitation, TSC), consultez un avis non reçu, téléchargez une quittance ou préparez une réclamation.',
    actions: [
      {
        title: 'Paiement en ligne : TH, TSC & Radars fixes',
        description: 'Modalités de règlement des taxes locales et amendes transactionnelles forfaitaires.',
        type: 'demo',
        demoDetail: 'Le télépaiement réel est désactivé dans ce prototype interne.',
      },
      {
        title: 'Fiscalité et recouvrement — Textes & guides',
        description: 'Consulter les textes réglementaires et guides pratiques du contribuable.',
        type: 'route',
        to: '/documentation?cat=Fiscalit%C3%A9%20et%20recouvrement',
      },
      {
        title: 'Préparer une réclamation contribuable',
        description: 'Pièces à préparer : identifiant fiscal et numéro d’article.',
        type: 'route',
        to: '/informations-pratiques#reclamations',
      },
    ],
  },
  {
    id: 'entreprise',
    label: 'Entreprise',
    shortLabel: 'Entreprise',
    summary:
      'Accédez à la réglementation des marchés publics, aux obligations de taxe professionnelle et à la dématérialisation des dépenses publiques.',
    actions: [
      {
        title: 'Marchés publics & textes réglementaires',
        description: 'Décrets, codes et tableaux de bord de la commande publique.',
        type: 'route',
        to: '/documentation?cat=March%C3%A9s%20publics',
      },
      {
        title: 'Taxe professionnelle & attestations',
        description: 'Règlement en ligne et démarches fiscales professionnelles.',
        type: 'demo',
        demoDetail: 'Le portail entreprise authentifié est hors périmètre de cette démo publique.',
      },
      {
        title: 'Dépenses publiques & règlement des marchés',
        description: 'Informations pratiques sur le paiement des dépenses de l’État.',
        type: 'route',
        to: '/informations-pratiques',
      },
    ],
  },
  {
    id: 'fonctionnaire',
    label: 'Fonctionnaire',
    shortLabel: 'Fonctionnaire',
    summary:
      'Retrouvez les informations relatives à la paie, à la situation administrative, aux dépenses de personnel et aux réclamations fonctionnaires.',
    actions: [
      {
        title: 'Dépenses de personnel — Textes & circulaires',
        description: 'Référentiels réglementaires applicables à la paie des agents publics.',
        type: 'route',
        to: '/documentation?cat=D%C3%A9penses%20de%20personnel',
      },
      {
        title: 'Espace fonctionnaires (Téléservices)',
        description: 'Consultation des attestations et suivi de situation administrative.',
        type: 'demo',
        demoDetail: 'L’espace fonctionnaire authentifié est exclu de cette maquette publique.',
      },
      {
        title: 'Réclamation paie ou situation administrative',
        description: 'Identifiants requis : matricule PPR et numéro de CIN.',
        type: 'route',
        to: '/informations-pratiques#reclamations',
      },
    ],
  },
  {
    id: 'collectivite',
    label: 'Collectivité territoriale',
    shortLabel: 'Collectivité',
    summary:
      'Suivez les bulletins mensuels des finances locales, les textes des collectivités territoriales et le système de paie wadef @ujour.',
    actions: [
      {
        title: 'Bulletin mensuel des statistiques des finances locales',
        description: 'Indicateurs mensuels des recettes et dépenses des collectivités.',
        type: 'route',
        to: '/documentation?section=Bulletins',
      },
      {
        title: 'Système de paie wadef @ujour',
        description: 'Généralisation de la prise en charge de la paie du personnel territorial.',
        type: 'route',
        to: '/actualites',
      },
      {
        title: 'Collectivités territoriales — Textes & codes',
        description: 'Cadre législatif et comptable des collectivités locales.',
        type: 'route',
        to: '/documentation?cat=Collectivit%C3%A9s%20territoriales',
      },
    ],
  },
  {
    id: 'ordonnateur',
    label: 'Ordonnateur',
    shortLabel: 'Ordonnateur',
    summary:
      'Consultez les règles de comptabilité publique, la dématérialisation des pièces justificatives et les rapports d’exécution de la Loi de Finances.',
    actions: [
      {
        title: 'Comptabilité publique & réglementation',
        description: 'Textes législatifs, codes et normes d’exécution budgétaire.',
        type: 'route',
        to: '/documentation?cat=Comptabilit%C3%A9%20publique',
      },
      {
        title: 'Rapports sur l’exécution de la Loi de Finances',
        description: 'Synthèses périodiques et tableaux de bord budgétaires.',
        type: 'route',
        to: '/documentation?cat=Rapports%20%26%20Loi%20de%20Finances',
      },
      {
        title: 'Gestion Intégrée de la Dépense (GID)',
        description: 'Accès applicatif réservé aux ordonnateurs habilités.',
        type: 'demo',
        demoDetail: 'La plateforme GID est un environnement interne hors périmètre démo.',
      },
    ],
  },
  {
    id: 'drh',
    label: 'DRH d’une administration',
    shortLabel: 'DRH',
    summary:
      'Pilotez la dématérialisation des pièces justificatives des dépenses de personnel de l’État et des collectivités territoriales.',
    actions: [
      {
        title: 'Dépenses de personnel — Textes & circulaires',
        description: 'Procédures de prise en charge et échanges numériques RH-TGR.',
        type: 'route',
        to: '/documentation?cat=D%C3%A9penses%20de%20personnel',
      },
      {
        title: 'Dématérialisation des pièces de paie',
        description: 'Actualités sur la suppression des échanges papier entre administrations.',
        type: 'route',
        to: '/actualites',
      },
      {
        title: 'Informations pratiques — Fonctionnaires',
        description: 'Guides d’accompagnement et procédures courantes RH.',
        type: 'route',
        to: '/informations-pratiques',
      },
    ],
  },
  {
    id: 'banque',
    label: 'Client de la banque TGR',
    shortLabel: 'Banque TGR',
    summary:
      'Retrouvez les informations pratiques sur les services bancaires de la Trésorerie, les Bons du Trésor et les modalités de réclamation.',
    actions: [
      {
        title: 'Banque en ligne TGR (Accès privé)',
        description: 'Consultation de compte, relevés bancaires et services dédiés.',
        type: 'demo',
        demoDetail: 'Le service Banque en ligne nécessite une authentification exclue de la démo.',
      },
      {
        title: 'Informations pratiques — Banque & Bons du Trésor',
        description: 'Présentation des produits bancaires publics et démarches au guichet.',
        type: 'route',
        to: '/informations-pratiques',
      },
      {
        title: 'Réclamation client banque TGR',
        description: 'Préparer votre RIB pour le suivi de toute demande bancaire.',
        type: 'route',
        to: '/informations-pratiques#reclamations',
      },
    ],
  },
];

// Les 4 grandes rubriques officielles de « Documentation et publications » (+ Formulaires à télécharger)
export const DOCUMENT_SECTIONS = [
  'Toutes les sections',
  'Textes législatifs et réglementaires',
  'Publications',
  'Bulletins',
  'Formulaires',
];

export const DOCUMENT_CATEGORIES = [
  'Toutes les catégories',
  'Bulletins',
  'Marchés publics',
  'Collectivités territoriales',
  'Fiscalité et recouvrement',
  'Comptabilité publique',
  'Dépenses de personnel',
  'Rapports & Loi de Finances',
  'Brochures, Codes & Guides',
  'Formulaires à télécharger',
];

export const DOCUMENT_YEARS = ['Toutes les années', '2026', '2025', '2024', '2023'];

export const DOCUMENTS = [
  {
    id: 'doc-01',
    ref: 'BSFP-2026-11',
    section: 'Bulletins',
    category: 'Bulletins',
    title: 'Bulletin mensuel des statistiques des finances publiques — Fin novembre 2026',
    year: '2026',
    date: 'Décembre 2026',
    format: 'PDF',
    size: '1,8 Mo',
    featured: true,
    summary:
      'Progression des recettes ordinaires de 7,4 % portée par les impôts directs (+12,9 %), les droits de douane (+11,1 %), les impôts indirects (+5,5 %) et les droits d’enregistrement et de timbre (+8,3 %), conjuguée à la baisse des recettes non fiscales (-17,4 %).',
    highlights: [
      'Recettes ordinaires : +7,4 % à fin novembre 2026',
      'Impôts directs : +12,9 % · Droits de douane : +11,1 %',
      'Impôts indirects : +5,5 % · Enregistrement et timbre : +8,3 %',
    ],
  },
  {
    id: 'doc-02',
    ref: 'BSFL-2026-10',
    section: 'Bulletins',
    category: 'Bulletins',
    title: 'Bulletin mensuel des statistiques des finances locales — Fin octobre 2026',
    year: '2026',
    date: 'Novembre 2026',
    format: 'PDF',
    size: '1,4 Mo',
    featured: true,
    summary:
      'Situation mensuelle des recettes propres des collectivités territoriales, des ressources transférées et de l’exécution des dépenses locales (fiche de démonstration).',
    highlights: [
      'Recettes gérées par l’État et par les collectivités territoriales',
      'Exécution des budgets de fonctionnement et d’équipement',
      'Excédents globaux dégagés par les collectivités locales',
    ],
  },
  {
    id: 'doc-03',
    ref: 'MP-2026-04',
    section: 'Textes législatifs et réglementaires',
    category: 'Marchés publics',
    title: 'Décret et textes d’application relatifs aux marchés publics',
    year: '2026',
    date: 'Septembre 2026',
    format: 'PDF',
    size: '2,1 Mo',
    featured: false,
    summary:
      'Recueil synthétique des règles de passation, de transparence, de dématérialisation et de suivi des délais de paiement de la commande publique.',
    highlights: [
      'Procédures de soumission électronique sur le portail national',
      'Accès des PME, coopératives et auto-entrepreneurs',
      'Contrôle et suivi des délais de règlement',
    ],
  },
  {
    id: 'doc-04',
    ref: 'FISC-2026-02',
    section: 'Textes législatifs et réglementaires',
    category: 'Fiscalité et recouvrement',
    title: 'Textes réglementaires sur la fiscalité locale et le recouvrement des créances publiques',
    year: '2026',
    date: 'Juin 2026',
    format: 'PDF',
    size: '1,2 Mo',
    featured: false,
    summary:
      'Dispositions applicables à la taxe d’habitation, la taxe de services communaux, la taxe professionnelle et au recouvrement amiable et forcé.',
    highlights: [
      'Règles d’émission et de mise en recouvrement des rôles',
      'Modalités de paiement en ligne et délivrance des quittances',
      'Voies de réclamation et critères de recevabilité',
    ],
  },
  {
    id: 'doc-05',
    ref: 'RLF-2026-S1',
    section: 'Publications',
    category: 'Rapports & Loi de Finances',
    title: 'Rapport sur l’exécution de la Loi de Finances & Tableaux de bord — 2026',
    year: '2026',
    date: 'Août 2026',
    format: 'PDF',
    size: '2,6 Mo',
    featured: false,
    summary:
      'Présentation consolidée de l’exécution budgétaire de l’État, des comptes spéciaux du Trésor et des principaux tableaux de bord financiers.',
    highlights: [
      'Suivi de l’exécution des crédits ouverts par la Loi de Finances',
      'Tableaux de bord mensuels et trimestriels',
      'Analyse des grands équilibres de trésorerie',
    ],
  },
  {
    id: 'doc-06',
    ref: 'DP-2026-03',
    section: 'Textes législatifs et réglementaires',
    category: 'Dépenses de personnel',
    title: 'Circulaire relative à la dématérialisation des pièces justificatives des dépenses de personnel',
    year: '2026',
    date: 'Avril 2026',
    format: 'PDF',
    size: '940 Ko',
    featured: false,
    summary:
      'Normalisation des échanges électroniques entre les directions des ressources humaines et les services de la TGR pour limiter le support papier.',
    highlights: [
      'Transmission numérique des actes de paie et justificatifs',
      'Généralisation aux collectivités territoriales (wadef @ujour)',
      'Traçabilité et réduction des délais de traitement',
    ],
  },
  {
    id: 'doc-07',
    ref: 'CP-2025-11',
    section: 'Textes législatifs et réglementaires',
    category: 'Comptabilité publique',
    title: 'Règlement général de la comptabilité publique et notes d’application',
    year: '2025',
    date: 'Novembre 2025',
    format: 'PDF',
    size: '2,4 Mo',
    featured: false,
    summary:
      'Principes fondamentaux de séparation des ordonnateurs et des comptables publics, contrôle de régularité et reddition des comptes.',
    highlights: [
      'Attributions des ordonnateurs et des comptables publics',
      'Contrôle modulé de la dépense publique',
      'Tenue de la comptabilité générale de l’État',
    ],
  },
  {
    id: 'doc-08',
    ref: 'CT-2025-08',
    section: 'Textes législatifs et réglementaires',
    category: 'Collectivités territoriales',
    title: 'Textes relatifs à la gestion financière et comptable des collectivités territoriales',
    year: '2025',
    date: 'Août 2025',
    format: 'PDF',
    size: '1,9 Mo',
    featured: false,
    summary:
      'Cadre budgétaire et comptable applicable aux régions, préfectures, provinces et communes du Royaume.',
    highlights: [
      'Préparation, vote et exécution des budgets locaux',
      'Contrôle de la dépense locale',
      'Accompagnement par le réseau des trésoriers préfectoraux',
    ],
  },
  {
    id: 'doc-09',
    ref: 'RA-2025-12',
    section: 'Publications',
    category: 'Rapports & Loi de Finances',
    title: 'Rapport d’activité annuel & Revues de la Trésorerie Générale du Royaume 2025',
    year: '2025',
    date: 'Février 2026',
    format: 'PDF',
    size: '3,4 Mo',
    featured: false,
    summary:
      'Bilan annuel des réalisations de la TGR, modernisation des téléservices, coopération internationale et revues thématiques.',
    highlights: [
      'Bilan des chantiers de transformation numérique',
      'Indicateurs de performance du réseau comptable',
      'Sélection d’articles de revues sur les finances publiques',
    ],
  },
  {
    id: 'doc-10',
    ref: 'BROCH-2025-05',
    section: 'Publications',
    category: 'Brochures, Codes & Guides',
    title: 'Brochures, dépliants et guide d’utilisation du dispositif Réclamations en ligne',
    year: '2025',
    date: 'Mai 2025',
    format: 'PDF',
    size: '680 Ko',
    featured: false,
    summary:
      'Guide pratique à destination des usagers détaillant les engagements de réponse, la traçabilité et les références à renseigner par profil.',
    highlights: [
      'Délivrance systématique d’un accusé de réception',
      'Liste des identifiants requis (RIB, IF, PPR/CIN, n° pension)',
      'Critères de recevabilité et suivi des délais',
    ],
  },
  {
    id: 'doc-11',
    ref: 'CODE-2024-03',
    section: 'Textes législatifs et réglementaires',
    category: 'Brochures, Codes & Guides',
    title: 'Codes de référence & Charte Iltizam de déontologie',
    year: '2024',
    date: 'Mars 2024',
    format: 'PDF',
    size: '1,1 Mo',
    featured: false,
    summary:
      'Recueil des codes usuels des finances publiques et engagements éthiques d’accueil, d’ouverture et de transparence.',
    highlights: [
      'Code de recouvrement des créances publiques (synthèse démo)',
      'Engagements de la Charte Iltizam envers les usagers',
      'Principes de neutralité et d’intégrité',
    ],
  },
  {
    id: 'doc-12',
    ref: 'BSFP-2023-12',
    section: 'Bulletins',
    category: 'Bulletins',
    title: 'Archive — Rétrospective des bulletins de statistiques des finances publiques 2023',
    year: '2023',
    date: 'Janvier 2024',
    format: 'PDF',
    size: '2,9 Mo',
    featured: false,
    summary:
      'Archive documentaire locale permettant de tester le filtrage multi-années sur les séries statistiques antérieures.',
    highlights: [
      'Séries statistiques annuelles 2023',
      'Évolution comparée des recettes et charges',
      'Archive locale de démonstration',
    ],
  },
  {
    id: 'doc-13',
    ref: 'FORM-2026-AVIS',
    section: 'Formulaires',
    category: 'Formulaires à télécharger',
    title: 'Formulaire — Demande de duplicata d’avis d’imposition (TH / TSC / TP)',
    year: '2026',
    date: 'Janvier 2026',
    format: 'PDF',
    size: '210 Ko',
    featured: false,
    summary:
      'Modèle de fiche pratique à préparer en cas de non-réception d’avis d’imposition avant dépôt au guichet de votre perception.',
    highlights: [
      'Identification du contribuable et n° d’article',
      'Pièces justificatives usuelles à joindre',
      'Modèle local de démonstration téléchargeable',
    ],
  },
  {
    id: 'doc-14',
    ref: 'FORM-2026-REC',
    section: 'Formulaires',
    category: 'Formulaires à télécharger',
    title: 'Formulaire — Fiche préparatoire de réclamation usager (tous profils)',
    year: '2026',
    date: 'Mars 2026',
    format: 'PDF',
    size: '260 Ko',
    featured: false,
    summary:
      'Récapitulatif imprimable des références exigées selon votre statut (RIB, IF, PPR/CIN, n° pension, raison sociale).',
    highlights: [
      'Liste de contrôle des 9 profils usagers TGR',
      'Rappel des 3 engagements de délai et traçabilité',
      'Document local de démonstration sans collecte',
    ],
  },
  {
    id: 'doc-15',
    ref: 'FORM-2026-2FA',
    section: 'Formulaires',
    category: 'Formulaires à télécharger',
    title: 'Guide pratique E-Services — Activation 2FA, Paiement multi-canal & Vérification QR',
    year: '2026',
    date: 'Mai 2026',
    format: 'PDF',
    size: '490 Ko',
    featured: false,
    summary:
      'Synthèse bilingue (FR / AR) des parcours publics du portail E-Services : création de compte, 2FA, module 4T et vérification d’attestation.',
    highlights: [
      'Activation de la double authentification (2FA)',
      'Vérification publique d’attestation par QR code',
      'Repères pour le suivi de virement bancaire',
    ],
  },
];

// Les 6 rubriques exactes de la page « Informations pratiques » TGR (Capture 4)
export const PRACTICAL_TOPICS = [
  {
    id: 'depenses',
    title: 'Dépenses Publiques',
    summary: 'Paiement des dépenses de l’État, contrôle de régularité et circuits dématérialisés.',
    items: [
      'Paiement des dépenses de l’État et délais réglementaires de mandatement',
      'Pièces justificatives électroniques entre ordonnateurs et comptables publics',
      'Suivi de l’exécution budgétaire sur les plateformes dédiées',
    ],
  },
  {
    id: 'impots',
    title: 'Impôts et taxes',
    summary: 'Taxe d’habitation, Taxe de services communaux, Taxe professionnelle et amendes.',
    items: [
      'Calendrier de règlement de la Taxe d’habitation et de la TSC',
      'Démarche en cas de non-réception de l’avis d’imposition',
      'Règlement des amendes transactionnelles forfaitaires (radars fixes) et quittances',
    ],
  },
  {
    id: 'fonctionnaires',
    title: 'Fonctionnaires',
    summary: 'Traitement de la paie, situation administrative et services aux agents publics.',
    items: [
      'Consultation des éléments de paie et attestations administratives',
      'Pièces à préparer (matricule PPR et CIN) pour toute demande de suivi',
      'Accompagnement des directions RH dans la dématérialisation des dossiers',
    ],
  },
  {
    id: 'collectivites',
    title: 'Collectivités locales',
    summary: 'Finances locales, budgets territoriaux et traitement de la paie sur wadef @ujour.',
    items: [
      'Généralisation de la prise en charge de la paie sur le système wadef @ujour',
      'Publication mensuelle des statistiques des finances locales',
      'Appui comptable et réglementaire aux communes, provinces et régions',
    ],
  },
  {
    id: 'banque',
    title: 'Banque',
    summary: 'Tenue de comptes bancaires des particuliers et organismes auprès de la TGR.',
    items: [
      'Services de banque en ligne et relevés de compte (espace authentifié)',
      'Renseigner le RIB pour toute demande relative à un compte bancaire TGR',
      'Opérations courantes au guichet du réseau territorial',
    ],
  },
  {
    id: 'bons-tresor',
    title: 'Bons du Trésor',
    summary: 'Informations publiques sur les émissions et modalités liées aux Bons du Trésor.',
    items: [
      'Présentation générale des instruments de financement du Trésor',
      'Informations pratiques sur les échéances et le suivi administratif',
      'Orientation vers les publications statistiques et textes officiels',
    ],
  },
];

// Engagements et références exacts de la page « Réclamations en ligne » TGR (Capture 3)
export const RECLAMATIONS_INFO = {
  commitments: [
    'La prise en charge de toutes vos réclamations avec délivrance d’un accusé de réception.',
    'La réponse systématique à toutes vos réclamations dans les délais requis.',
    'La garantie de la traçabilité de vos réclamations à chaque étape.',
  ],
  profileRequirements: [
    { profile: 'Client de la banque TGR', requirement: 'Renseigner le RIB' },
    {
      profile: 'Collectivité territoriale',
      requirement: 'Renseigner le nom de la ville de rattachement de la collectivité territoriale',
    },
    { profile: 'Contribuable', requirement: 'Renseigner l’identifiant fiscal et le n° de l’article' },
    {
      profile: 'Fonctionnaire',
      requirement: 'Paie ou situation administrative : renseigner le matricule PPR et la CIN',
    },
    { profile: 'Ordonnateur', requirement: 'Renseigner le département' },
    { profile: 'Pensionné', requirement: 'Renseigner le n° de pension' },
    {
      profile: 'Titulaire d’une commande publique',
      requirement: 'Renseigner la raison sociale',
    },
    { profile: 'Étudiant', requirement: 'Renseigner le numéro d’étudiant' },
    { profile: 'Association', requirement: 'Renseigner l’identifiant fiscal' },
  ],
};

export const NEWS_ITEMS = [
  {
    id: 'news-1',
    date: 'Décembre 2026',
    tag: 'Statistiques',
    title:
      'La Trésorerie Générale du Royaume publie le bulletin de statistiques des finances publiques à fin novembre 2026',
    excerpt:
      'Une progression des recettes ordinaires de 7,4 % portée par la hausse des impôts directs (+12,9 %) et des droits de douane (+11,1 %).',
    body: 'Le bulletin mensuel de statistiques des finances publiques à fin novembre 2026 fait ressortir une progression des recettes ordinaires de 7,4 %, provenant de la hausse des impôts directs de 12,9 %, des droits de douane de 11,1 %, des impôts indirects de 5,5 % et des droits d’enregistrement et de timbre de 8,3 %, conjuguée à une baisse des recettes non fiscales de 17,4 % (contenu présenté dans le cadre du prototype).',
    relatedDocId: 'doc-01',
  },
  {
    id: 'news-2',
    date: '18 – 22 mai 2026',
    tag: 'Coopération',
    title: 'Visite d’une délégation de la République de Côte d’Ivoire à la TGR',
    excerpt:
      'Échanges institutionnels autour de la modernisation comptable, de la dématérialisation de la dépense et des services numériques.',
    body: 'Une délégation de la République de Côte d’Ivoire a effectué une visite de travail à la Trésorerie Générale du Royaume du 18 au 22 mai 2026 afin de partager les bonnes pratiques en matière de gestion des finances publiques et de modernisation des systèmes d’information.',
  },
  {
    id: 'news-3',
    date: '30 mars – 02 avril 2026',
    tag: 'Coopération',
    title: 'Visite de la délégation de la République du Burundi à la TGR',
    excerpt:
      'Ateliers techniques dédiés à la comptabilité publique, aux finances locales et à la publication statistique mensuelle.',
    body: 'Du 30 mars au 02 avril 2026, la Trésorerie Générale du Royaume a accueilli une délégation de la République du Burundi pour un programme d’échanges portant sur l’organisation du réseau comptable et le pilotage des finances des collectivités territoriales.',
  },
  {
    id: 'news-4',
    date: 'Zoom · Modernisation',
    tag: 'Modernisation',
    title:
      'Traitement de la paie du personnel des collectivités territoriales sur le système wadef @ujour',
    excerpt:
      'Dans le cadre de l’amélioration continue des prestations rendues aux partenaires, généralisation de la prise en charge numérique de la paie.',
    body: 'Dans le cadre de l’amélioration continue des prestations rendues par la Trésorerie Générale du Royaume à ses partenaires, le projet de généralisation de la prise en charge de la paie du personnel de l’ensemble des collectivités territoriales sur le système wadef @ujour vise une gestion plus fluide, fiable et transparente.',
  },
  {
    id: 'news-5',
    date: 'Zoom · Réglementation',
    tag: 'Réglementation',
    title:
      'Dématérialisation des documents et pièces justificatives des dépenses du personnel de l’État et des collectivités',
    excerpt:
      'Limitation durable des échanges papier entre les administrations partenaires et les services de la TGR.',
    body: 'La dématérialisation des documents et pièces justificatives des dépenses du personnel de l’État et des collectivités territoriales simplifie les circuits de validation, accélère le traitement comptable et renforce la traçabilité des échanges numériques.',
    relatedDocId: 'doc-06',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    topic: 'Impôts & taxes locales',
    question: 'Quelles taxes locales peuvent être consultées ou réglées via les services de la TGR ?',
    answer:
      'Les services couvrent la taxe d’habitation, la taxe de services communaux, la taxe professionnelle ainsi que les amendes transactionnelles forfaitaires (radars fixes). Dans ce prototype non officiel, aucun paiement réel n’est activé.',
  },
  {
    id: 'faq-2',
    topic: 'Avis & quittances',
    question: 'Que faire si je n’ai pas reçu mon avis d’imposition ?',
    answer:
      'Sur le portail officiel, la rubrique « Avis d’imposition non reçu » permet de retrouver vos références fiscales ou de vous orienter vers la perception compétente muni de votre pièce d’identité et du numéro d’article.',
  },
  {
    id: 'faq-3',
    topic: 'Réclamations',
    question: 'Quelles informations préparer avant de déposer une réclamation ?',
    answer:
      'Selon votre profil : le RIB (client banque TGR), l’identifiant fiscal et le n° d’article (contribuable), le matricule PPR et la CIN (fonctionnaire), le n° de pension (pensionné) ou la raison sociale (titulaire d’une commande publique).',
  },
  {
    id: 'faq-4',
    topic: 'Téléservices',
    question: 'Pourquoi la connexion, le paiement et le dépôt de réclamation affichent-ils une note démo ?',
    answer:
      'Cette interface est un prototype front-end non officiel (exercice interne Wonderful & Co). Par sécurité et conformément à la mission, aucune donnée personnelle, aucun identifiant et aucun paiement réel ne sont collectés.',
  },
  {
    id: 'faq-5',
    topic: 'Documentation',
    question: 'Comment trouver les textes réglementaires ou les bulletins mensuels ?',
    answer:
      'La page « Documentation et publications » reprend les trois rubriques officielles (Textes législatifs et réglementaires, Publications, Bulletins) avec une recherche instantanée et des filtres par catégorie et par année.',
  },
];

export const PARTNER_PORTALS = [
  {
    id: 'pmmp',
    name: 'Portail Marocain des Marchés Publics',
    tag: 'Commande publique',
    description: 'Appels d’offres, consultations et programmes prévisionnels.',
  },
  {
    id: 'omcp',
    name: 'Observatoire Marocain de la Commande Publique',
    tag: 'Données & analyses',
    description: 'Indicateurs et études sur la performance des achats publics.',
  },
  {
    id: 'gid',
    name: 'Gestion Intégrée de la Dépense (GID)',
    tag: 'Ordonnateurs',
    description: 'Plateforme d’exécution budgétaire de l’État et des collectivités.',
  },
  {
    id: 'fondafip',
    name: 'Bibliothèque des Finances Publiques (FONDAFIP)',
    tag: 'Ressources',
    description: 'Publications scientifiques et ouvrages sur les finances publiques.',
  },
  {
    id: 'maroc-ma',
    name: 'Maroc.ma — Portail National',
    tag: 'Institutionnel',
    description: 'Actualités officielles et services publics du Royaume du Maroc.',
  },
  {
    id: 'iltizam',
    name: 'Charte Iltizam & Déontologie',
    tag: 'Transparence',
    description: 'Engagements de qualité d’accueil, d’ouverture et d’éthique publique.',
  },
];

export function downloadDemoDocument(doc) {
  const content = [
    '====================================================================',
    'TRÉSORERIE GÉNÉRALE DU ROYAUME — PROTOTYPE NON OFFICIEL',
    'Fiche documentaire de démonstration générée localement',
    '====================================================================',
    '',
    `Référence  : ${doc.ref}`,
    `Rubrique   : ${doc.section}`,
    `Catégorie  : ${doc.category}`,
    `Titre      : ${doc.title}`,
    `Date       : ${doc.date} (${doc.year})`,
    `Format sim.: ${doc.format} (${doc.size})`,
    '',
    'RÉSUMÉ :',
    doc.summary,
    '',
    'POINTS CLÉS :',
    ...doc.highlights.map((item, idx) => `  ${idx + 1}. ${item}`),
    '',
    '--------------------------------------------------------------------',
    'Mention obligatoire : Prototype non officiel - exercice interne.',
  ].join('\n');

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${doc.ref.toLowerCase()}-demo.txt`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
