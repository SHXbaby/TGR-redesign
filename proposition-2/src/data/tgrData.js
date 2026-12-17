// Données fictives locales autonomes — Proposition 2 : Portail Services & Bento
// Mention obligatoire : Prototype non officiel - exercice interne

export const INSTITUTION = {
  nameFr: 'Trésorerie Générale du Royaume',
  nameAr: 'الخزينة العامة للمملكة',
  nameAmazigh: 'ⵜⴰⵎⵀⵍⴰ ⵜⴰⵎⴰⵜⴰⵢⵜ ⵏ ⵜⵖⵣⵉⵏⵜ',
  subtitle: 'Portail des services et finances publiques · Maroc',
  address: 'Rue Al Andaloussia, Hay Riad, Rabat',
  postalBox: 'BP 21495 – Avenue Annakhil, Hay Riad, Rabat',
  phone: '05 37 57 81 90',
  hours: 'Lun – Ven · 08h30 – 16h30',
  disclaimer: 'Prototype non officiel - exercice interne',
  disclaimerDetail:
    'Simulation interne Wonderful & Co (Mission 01). Aucune authentification, collecte de données ou opération bancaire réelle n’est active sur ce prototype.',
};

export const INTENT_SHORTCUTS = [
  {
    id: 'pay',
    label: 'Payer une taxe ou amende',
    sublabel: 'TH / TSC, Taxe pro, Radars',
    type: 'demo',
    demoTitle: 'Paiement en ligne (Hors périmètre démo)',
    demoMessage:
      'Le module bancaire réel de télépaiement est volontairement inactif dans ce prototype front-end non officiel.',
  },
  {
    id: 'notice',
    label: 'Retrouver mon avis d’imposition',
    sublabel: 'Avis non reçu · Références',
    type: 'demo',
    demoTitle: 'Avis d’imposition non reçu',
    demoMessage:
      'La recherche nominative d’un avis d’imposition nécessite une interconnexion sécurisée non présente dans cet exercice.',
  },
  {
    id: 'receipt',
    label: 'Télécharger une quittance',
    sublabel: 'Justificatif de règlement',
    type: 'demo',
    demoTitle: 'Téléchargement de quittances',
    demoMessage:
      'La délivrance de quittances officielles est désactivée. Consultez la page Documentation pour tester le téléchargement de fiches de démonstration.',
  },
  {
    id: 'docs',
    label: 'Consulter les bulletins 2026',
    sublabel: 'Finances publiques & locales',
    type: 'route',
    to: '/documentation',
  },
];

export const BENTO_PROFILES = [
  {
    id: 'citoyen',
    label: 'Citoyen',
    audience: 'Citoyens & Contribuables',
    heroMetric: {
      value: '3 démarches',
      caption: 'les plus fréquentes accessibles en un clic',
    },
    featured: {
      tag: 'Démarche phare',
      title: 'Impôts locaux & amendes transactionnelles',
      description:
        'Taxe d’habitation, taxe de services communaux et amendes radars fixes : accédez aux modalités pratiques, échéances et guides de règlement.',
      ctaLabel: 'Comprendre la démarche (FAQ)',
      type: 'route',
      to: '/informations-pratiques',
      secondaryLabel: 'Télépaiement (démo)',
      secondaryDemo:
        'Le télépaiement réel est désactivé dans ce prototype front-end non officiel.',
    },
    tiles: [
      {
        title: 'Avis d’imposition non reçu',
        description: 'Vérifier les démarches en cas de non-réception de votre avis fiscal.',
        type: 'demo',
        badge: 'Démo',
        demoMessage: 'Service de consultation fiscale nominative exclu de cette démo publique.',
      },
      {
        title: 'Guides & formulaires du contribuable',
        description: 'Télécharger nos modèles pédagogiques dans le catalogue local.',
        type: 'route',
        badge: 'Catalogue',
        to: '/documentation?cat=Formulaires%20%26%20Guides',
      },
      {
        title: 'Justificatifs & quittances',
        description: 'Procédure d’édition d’une quittance après paiement électronique.',
        type: 'demo',
        badge: 'Démo',
        demoMessage: 'L’édition de quittances réelles n’est pas connectée dans ce prototype.',
      },
    ],
  },
  {
    id: 'entreprise',
    label: 'Entreprise',
    audience: 'Entreprises & Titulaires de marchés',
    heroMetric: {
      value: '100 %',
      caption: 'dématérialisation visée sur la commande publique',
    },
    featured: {
      tag: 'Commande publique',
      title: 'Marchés publics, réglementation & tableaux de bord',
      description:
        'Consultez les décrets d’application, les indicateurs de la commande publique et les notes de dématérialisation des pièces de dépenses.',
      ctaLabel: 'Explorer les textes réglementaires',
      type: 'route',
      to: '/documentation?cat=Textes%20r%C3%A9glementaires',
      secondaryLabel: 'Portail Marchés Publics (démo)',
      secondaryDemo: 'Accès externe au Portail Marocain des Marchés Publics (hors démo locale).',
    },
    tiles: [
      {
        title: 'Taxe professionnelle',
        description: 'Informations sur les obligations déclaratives et le paiement en ligne.',
        type: 'demo',
        badge: 'Démo',
        demoMessage: 'Le paiement professionnel authentifié est exclu de ce prototype.',
      },
      {
        title: 'Tableau de bord OMCP 2026',
        description: 'Jeu de données ouvert de démonstration sur les marchés attribués.',
        type: 'route',
        badge: 'Données CSV',
        to: '/documentation?cat=Rapports%20%26%20%C3%89tudes',
      },
      {
        title: 'Dématérialisation des factures',
        description: 'Suivre les actualités de modernisation des échanges comptables.',
        type: 'route',
        badge: 'Actualité',
        to: '/actualites',
      },
    ],
  },
  {
    id: 'fonctionnaire',
    label: 'Fonctionnaire',
    audience: 'Fonctionnaires & Directions RH',
    heroMetric: {
      value: '2 espaces',
      caption: 'Paie publique & services bancaires TGR',
    },
    featured: {
      tag: 'Administration publique',
      title: 'Espace fonctionnaires, paie et référentiels DRH',
      description:
        'Retrouvez les informations publiques sur la paie, les guides de dématérialisation destinés aux DRH et la présentation des services bancaires.',
      ctaLabel: 'Accéder aux guides DRH',
      type: 'route',
      to: '/documentation?cat=Formulaires%20%26%20Guides',
      secondaryLabel: 'Connexion Espace privé (démo)',
      secondaryDemo: 'L’espace fonctionnaire authentifié est volontairement exclu de la démo.',
    },
    tiles: [
      {
        title: 'Banque en ligne TGR',
        description: 'Accès bancaire des particuliers clients de la Trésorerie.',
        type: 'demo',
        badge: 'Espace privé',
        demoMessage: 'La plateforme Banque en ligne n’est pas connectée dans ce prototype.',
      },
      {
        title: 'Charte Iltizam & déontologie',
        description: 'Principes d’éthique, d’accueil et d’intégrité du service public.',
        type: 'route',
        badge: 'Document',
        to: '/documentation?q=Iltizam',
      },
      {
        title: 'Questions fréquentes',
        description: 'Réponses rapides sur les démarches et contacts du siège.',
        type: 'route',
        badge: 'Aide',
        to: '/informations-pratiques',
      },
    ],
  },
  {
    id: 'collectivite',
    label: 'Collectivité',
    audience: 'Collectivités territoriales & Ordonnateurs',
    heroMetric: {
      value: '12 régions',
      caption: 'suivies dans le bulletin mensuel des finances locales',
    },
    featured: {
      tag: 'Finances locales',
      title: 'Pilotage budgétaire & statistiques des collectivités',
      description:
        'Accédez chaque mois aux bulletins statistiques des finances locales, aux analyses d’exécution budgétaire et aux notes sur la gestion de la dépense.',
      ctaLabel: 'Ouvrir les bulletins finances locales',
      type: 'route',
      to: '/documentation?cat=Finances%20locales',
      secondaryLabel: 'Plateforme GID (démo)',
      secondaryDemo: 'L’outil Gestion Intégrée de la Dépense (GID) est réservé aux ordonnateurs habilités.',
    },
    tiles: [
      {
        title: 'Paie des collectivités territoriales',
        description: 'Dépêche sur la généralisation du suivi numérique de la paie.',
        type: 'route',
        badge: 'Modernisation',
        to: '/actualites',
      },
      {
        title: 'Circulaires d’exécution',
        description: 'Consulter les circulaires fictives de démonstration.',
        type: 'route',
        badge: 'Textes',
        to: '/documentation?cat=Textes%20r%C3%A9glementaires',
      },
      {
        title: 'Espace Ordonnateurs',
        description: 'Accès authentifié aux workflows budgétaires et comptables.',
        type: 'demo',
        badge: 'Hors périmètre',
        demoMessage: 'Portail privé ordonnateurs désactivé dans cette maquette publique.',
      },
    ],
  },
];

export const STATS_STRIP = [
  { label: 'Recettes ordinaires (exemple)', value: '+7,4 %', note: 'À fin novembre 2026' },
  { label: 'Publications mensuelles', value: '24 / an', note: 'Finances publiques & locales' },
  { label: 'Couverture nationale', value: '12 régions', note: 'Trésoreries & perceptions' },
  { label: 'Accès catalogue démo', value: '12 fiches', note: 'Recherche & filtres locaux' },
];

export const DOC_CATEGORIES = [
  'Toutes',
  'Bulletins statistiques',
  'Finances locales',
  'Textes réglementaires',
  'Rapports & Études',
  'Formulaires & Guides',
];

export const DOC_YEARS = ['Toutes', '2026', '2025', '2024', '2023'];

export const DOCUMENTS = [
  {
    id: 'p2-doc-01',
    ref: 'BSFP-2026-11',
    title: 'Bulletin mensuel de statistiques des finances publiques — Novembre 2026',
    category: 'Bulletins statistiques',
    year: '2026',
    date: 'Décembre 2026',
    format: 'PDF',
    size: '1,8 Mo',
    summary:
      'Synthèse fictive des recettes ordinaires, des dépenses de fonctionnement, de l’investissement public et du solde budgétaire à fin novembre 2026.',
    highlights: [
      'Recettes fiscales et non fiscales consolidées',
      'Exécution des dépenses ordinaires et d’investissement',
      'Solde des comptes spéciaux du Trésor',
    ],
  },
  {
    id: 'p2-doc-02',
    ref: 'BSFL-2026-10',
    title: 'Bulletin mensuel de statistiques des finances locales — Octobre 2026',
    category: 'Finances locales',
    year: '2026',
    date: 'Novembre 2026',
    format: 'PDF',
    size: '1,4 Mo',
    summary:
      'Panorama mensuel (données de démonstration) des ressources propres, transferts de TVA et dépenses d’équipement des collectivités territoriales.',
    highlights: [
      'Recettes gérées par l’État pour le compte des collectivités',
      'Investissements locaux par niveau territorial',
      'Excédents globaux cumulés',
    ],
  },
  {
    id: 'p2-doc-03',
    ref: 'REG-2026-04',
    title: 'Circulaire relative à la dématérialisation des pièces justificatives de dépenses',
    category: 'Textes réglementaires',
    year: '2026',
    date: 'Septembre 2026',
    format: 'PDF',
    size: '920 Ko',
    summary:
      'Cadre fictif normalisant les échanges électroniques de pièces comptables entre ordonnateurs et comptables publics.',
    highlights: [
      'Format normalisé des bordereaux numériques',
      'Archivage électronique sécurisé',
      'Calendrier de déploiement progressif',
    ],
  },
  {
    id: 'p2-doc-04',
    ref: 'GUIDE-2026-02',
    title: 'Guide pratique du contribuable : taxe d’habitation et taxe de services communaux',
    category: 'Formulaires & Guides',
    year: '2026',
    date: 'Juin 2026',
    format: 'PDF',
    size: '640 Ko',
    summary:
      'Fiche pédagogique pour lire son avis d’imposition, anticiper les échéances et connaître les justificatifs de règlement.',
    highlights: [
      'Calendrier annuel de paiement',
      'Démarche en cas d’avis non reçu',
      'Lecture guidée des rubriques de l’avis',
    ],
  },
  {
    id: 'p2-doc-05',
    ref: 'OMCP-2026-01',
    title: 'Tableau de bord semestriel de la commande publique — S1 2026',
    category: 'Rapports & Études',
    year: '2026',
    date: 'Juillet 2026',
    format: 'CSV',
    size: '410 Ko',
    summary:
      'Jeu de données ouvert fictif sur la répartition sectorielle et régionale des marchés publics attribués au S1 2026.',
    highlights: [
      'Répartition travaux, fournitures et services',
      'Part attribuée aux PME',
      'Délais moyens d’attribution',
    ],
  },
  {
    id: 'p2-doc-06',
    ref: 'BSFP-2025-12',
    title: 'Bilan annuel d’exécution budgétaire des finances publiques — Exercice 2025',
    category: 'Bulletins statistiques',
    year: '2025',
    date: 'Février 2026',
    format: 'PDF',
    size: '3,2 Mo',
    summary:
      'Synthèse annuelle fictive des grands équilibres budgétaires de 2025 accompagnée de séries pluriannuelles.',
    highlights: [
      'Comparaison pluriannuelle 2023–2025',
      'Ratios d’exécution des charges du Trésor',
      'Glossaire budgétaire de référence',
    ],
  },
  {
    id: 'p2-doc-07',
    ref: 'FORM-2025-09',
    title: 'Modèle de demande de renseignement ou de duplicata de quittance',
    category: 'Formulaires & Guides',
    year: '2025',
    date: 'Octobre 2025',
    format: 'DOCX',
    size: '280 Ko',
    summary:
      'Formulaire type de démonstration listant les pièces courantes pour une demande auprès d’une perception locale.',
    highlights: [
      'Références fiscales requises',
      'Liste des pièces d’identité',
      'Modèle pédagogique non officiel',
    ],
  },
  {
    id: 'p2-doc-08',
    ref: 'REG-2025-07',
    title: 'Recueil synthétique sur la réforme des marchés publics',
    category: 'Textes réglementaires',
    year: '2025',
    date: 'Mai 2025',
    format: 'PDF',
    size: '2,1 Mo',
    summary:
      'Notes d’application fictives encadrant la transparence, la soumission électronique et le suivi des délais de paiement.',
    highlights: [
      'Dématérialisation intégrale des plis',
      'Accès des PME et coopératives',
      'Suivi des délais de mandatement',
    ],
  },
  {
    id: 'p2-doc-09',
    ref: 'BSFL-2025-06',
    title: 'Rapport comparatif des finances des collectivités territoriales 2025',
    category: 'Finances locales',
    year: '2025',
    date: 'Août 2025',
    format: 'PDF',
    size: '2,5 Mo',
    summary:
      'Analyse thématique fictive de la structure fiscale et des dépenses d’investissement des communes et régions.',
    highlights: [
      'Autonomie fiscale territoriale',
      'Taux d’engagement des budgets d’équipement',
      'Indicateurs régionaux consolidés',
    ],
  },
  {
    id: 'p2-doc-10',
    ref: 'ETUDE-2024-11',
    title: 'Étude sur la modernisation de la gestion intégrée de la dépense (GID)',
    category: 'Rapports & Études',
    year: '2024',
    date: 'Novembre 2024',
    format: 'PDF',
    size: '1,9 Mo',
    summary:
      'Retour d’expérience fictif sur l’interopérabilité des plateformes publiques et la fluidification des circuits comptables.',
    highlights: [
      'Réduction des délais de visa',
      'Indicateurs de qualité de service ordonnateurs',
      'Feuille de route 2025–2027',
    ],
  },
  {
    id: 'p2-doc-11',
    ref: 'CHARTE-2024-03',
    title: 'Charte Iltizam & Code de déontologie des services du Trésor',
    category: 'Textes réglementaires',
    year: '2024',
    date: 'Mars 2024',
    format: 'PDF',
    size: '780 Ko',
    summary:
      'Engagements d’accueil, d’éthique, d’intégrité et de transparence envers l’ensemble des usagers.',
    highlights: [
      'Principes de neutralité et d’équité',
      'Qualité de l’accueil physique et numérique',
      'Traitement diligent des demandes citoyennes',
    ],
  },
  {
    id: 'p2-doc-12',
    ref: 'BSFP-2023-12',
    title: 'Rétrospective statistique des finances publiques — Année 2023',
    category: 'Bulletins statistiques',
    year: '2023',
    date: 'Janvier 2024',
    format: 'PDF',
    size: '2,9 Mo',
    summary:
      'Archive de démonstration permettant de tester le filtrage multi-années du catalogue documentaire.',
    highlights: [
      'Séries statistiques archivées 2023',
      'Structure annuelle des recettes',
      'Note méthodologique',
    ],
  },
];

export const NEWS_ARTICLES = [
  {
    id: 'p2-news-1',
    date: '14 décembre 2026',
    tag: 'Statistiques',
    featured: true,
    title: 'Bulletin mensuel des finances publiques à fin novembre 2026 disponible',
    excerpt:
      'Découvrez les grands agrégats fictifs d’exécution budgétaire, recettes ordinaires et investissements publics.',
    body: 'La publication mensuelle de démonstration consolide les principaux indicateurs de recettes fiscales, dépenses ordinaires et dépenses d’investissement afin d’offrir une information claire et structurée aux citoyens, analystes et administrations.',
    docLink: '/documentation?q=BSFP-2026-11',
  },
  {
    id: 'p2-news-2',
    date: '22 mai 2026',
    tag: 'Coopération',
    featured: false,
    title: 'Visite de travail d’une délégation de la République de Côte d’Ivoire',
    excerpt:
      'Partage d’expérience sur la modernisation comptable, la transparence budgétaire et les services numériques.',
    body: 'Les échanges organisés à Rabat ont mis l’accent sur la dématérialisation de la dépense publique, le pilotage de la trésorerie et la qualité de service aux usagers (article fictif de démonstration).',
  },
  {
    id: 'p2-news-3',
    date: '02 avril 2026',
    tag: 'Coopération',
    featured: false,
    title: 'Rencontre technique avec une délégation de la République du Burundi',
    excerpt:
      'Ateliers consacrés aux finances des collectivités territoriales et aux statistiques mensuelles.',
    body: 'Cette visite institutionnelle de travail a permis de présenter l’organisation territoriale du réseau comptable et la publication périodique des statistiques locales (article fictif).',
  },
  {
    id: 'p2-news-4',
    date: '18 février 2026',
    tag: 'Modernisation',
    featured: false,
    title: 'Traitement numérique de la paie du personnel des collectivités territoriales',
    excerpt:
      'Poursuite de la généralisation des outils dématérialisés pour fiabiliser les délais de paie.',
    body: 'Le programme d’accompagnement des collectivités territoriales vise une meilleure traçabilité des pièces justificatives et une simplification des échanges entre services RH et comptables publics.',
  },
  {
    id: 'p2-news-5',
    date: '09 janvier 2026',
    tag: 'Réglementation',
    featured: false,
    title: 'Nouvelles fiches pratiques sur la dématérialisation des dépenses',
    excerpt:
      'Des guides synthétiques à destination des ordonnateurs et entreprises titulaires de marchés.',
    body: 'Ces fiches de démonstration regroupent les bonnes pratiques de transmission électronique des pièces justificatives afin de réduire les traitements papier.',
    docLink: '/documentation?q=REG-2026-04',
  },
];

export const FAQ_TOPICS = ['Tous', 'Taxes locales', 'Avis & quittances', 'Prototype & démo', 'Collectivités'];

export const FAQ_LIST = [
  {
    id: 'p2-faq-1',
    topic: 'Taxes locales',
    question: 'Quelles taxes locales relèvent des services de recouvrement de la TGR ?',
    answer:
      'Les services couvrent notamment la taxe d’habitation, la taxe de services communaux, la taxe professionnelle ainsi que les amendes transactionnelles forfaitaires (radars fixes).',
  },
  {
    id: 'p2-faq-2',
    topic: 'Avis & quittances',
    question: 'Comment agir si je n’ai pas reçu mon avis d’imposition ?',
    answer:
      'Sur le portail réel, le service « Avis d’imposition non reçu » permet de retrouver ses références ou d’être orienté vers la perception compétente muni de ses justificatifs.',
  },
  {
    id: 'p2-faq-3',
    topic: 'Avis & quittances',
    question: 'Comment récupérer une quittance après un paiement ?',
    answer:
      'Après règlement électronique sur la plateforme officielle, la référence de transaction permet d’éditer la quittance officielle. Ce parcours est simulé uniquement en mode information dans ce prototype.',
  },
  {
    id: 'p2-faq-4',
    topic: 'Prototype & démo',
    question: 'Pourquoi les boutons de connexion et paiement ouvrent-ils un message d’information ?',
    answer:
      'Il s’agit d’un prototype front-end non officiel (exercice interne Wonderful & Co). Aucune donnée réelle, aucun compte et aucun paiement bancaire ne sont traités ici.',
  },
  {
    id: 'p2-faq-5',
    topic: 'Collectivités',
    question: 'Où consulter les statistiques des finances locales et des marchés publics ?',
    answer:
      'Dans la page « Documentation et publications », filtrez par catégorie « Finances locales » ou « Rapports & Études » pour prévisualiser et télécharger les documents de démonstration.',
  },
];

export const ECOSYSTEM_PORTALS = [
  { name: 'Portail Marocain des Marchés Publics', tag: 'Commande publique' },
  { name: 'Observatoire Marocain de la Commande Publique', tag: 'Indicateurs' },
  { name: 'Gestion Intégrée de la Dépense (GID)', tag: 'Ordonnateurs' },
  { name: 'Bibliothèque FONDAFIP', tag: 'Recherche' },
  { name: 'Maroc.ma — Portail National', tag: 'Royaume du Maroc' },
  { name: 'Charte Iltizam & Déontologie', tag: 'Engagements' },
];

export function downloadDemoFile(doc) {
  const text = [
    '====================================================================',
    'TRÉSORERIE GÉNÉRALE DU ROYAUME — PROTOTYPE NON OFFICIEL (PROP. 2)',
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
    ...doc.highlights.map((h, i) => `  ${i + 1}. ${h}`),
    '',
    '--------------------------------------------------------------------',
    'Mention obligatoire : Prototype non officiel - exercice interne.',
  ].join('\n');

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${doc.ref.toLowerCase()}-demo.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
