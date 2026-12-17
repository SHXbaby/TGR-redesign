// Données fictives locales — Prototype non officiel - exercice interne
// Aucune API distante, aucun parcours réel d'authentification ou de paiement.

export const INSTITUTION_INFO = {
  nameFr: 'Trésorerie Générale du Royaume',
  nameAr: 'الخزينة العامة للمملكة',
  nameAmazigh: 'ⵜⴰⵎⵀⵍⴰ ⵜⴰⵎⴰⵜⴰⵢⵜ ⵏ ⵜⵖⵣⵉⵏⵜ',
  ministry: 'Royaume du Maroc · Finances publiques',
  address: 'Rue Al Andaloussia, Hay Riad, Rabat',
  postalBox: 'Boîte postale n° 21495 – Avenue Annakhil, Hay Riad, Rabat',
  phone: '05 37 57 81 90',
  hours: 'Lundi au vendredi · 08h30 – 16h30',
  disclaimerShort: 'Prototype non officiel - exercice interne',
  disclaimerFull:
    'Simulation front-end interne (Wonderful & Co). Ce prototype n’est pas le portail officiel de la TGR et ne collecte aucune donnée personnelle ou bancaire.',
};

export const QUICK_SERVICES = [
  {
    id: 'paiement-en-ligne',
    title: 'Paiement en ligne des impôts et taxes',
    subtitle: 'Taxe d’habitation & TSC, Taxe professionnelle, Amendes radars fixes',
    category: 'Téléservice',
    badge: 'Démo',
    demoNote:
      'Le parcours réel de télépaiement bancaire (CMI / partenaires) est volontairement désactivé dans ce prototype front-end non officiel.',
    icon: 'credit-card',
  },
  {
    id: 'avis-imposition',
    title: 'Avis d’imposition non reçu',
    subtitle: 'Consulter les références d’un avis d’imposition local (TH / TSC)',
    category: 'Consultation',
    badge: 'Démo',
    demoNote:
      'La consultation nominative d’un avis d’imposition nécessite une connexion sécurisée au système réel et n’est pas active dans cette maquette.',
    icon: 'file-search',
  },
  {
    id: 'quittances',
    title: 'Téléchargement de quittances',
    subtitle: 'Récupérer un justificatif de paiement électronique',
    category: 'Justificatif',
    badge: 'Démo',
    demoNote:
      'La délivrance de quittances officielles est hors périmètre de cet exercice interne. Des documents de démonstration sont disponibles dans la rubrique Documentation.',
    icon: 'receipt',
  },
  {
    id: 'espace-teleservices',
    title: 'Connexion à vos Téléservices',
    subtitle: 'Accès espace personnel, banque TGR et suivi des dossiers',
    category: 'Espace privé',
    badge: 'Hors périmètre',
    demoNote:
      'Conformément au cahier des charges, aucun formulaire de connexion réel ni compte utilisateur n’est implémenté dans ce prototype public.',
    icon: 'lock',
  },
];

export const USER_PROFILES = [
  {
    id: 'citoyen',
    label: 'Citoyens & Contribuables',
    shortLabel: 'Citoyens',
    summary:
      'Régler vos taxes locales, comprendre votre avis d’imposition et consulter les guides pratiques du contribuable.',
    actions: [
      {
        title: 'Taxe d’habitation et taxe de services communaux',
        description: 'Comprendre les échéances, modalités de règlement et justificatifs.',
        type: 'demo',
        demoDetail: 'Accès au simulateur / télépaiement désactivé dans ce prototype interne.',
      },
      {
        title: 'Amendes transactionnelles forfaitaires (Radars)',
        description: 'Informations sur la procédure de règlement et de réclamation.',
        type: 'route',
        to: '/informations-pratiques',
      },
      {
        title: 'Formulaires et guides du contribuable',
        description: 'Accéder au catalogue local de formulaires de démonstration.',
        type: 'route',
        to: '/documentation?cat=Formulaires%20%26%20Guides',
      },
    ],
  },
  {
    id: 'entreprise',
    label: 'Entreprises & Fournisseurs',
    shortLabel: 'Entreprises',
    summary:
      'Suivre la réglementation des marchés publics, la commande publique et les obligations fiscales locales.',
    actions: [
      {
        title: 'Commande publique & marchés de l’État',
        description: 'Consulter les rapports annuels et textes réglementaires.',
        type: 'route',
        to: '/documentation?cat=Textes%20r%C3%A9glementaires',
      },
      {
        title: 'Taxe professionnelle & attestations',
        description: 'Modalités d’obtention et télépaiement professionnel.',
        type: 'demo',
        demoDetail: 'Le portail entreprise authentifié est hors périmètre de cette démo publique.',
      },
      {
        title: 'Dématérialisation des pièces de dépenses',
        description: 'Notes d’orientation sur les échanges numériques avec les comptables publics.',
        type: 'route',
        to: '/actualites',
      },
    ],
  },
  {
    id: 'fonctionnaire',
    label: 'Fonctionnaires & DRH',
    shortLabel: 'Fonctionnaires',
    summary:
      'Accéder aux informations relatives à la paie publique, aux référentiels statutaires et à la banque TGR.',
    actions: [
      {
        title: 'Espace fonctionnaires & attestations',
        description: 'Consultation des bulletins de paie et situation administrative.',
        type: 'demo',
        demoDetail: 'L’espace fonctionnaire authentifié n’est pas connecté dans ce prototype.',
      },
      {
        title: 'Guides DRH & traitement de la paie',
        description: 'Documentation technique sur les procédures dématérialisées.',
        type: 'route',
        to: '/documentation?cat=Formulaires%20%26%20Guides',
      },
      {
        title: 'Services bancaires TGR (Banque en ligne)',
        description: 'Informations générales sur la tenue de comptes des particuliers.',
        type: 'demo',
        demoDetail: 'Le portail Banque en ligne est un service authentifié exclu de cette maquette.',
      },
    ],
  },
  {
    id: 'collectivite',
    label: 'Collectivités & Ordonnateurs',
    shortLabel: 'Collectivités',
    summary:
      'Piloter l’exécution budgétaire locale, consulter les statistiques des finances locales et les circulaires.',
    actions: [
      {
        title: 'Bulletins des finances locales',
        description: 'Indicateurs mensuels des recettes et dépenses des collectivités.',
        type: 'route',
        to: '/documentation?cat=Finances%20locales',
      },
      {
        title: 'Gestion Intégrée de la Dépense (GID)',
        description: 'Référentiels d’exécution budgétaire et suivi des ordonnateurs.',
        type: 'demo',
        demoDetail: 'L’accès applicatif GID est réservé aux ordonnateurs habilités (hors démo).',
      },
      {
        title: 'Système de paie des collectivités territoriales',
        description: 'Actualités sur la généralisation du suivi numérique de la paie.',
        type: 'route',
        to: '/actualites',
      },
    ],
  },
];

export const KEY_FIGURES = [
  {
    id: 'recettes',
    label: 'Recettes ordinaires (exemple)',
    value: '+7,4 %',
    period: 'À fin novembre 2026 · données fictives',
    detail: 'Progression portée par les impôts directs et droits de douane.',
  },
  {
    id: 'finances-locales',
    label: 'Bulletins publiés',
    value: '24 / an',
    period: 'Finances publiques & locales',
    detail: 'Publication mensuelle accessible en format structuré et téléchargeable.',
  },
  {
    id: 'delai',
    label: 'Dématérialisation',
    value: '100 %',
    period: 'Objectif parcours publics 2026',
    detail: 'Réduction progressive des pièces papier dans la chaîne de dépense.',
  },
  {
    id: 'reseau',
    label: 'Réseau territorial',
    value: '12 régions',
    period: 'Trésoreries régionales & perceptions',
    detail: 'Couverture nationale au service des citoyens et ordonnateurs.',
  },
];

export const DOCUMENT_CATEGORIES = [
  'Toutes les catégories',
  'Bulletins statistiques',
  'Finances locales',
  'Textes réglementaires',
  'Rapports & Études',
  'Formulaires & Guides',
];

export const DOCUMENT_YEARS = ['Toutes les années', '2026', '2025', '2024', '2023'];

export const DOCUMENTS = [
  {
    id: 'doc-01',
    ref: 'BSFP-2026-11',
    title: 'Bulletin mensuel de statistiques des finances publiques — Novembre 2026',
    category: 'Bulletins statistiques',
    year: '2026',
    date: 'Décembre 2026',
    format: 'PDF',
    size: '1,8 Mo',
    featured: true,
    summary:
      'Synthèse fictive de démonstration présentant l’évolution des recettes ordinaires, des dépenses de fonctionnement, des dépenses d’investissement et du solde budgétaire à fin novembre 2026.',
    highlights: [
      'Évolution mensuelle des recettes fiscales et non fiscales',
      'Exécution des dépenses ordinaires et d’investissement',
      'Situation des comptes spéciaux du Trésor',
    ],
  },
  {
    id: 'doc-02',
    ref: 'BSFL-2026-10',
    title: 'Bulletin mensuel de statistiques des finances locales — Octobre 2026',
    category: 'Finances locales',
    year: '2026',
    date: 'Novembre 2026',
    format: 'PDF',
    size: '1,4 Mo',
    featured: true,
    summary:
      'Panorama mensuel (données de démonstration) des ressources propres des collectivités territoriales, de la part de TVA transférée et de l’exécution budgétaire régionale.',
    highlights: [
      'Recettes gérées par les collectivités territoriales',
      'Dépenses d’équipement par niveau territorial',
      'Excédents globaux dégagés à fin octobre 2026',
    ],
  },
  {
    id: 'doc-03',
    ref: 'REG-2026-04',
    title: 'Circulaire relative à la dématérialisation des pièces justificatives de dépenses',
    category: 'Textes réglementaires',
    year: '2026',
    date: 'Septembre 2026',
    format: 'PDF',
    size: '920 Ko',
    featured: false,
    summary:
      'Document cadre fictif précisant les standards d’échange électronique entre ordonnateurs et comptables publics pour accélérer le règlement des dépenses publiques.',
    highlights: [
      'Format normalisé des bordereaux numériques',
      'Archivage à valeur probante',
      'Calendrier de déploiement auprès des administrations',
    ],
  },
  {
    id: 'doc-04',
    ref: 'GUIDE-2026-02',
    title: 'Guide pratique du contribuable : comprendre la taxe d’habitation et la TSC',
    category: 'Formulaires & Guides',
    year: '2026',
    date: 'Juin 2026',
    format: 'PDF',
    size: '640 Ko',
    featured: false,
    summary:
      'Fiche pédagogique expliquant le calendrier fiscal, les modalités de consultation de l’avis d’imposition et les canaux de règlement disponibles.',
    highlights: [
      'Dates clés de paiement et majorations éventuelles',
      'Pièces à fournir en cas de demande de renseignement',
      'Exemples de lecture d’un avis d’imposition',
    ],
  },
  {
    id: 'doc-05',
    ref: 'OMCP-2026-01',
    title: 'Tableau de bord semestriel de la commande publique — S1 2026',
    category: 'Rapports & Études',
    year: '2026',
    date: 'Juillet 2026',
    format: 'CSV',
    size: '410 Ko',
    featured: false,
    summary:
      'Jeu de données ouvert (exemple fictif) synthétisant la répartition sectorielle et régionale des marchés publics attribués au premier semestre 2026.',
    highlights: [
      'Répartition par nature : travaux, fournitures, services',
      'Part des PME dans la commande publique',
      'Délais moyens d’attribution observés',
    ],
  },
  {
    id: 'doc-06',
    ref: 'BSFP-2025-12',
    title: 'Bilan annuel d’exécution budgétaire des finances publiques — Exercice 2025',
    category: 'Bulletins statistiques',
    year: '2025',
    date: 'Février 2026',
    format: 'PDF',
    size: '3,2 Mo',
    featured: false,
    summary:
      'Synthèse consolidée (exemple fictif) retraçant les grands équilibres de l’exercice budgétaire 2025 et les principaux ratios financiers publics.',
    highlights: [
      'Synthèse annuelle des recettes et charges du Trésor',
      'Comparaison pluriannuelle 2023–2025',
      'Annexes méthodologiques et glossaire budgétaire',
    ],
  },
  {
    id: 'doc-07',
    ref: 'FORM-2025-09',
    title: 'Formulaire type de demande de renseignement ou de duplicata de quittance',
    category: 'Formulaires & Guides',
    year: '2025',
    date: 'Octobre 2025',
    format: 'DOCX',
    size: '280 Ko',
    featured: false,
    summary:
      'Modèle de formulaire de démonstration illustrant les informations habituellement requises pour une démarche auprès d’une perception locale.',
    highlights: [
      'Liste des justificatifs d’identité et références fiscales',
      'Notice explicative de dépôt au guichet',
      'Exemple non officiel à usage pédagogique uniquement',
    ],
  },
  {
    id: 'doc-08',
    ref: 'REG-2025-07',
    title: 'Décret et notes d’application sur la réforme des marchés publics',
    category: 'Textes réglementaires',
    year: '2025',
    date: 'Mai 2025',
    format: 'PDF',
    size: '2,1 Mo',
    featured: false,
    summary:
      'Recueil synthétique (fictif) des principales dispositions encadrant la transparence, la concurrence et la dématérialisation des appels d’offres.',
    highlights: [
      'Soumission électronique obligatoire',
      'Préférence nationale et accès des coopératives / PME',
      'Mécanismes de suivi des délais de paiement',
    ],
  },
  {
    id: 'doc-09',
    ref: 'BSFL-2025-06',
    title: 'Rapport comparatif des finances des collectivités territoriales 2025',
    category: 'Finances locales',
    year: '2025',
    date: 'Août 2025',
    format: 'PDF',
    size: '2,5 Mo',
    featured: false,
    summary:
      'Analyse thématique fictive de l’autonomie financière des communes, préfectures et régions sur la période 2024–2025.',
    highlights: [
      'Structure des recettes fiscales locales',
      'Taux d’engagement des budgets d’investissement',
      'Indicateurs régionaux agrégés',
    ],
  },
  {
    id: 'doc-10',
    ref: 'ETUDE-2024-11',
    title: 'Étude sur la modernisation de la gestion intégrée de la dépense publique',
    category: 'Rapports & Études',
    year: '2024',
    date: 'Novembre 2024',
    format: 'PDF',
    size: '1,9 Mo',
    featured: false,
    summary:
      'Retour d’expérience (document fictif) sur l’interopérabilité des plateformes publiques et la réduction des délais de traitement comptable.',
    highlights: [
      'Bilan des chantiers de dématérialisation',
      'Qualité de service perçue par les ordonnateurs',
      'Feuille de route 2025–2027',
    ],
  },
  {
    id: 'doc-11',
    ref: 'CHARTE-2024-03',
    title: 'Charte Iltizam & Code de déontologie des services du Trésor',
    category: 'Textes réglementaires',
    year: '2024',
    date: 'Mars 2024',
    format: 'PDF',
    size: '780 Ko',
    featured: false,
    summary:
      'Engagements de qualité d’accueil, d’intégrité, d’écoute et de transparence envers les usagers du service public financier.',
    highlights: [
      'Principes d’éthique et d’impartialité',
      'Engagements sur l’accueil physique et numérique',
      'Traitement diligent des requêtes citoyennes',
    ],
  },
  {
    id: 'doc-12',
    ref: 'BSFP-2023-12',
    title: 'Rétrospective statistique des finances publiques — Année 2023',
    category: 'Bulletins statistiques',
    year: '2023',
    date: 'Janvier 2024',
    format: 'PDF',
    size: '2,9 Mo',
    featured: false,
    summary:
      'Archive documentaire de démonstration permettant de tester les filtres multi-années dans le catalogue de publications.',
    highlights: [
      'Séries longues sur les recettes ordinaires',
      'Évolution de la structure des dépenses',
      'Données historiques archivées',
    ],
  },
];

export const NEWS_ITEMS = [
  {
    id: 'news-1',
    date: '14 décembre 2026',
    tag: 'Statistiques',
    title: 'Publication du bulletin de statistiques des finances publiques à fin novembre 2026',
    excerpt:
      'Le nouveau bulletin mensuel présente les principaux indicateurs d’exécution budgétaire de l’État et des comptes spéciaux du Trésor (contenu de démonstration).',
    body: 'Dans le cadre de son calendrier mensuel de transparence budgétaire, la Trésorerie Générale du Royaume met à disposition le bulletin de statistiques des finances publiques à fin novembre 2026. Ce document de démonstration rassemble les grands agrégats de recettes fiscales, de dépenses de fonctionnement et d’investissement afin d’offrir une lecture claire aux chercheurs, citoyens et acteurs institutionnels.',
    relatedDocId: 'doc-01',
  },
  {
    id: 'news-2',
    date: '22 mai 2026',
    tag: 'Coopération',
    title: 'Visite d’une délégation de la République de Côte d’Ivoire consacrée aux finances publiques',
    excerpt:
      'Échanges techniques autour de la modernisation comptable, de la dématérialisation de la dépense et des téléservices publics.',
    body: 'Une délégation institutionnelle de la République de Côte d’Ivoire a effectué une visite de travail à Rabat afin de partager les bonnes pratiques en matière de gestion de la trésorerie publique, de recouvrement moderne et de pilotage des systèmes d’information budgétaires (article fictif rédigé pour ce prototype).',
  },
  {
    id: 'news-3',
    date: '02 avril 2026',
    tag: 'Coopération',
    title: 'Rencontre technique avec une délégation de la République du Burundi',
    excerpt:
      'Partage d’expérience sur la comptabilité des collectivités territoriales et le suivi statistique mensuel.',
    body: 'Les ateliers de travail organisés fin mars et début avril 2026 ont porté sur l’organisation du réseau des comptables publics, la consolidation des finances locales et les outils d’accompagnement des ordonnateurs (article fictif de démonstration).',
  },
  {
    id: 'news-4',
    date: '18 février 2026',
    tag: 'Modernisation',
    title: 'Généralisation du suivi numérique de la paie des collectivités territoriales',
    excerpt:
      'Amélioration continue des prestations de traitement et de sécurisation de la paie du personnel territorial.',
    body: 'En partenariat avec les administrations concernées, le déploiement des outils numériques de gestion de la paie vise à réduire les délais de traitement, fiabiliser les échanges de pièces justificatives et offrir une meilleure traçabilité aux gestionnaires RH (texte de démonstration).',
  },
  {
    id: 'news-5',
    date: '09 janvier 2026',
    tag: 'Réglementation',
    title: 'Mise à jour des guides pratiques sur la dématérialisation des pièces de dépenses',
    excerpt:
      'De nouvelles fiches synthétiques accompagnent les administrations et fournisseurs dans l’échange électronique.',
    body: 'Afin de faciliter l’adoption des procédures sans papier, de nouvelles fiches pratiques et modèles documentaires sont mis en ligne dans l’espace Documentation et publications pour orienter les équipes comptables et les entreprises titulaires de marchés.',
    relatedDocId: 'doc-03',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    topic: 'Impôts & taxes locales',
    question: 'Quelles taxes locales peuvent être consultées ou réglées via les services de la TGR ?',
    answer:
      'Les services dédiés couvrent notamment la taxe d’habitation, la taxe de services communaux, la taxe professionnelle ainsi que certaines amendes transactionnelles forfaitaires (radars fixes). Dans ce prototype non officiel, aucun paiement réel n’est activé.',
  },
  {
    id: 'faq-2',
    topic: 'Avis & quittances',
    question: 'Que faire si je n’ai pas reçu mon avis d’imposition ?',
    answer:
      'Sur le portail officiel, une rubrique dédiée permet de consulter les références de l’avis ou de s’adresser à la perception territorialement compétente muni des justificatifs d’identité et du numéro d’article.',
  },
  {
    id: 'faq-3',
    topic: 'Avis & quittances',
    question: 'Comment obtenir un justificatif (quittance) après un paiement en ligne ?',
    answer:
      'Après règlement sur la plateforme officielle de télépaiement, un service de téléchargement des quittances permet d’éditer le reçu à l’aide de la référence de paiement.',
  },
  {
    id: 'faq-4',
    topic: 'Téléservices',
    question: 'Pourquoi les boutons de connexion et de paiement affichent-ils un message de démonstration ?',
    answer:
      'Cette interface est un prototype front-end non officiel réalisé dans le cadre d’un exercice interne (Wonderful & Co). Par sécurité et conformément au cahier des charges, aucun parcours d’authentification, de collecte de données ou de paiement réel n’est connecté.',
  },
  {
    id: 'faq-5',
    topic: 'Documentation',
    question: 'À quelle fréquence sont publiés les bulletins de statistiques des finances publiques ?',
    answer:
      'Les bulletins mensuels de statistiques des finances publiques et des finances locales sont publiés chaque mois. Vous pouvez parcourir et filtrer les documents de démonstration dans la page « Documentation et publications ».',
  },
  {
    id: 'faq-6',
    topic: 'Collectivités & dépenses',
    question: 'Où trouver les textes relatifs aux marchés publics et à la commande publique ?',
    answer:
      'Les textes réglementaires et synthèses sont regroupés dans la catégorie « Textes réglementaires » de notre catalogue Documentation, et les portails spécialisés (Portail Marocain des Marchés Publics, OMCP, GID) sont recensés dans la section Portails partenaires.',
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
    description: 'Engagements de qualité de service et d’éthique publique.',
  },
];

// Génère un téléchargement local de démonstration (100% client-side, aucune API)
export function downloadDemoDocument(doc) {
  const content = [
    '====================================================================',
    'TRÉSORERIE GÉNÉRALE DU ROYAUME — PROTOTYPE NON OFFICIEL',
    'Document de démonstration généré localement (exercice interne)',
    '====================================================================',
    '',
    `Référence  : ${doc.ref}`,
    `Titre      : ${doc.title}`,
    `Catégorie  : ${doc.category}`,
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
    'Aucune donnée réelle ni fichier officiel n’est hébergé ici.',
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
