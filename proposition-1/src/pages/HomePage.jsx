import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { Search, ArrowRight, ArrowLeft, ArrowUpRight, ArrowUpLeft, CheckCircle2 } from 'lucide-react';
import {
  INSTITUTION_INFO,
  INSTITUTION_MISSIONS,
  ESERVICES_HIGHLIGHTS,
  QUICK_SERVICES,
  USER_PROFILES,
  DOCUMENTS,
  NEWS_ITEMS,
  PARTNER_PORTALS,
  downloadDemoDocument,
} from '../data/tgrData';
import {
  AR_INSTITUTION_INFO,
  AR_HERO_CARDS,
  AR_QUICK_SERVICES,
  AR_USER_PROFILES,
  AR_KPIS,
  AR_INSTITUTION_MISSIONS,
  AR_ESERVICES_HIGHLIGHTS,
  AR_PARTNER_PORTALS,
  AR_NEWS_ITEMS,
  AR_DOCUMENTS,
  AR_DOC_CATEGORIES,
} from '../data/translations';

import imgHeroPaiement from '../assets/cards/hero-paiement.jpg';
import imgServicePaiement from '../assets/cards/service-paiement.jpg';
import imgServiceAvis from '../assets/cards/service-avis.jpg';
import imgServiceQuittances from '../assets/cards/service-quittances.jpg';
import imgServiceTeleservices from '../assets/cards/service-teleservices.jpg';
import imgTaxesLocales from '../assets/cards/subject-taxes-locales.jpg';
import imgReclamations from '../assets/cards/subject-reclamations.jpg';
import imgMarches from '../assets/cards/subject-marches.jpg';
import imgFonctionnaires from '../assets/cards/subject-fonctionnaires.jpg';
import imgBanque from '../assets/cards/subject-banque.jpg';
import imgAvis from '../assets/cards/avis.jpg';
import imgCollectivites from '../assets/cards/collectivites.jpg';
import imgBulletins from '../assets/cards/bulletins.jpg';
import imgInstitution from '../assets/cards/institution.jpg';
import imgBonsTresor from '../assets/cards/bons-tresor.jpg';

const EASE = [0.22, 1, 0.36, 1];
const SLIDE_INTERVAL_MS = 5000;

const HERO_CARDS_FR = [
  {
    id: 'card-paiement',
    kicker: 'Services aux citoyens · 2026',
    shortTitle: 'Paiement en ligne',
    title: 'Paiement en ligne & démarches fiscales',
    subtitle:
      'Taxe d’habitation et Taxe de services communaux, taxe professionnelle, avis d’imposition, radars fixes et quittances.',
    ctaLabel: 'Accéder aux téléservices',
    secondaryLabel: 'Guide impôts & taxes',
    secondaryTo: '/informations-pratiques?topic=impots',
    image: imgHeroPaiement,
    actionType: 'demo',
    demoInfo: {
      title: 'Paiement en ligne & Téléservices',
      description:
        'Le module réel de télépaiement bancaire est volontairement désactivé dans ce prototype front-end non officiel.',
      badge: 'Mode démo',
    },
  },
  {
    id: 'card-bulletins',
    kicker: 'Transparence budgétaire',
    shortTitle: 'Bulletins & Publications',
    title: 'Bulletins statistiques & publications 2026',
    subtitle:
      'Consultez les bulletins mensuels des finances publiques et locales, les rapports d’exécution de la Loi de Finances et les textes réglementaires.',
    ctaLabel: 'Explorer la documentation',
    secondaryLabel: 'Bulletins mensuels',
    secondaryTo: '/documentation?section=Bulletins',
    image: imgBulletins,
    actionType: 'route',
    to: '/documentation',
  },
  {
    id: 'card-collectivites',
    kicker: 'Territoires & Entreprises',
    shortTitle: 'Collectivités & Marchés',
    title: 'Collectivités territoriales & marchés publics',
    subtitle:
      'Suivez la modernisation de la dépense publique, le système de paie wadef @ujour, les finances locales et les portails partenaires.',
    ctaLabel: 'Découvrir les actualités',
    secondaryLabel: 'Infos collectivités',
    secondaryTo: '/informations-pratiques?topic=collectivites',
    image: imgCollectivites,
    actionType: 'route',
    to: '/actualites',
  },
];

const SERVICE_IMAGES = {
  'paiement-en-ligne': imgServicePaiement,
  'avis-imposition': imgServiceAvis,
  quittances: imgServiceQuittances,
  'espace-teleservices': imgServiceTeleservices,
};

const PROFILE_ACTION_IMAGES = {
  contribuable: [imgTaxesLocales, imgAvis, imgReclamations],
  entreprise: [imgMarches, imgServicePaiement, imgBonsTresor],
  fonctionnaire: [imgFonctionnaires, imgServiceTeleservices, imgReclamations],
  collectivite: [imgBulletins, imgFonctionnaires, imgCollectivites],
  ordonnateur: [imgBanque, imgBulletins, imgMarches],
  drh: [imgFonctionnaires, imgServiceQuittances, imgReclamations],
  banque: [imgBanque, imgBonsTresor, imgReclamations],
};

const NEWS_IMAGES = [imgBanque, imgInstitution, imgBonsTresor];

const ANIMATED_KPIS = [
  {
    id: 'recettes',
    target: 7.4,
    prefix: '+',
    suffix: ' %',
    decimals: 1,
    barPercent: 74,
    label: 'Recettes ordinaires',
    sublabel: 'Bulletin des finances publiques · fin nov. 2026',
  },
  {
    id: 'impots-directs',
    target: 12.9,
    prefix: '+',
    suffix: ' %',
    decimals: 1,
    barPercent: 89,
    label: 'Impôts directs',
    sublabel: 'Hausse annuelle cumulée à fin novembre',
  },
  {
    id: 'douane',
    target: 11.1,
    prefix: '+',
    suffix: ' %',
    decimals: 1,
    barPercent: 82,
    label: 'Droits de douane',
    sublabel: 'Contribution à la progression des recettes',
  },
  {
    id: 'enregistrement',
    target: 8.3,
    prefix: '+',
    suffix: ' %',
    decimals: 1,
    barPercent: 78,
    label: 'Enregistrement & timbre',
    sublabel: 'Avec +5,5 % sur les impôts indirects',
  },
];

function AnimatedCounter({ target, prefix = '', suffix = '', decimals = 0, triggerCount = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false, amount: 0.25 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) {
      setDisplay(0);
      return undefined;
    }
    const duration = triggerCount > 0 ? 1100 : 2100;
    const start = performance.now();
    let frame;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(target * eased);
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, target, triggerCount]);

  const formatted = decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString();

  return (
    <span ref={ref} dir="ltr" className="font-numerals tabular-nums inline-block">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}

// Carte Repère fixe au survol : chiffres Outfit Or + ombre Chrome nette + ligne verte animée
function KpiCard({ kpi, idx, isAr }) {
  const cardRef = useRef(null);
  const inView = useInView(cardRef, { once: false, amount: 0.25 });
  const [isHovered, setIsHovered] = useState(false);
  const [hoverTick, setHoverTick] = useState(0);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.25 }}
      transition={{ duration: 0.85, delay: idx * 0.12, ease: EASE }}
      onMouseEnter={() => {
        setIsHovered(true);
        setHoverTick((prev) => prev + 1);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative rounded-md p-6 overflow-hidden group cursor-default bg-white transition-all duration-300 ${
        isHovered
          ? 'shadow-[0_24px_52px_-8px_rgba(13,74,56,0.26),0_10px_22px_-6px_rgba(17,17,17,0.14)] ring-1 ring-[#0D4A38]/10'
          : 'shadow-[0_4px_20px_rgba(17,17,17,0.06),0_1px_3px_rgba(17,17,17,0.04)] ring-1 ring-black/[0.03]'
      }`}
    >
      <p className="text-xs font-bold uppercase tracking-wider text-[#555555]">{kpi.label}</p>

      <p className="text-4xl sm:text-[42px] font-bold text-[#C59638] tracking-tight leading-none mt-3.5">
        <AnimatedCounter
          target={kpi.target}
          prefix={kpi.prefix}
          suffix={kpi.suffix}
          decimals={kpi.decimals}
          triggerCount={hoverTick}
        />
      </p>

      <div className="mt-5 h-[3px] w-full bg-[#EFEFEF] rounded-full overflow-hidden">
        <motion.div
          key={`bar-${inView ? 'in' : 'out'}-${hoverTick}`}
          initial={{ width: '0%' }}
          animate={{ width: inView ? `${kpi.barPercent}%` : '0%' }}
          transition={{
            duration: hoverTick > 0 ? 1.15 : 1.9,
            delay: hoverTick > 0 ? 0.04 : 0.15 + idx * 0.12,
            ease: EASE,
          }}
          className="h-full bg-[#C59638] rounded-full"
        />
      </div>

      <p className="text-xs text-[#555555] mt-3 leading-relaxed">{kpi.sublabel}</p>

      {/* Ligne inférieure vert souverain : gauche -> droite en FR, droite -> gauche en AR */}
      <motion.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isHovered ? 1 : 0 }}
        transition={{ duration: 0.75, ease: EASE }}
        className={`${
          isAr ? 'origin-right' : 'origin-left'
        } absolute bottom-0 inset-x-0 h-[3px] bg-[#0D4A38]`}
      />
    </motion.div>
  );
}

// Révélation lettre par lettre (FR) ou mot par mot de droite à gauche (AR, pour préserver les ligatures arabes)
function TypeRevealText({
  text,
  as = 'span',
  className = '',
  startDelay = 0,
  charDelay = 0.022,
  showCursor = false,
  isAr = false,
}) {
  const Tag = as;
  const words = text.split(' ');

  if (isAr) {
    const wordDelay = Math.max(charDelay * 3.2, 0.045);
    return (
      <Tag className={className} aria-label={text}>
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            aria-hidden="true"
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.28,
              delay: startDelay + idx * wordDelay,
              ease: EASE,
            }}
            className="inline-block"
          >
            {word}
            {idx < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        ))}
        {showCursor && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            transition={{
              delay: startDelay + words.length * wordDelay,
              duration: 1.1,
              times: [0, 0.15, 0.75, 1],
            }}
            className="inline-block w-[2.5px] h-[0.85em] bg-[#C59638] mr-1.5 align-middle rounded-full"
          />
        )}
      </Tag>
    );
  }

  let runningIndex = 0;

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, wordIdx) => {
        const chars = Array.from(word);
        const wordStart = runningIndex;
        runningIndex += chars.length + 1;

        return (
          <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap" aria-hidden="true">
            {chars.map((char, charIdx) => (
              <motion.span
                key={charIdx}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.22,
                  delay: startDelay + (wordStart + charIdx) * charDelay,
                  ease: EASE,
                }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
            {wordIdx < words.length - 1 && '\u00A0'}
          </span>
        );
      })}
      {showCursor && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{
            delay: startDelay + runningIndex * charDelay,
            duration: 1.1,
            times: [0, 0.15, 0.75, 1],
          }}
          className="inline-block w-[2.5px] h-[0.85em] bg-[#C59638] ml-1.5 align-middle rounded-full"
        />
      )}
    </Tag>
  );
}

function MoroccanCornerMotif() {
  return (
    <>
      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -left-16 -top-14 w-64 h-64 sm:w-80 sm:h-80 opacity-[0.075]"
      >
        {[0, 64, 128, 192].map((x) =>
          [0, 64, 128, 192].map((y) =>
            x + y <= 192 ? (
              <g key={`tl-${x}-${y}`} transform={`translate(${x}, ${y})`}>
                <rect x="14" y="14" width="36" height="36" stroke="#0D4A38" strokeWidth="1.2" />
                <rect
                  x="14"
                  y="14"
                  width="36"
                  height="36"
                  transform="rotate(45 32 32)"
                  stroke="#C59638"
                  strokeWidth="1.2"
                />
                <circle cx="32" cy="32" r="3.5" fill="#C59638" />
              </g>
            ) : null
          )
        )}
      </svg>

      <svg
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-10 -bottom-10 w-64 h-64 sm:w-80 sm:h-80 opacity-[0.11]"
      >
        {[0, 64, 128, 192].map((x) =>
          [0, 64, 128, 192].map((y) =>
            x + y >= 128 ? (
              <g key={`br-${x}-${y}`} transform={`translate(${x}, ${y})`}>
                <rect x="14" y="14" width="36" height="36" stroke="#0D4A38" strokeWidth="1.2" />
                <rect
                  x="14"
                  y="14"
                  width="36"
                  height="36"
                  transform="rotate(45 32 32)"
                  stroke="#C59638"
                  strokeWidth="1.2"
                />
                <circle cx="32" cy="32" r="3.5" fill="#C59638" />
              </g>
            ) : null
          )
        )}
      </svg>
    </>
  );
}

export default function HomePage({ onOpenDemo, lang = 'fr' }) {
  const [tick, setTick] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProfileId, setActiveProfileId] = useState(USER_PROFILES[0].id);
  const [downloadedId, setDownloadedId] = useState(null);
  const navigate = useNavigate();

  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const CornerArrow = isAr ? ArrowUpLeft : ArrowUpRight;

  useEffect(() => {
    if (isCarouselHovered) return undefined;
    const interval = setInterval(() => {
      setTick((prev) => prev + 1);
    }, SLIDE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [isCarouselHovered]);

  const heroCards = HERO_CARDS_FR.map((card, i) => {
    if (!isAr) return card;
    const ar = AR_HERO_CARDS[i];
    return {
      ...card,
      kicker: ar.kicker,
      shortTitle: ar.shortTitle,
      title: ar.title,
      subtitle: ar.subtitle,
      ctaLabel: ar.ctaLabel,
      secondaryLabel: ar.secondaryLabel,
      demoInfo: card.demoInfo
        ? { title: ar.demoTitle, description: ar.demoDesc, badge: ar.demoBadge }
        : undefined,
    };
  });

  const activeCardIndex = ((tick % heroCards.length) + heroCards.length) % heroCards.length;
  const activeCard = heroCards[activeCardIndex];

  const localizedProfiles = USER_PROFILES.map((profile) => {
    if (!isAr || !AR_USER_PROFILES[profile.id]) return profile;
    const arP = AR_USER_PROFILES[profile.id];
    return {
      ...profile,
      shortLabel: arP.shortLabel,
      summary: arP.summary,
      actions: profile.actions.map((act, idx) => ({
        ...act,
        title: arP.actions[idx]?.title || act.title,
        description: arP.actions[idx]?.description || act.description,
        demoDetail: arP.actions[idx]?.demoDetail || act.demoDetail,
      })),
    };
  });

  const activeProfile =
    localizedProfiles.find((p) => p.id === activeProfileId) || localizedProfiles[0];

  const localizedQuickServices = QUICK_SERVICES.map((svc) =>
    isAr && AR_QUICK_SERVICES[svc.id] ? { ...svc, ...AR_QUICK_SERVICES[svc.id] } : svc
  );

  const localizedKpis = ANIMATED_KPIS.map((kpi) =>
    isAr && AR_KPIS[kpi.id] ? { ...kpi, ...AR_KPIS[kpi.id] } : kpi
  );

  const localizedMissions = INSTITUTION_MISSIONS.map((m) =>
    isAr && AR_INSTITUTION_MISSIONS[m.id] ? { ...m, ...AR_INSTITUTION_MISSIONS[m.id] } : m
  );

  const localizedEservices = ESERVICES_HIGHLIGHTS.map((item) =>
    isAr && AR_ESERVICES_HIGHLIGHTS[item.id] ? { ...item, ...AR_ESERVICES_HIGHLIGHTS[item.id] } : item
  );

  const localizedPartners = PARTNER_PORTALS.map((p) =>
    isAr && AR_PARTNER_PORTALS[p.id] ? { ...p, ...AR_PARTNER_PORTALS[p.id] } : p
  );

  const latestNews = NEWS_ITEMS.slice(0, 3).map((item) =>
    isAr && AR_NEWS_ITEMS[item.id] ? { ...item, ...AR_NEWS_ITEMS[item.id] } : item
  );

  const featuredDocs = DOCUMENTS.filter((doc) => doc.featured).map((doc) =>
    isAr && AR_DOCUMENTS[doc.id]
      ? {
          ...doc,
          title: AR_DOCUMENTS[doc.id].title,
          date: AR_DOCUMENTS[doc.id].date,
          category: AR_DOC_CATEGORIES[doc.category] || doc.category,
        }
      : doc
  );

  const institutionalTitle =
    lang === 'ar'
      ? INSTITUTION_INFO.nameAr
      : lang === 'amz'
        ? INSTITUTION_INFO.nameAmazigh
        : INSTITUTION_INFO.nameFr;

  const handleSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/documentation?q=${encodeURIComponent(trimmed)}` : '/documentation');
  };

  const handleQuickDownload = (doc) => {
    downloadDemoDocument(doc);
    setDownloadedId(doc.id);
    setTimeout(() => setDownloadedId(null), 2400);
  };

  const handleHeroCardClick = (card) => {
    if (card.actionType === 'route') {
      navigate(card.to);
    } else {
      onOpenDemo(card.demoInfo);
    }
  };

  const jumpToCard = (targetIdx) => {
    const diff = (targetIdx - activeCardIndex + heroCards.length) % heroCards.length;
    if (diff > 0) setTick((prev) => prev + diff);
  };

  const visibleSlots = [tick - 1, tick, tick + 1];

  return (
    <div className="bg-white text-[#111111]">
      {/* 1. HERO 50 / 50 : EN ARABE RTL, LE TEXTE EST NATURELLEMENT À DROITE ET LE CARROUSEL À GAUCHE */}
      <section className="relative bg-[#F9FAF9] pt-6 pb-20 sm:pt-8 sm:pb-24 overflow-hidden">
        <MoroccanCornerMotif />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          {/* Titre institutionnel pur sans carte ni point, avec reflet lumineux vitré */}
          <div className="flex justify-start mb-6 sm:mb-8">
            <motion.div
              initial={{ opacity: 0, x: isAr ? 12 : -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="relative inline-flex items-center gap-3 py-1 select-none"
            >
              <motion.span
                aria-hidden="true"
                animate={{
                  opacity: [0.35, 0.72, 0.35],
                  scale: [0.97, 1.04, 0.97],
                }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute -inset-x-4 -inset-y-1.5 bg-gradient-to-r from-[#0D4A38]/12 via-[#C59638]/22 to-transparent blur-xl"
              />

              <div className="relative overflow-hidden inline-flex items-center gap-2.5">
                <span className="relative z-10 text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#0D4A38]">
                  {institutionalTitle}
                  <span className="mx-2 text-[#C59638]">·</span>
                  <span className="text-[#C59638]">2026</span>
                </span>

                <span
                  className="relative z-10 w-10 h-[1.5px] bg-gradient-to-r from-[#C59638] to-transparent hidden sm:inline-block"
                  aria-hidden="true"
                />

                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-130%' }}
                  animate={{ x: '240%' }}
                  transition={{
                    duration: 3.2,
                    repeat: Infinity,
                    repeatDelay: 2.0,
                    ease: 'easeInOut',
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 z-20 -skew-x-12 bg-gradient-to-r from-transparent via-white/75 to-transparent mix-blend-overlay"
                />
              </div>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10 items-center">
            {/* COLONNE TEXTE (50 %) */}
            <div
              className="lg:col-span-6 min-w-0 space-y-6 lg:pe-4"
              onMouseEnter={() => setIsCarouselHovered(true)}
              onMouseLeave={() => setIsCarouselHovered(false)}
            >
              <div className="min-h-[225px] sm:min-h-[245px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeCard.id}-${lang}`}
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, x: isAr ? 12 : -12 }}
                    transition={{ duration: 0.24, ease: EASE }}
                    className="space-y-4"
                  >
                    <TypeRevealText
                      as="p"
                      text={activeCard.kicker}
                      startDelay={0.02}
                      charDelay={0.015}
                      isAr={isAr}
                      className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D4A38]"
                    />

                    <TypeRevealText
                      as="h1"
                      text={activeCard.title}
                      startDelay={0.1}
                      charDelay={0.024}
                      showCursor
                      isAr={isAr}
                      className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#111111] tracking-[-0.03em] leading-[1.18]"
                    />

                    <TypeRevealText
                      as="p"
                      text={activeCard.subtitle}
                      startDelay={0.34}
                      charDelay={0.0085}
                      isAr={isAr}
                      className="text-sm sm:text-base text-[#4A4A4A] leading-relaxed max-w-xl"
                    />

                    <motion.div
                      initial={{ opacity: 0, x: isAr ? 14 : -14 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.42, delay: 0.42, ease: EASE }}
                      className="pt-2 flex flex-wrap items-center gap-3.5"
                    >
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleHeroCardClick(activeCard)}
                        className="group/cta inline-flex items-center gap-2.5 px-6 py-3 text-sm font-semibold rounded-md bg-[#0D4A38] text-white hover:bg-[#C59638] hover:text-[#111111] transition-colors duration-300 shadow-[0_8px_24px_rgba(13,74,56,0.2)]"
                      >
                        <span>{activeCard.ctaLabel}</span>
                        <ArrowIcon
                          className="w-4 h-4 text-[#E5C784] group-hover/cta:text-[#111111] transition-colors duration-300"
                          aria-hidden="true"
                        />
                      </motion.button>

                      <Link
                        to={activeCard.secondaryTo}
                        className="inline-flex items-center gap-1.5 px-4 py-3 text-sm font-bold text-[#111111] hover:text-[#0D4A38] transition-colors group"
                      >
                        <span>{activeCard.secondaryLabel}</span>
                        <ArrowIcon
                          className={`w-4 h-4 text-[#C59638] transition-transform duration-300 ${
                            isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                          }`}
                          aria-hidden="true"
                        />
                      </Link>
                    </motion.div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Barres discrètes de sélection */}
              <div
                className="flex items-center gap-3 pt-1"
                aria-label={isAr ? 'اختر الموضوع الرئيسي' : 'Sélectionner un thème vedette'}
              >
                {heroCards.map((item, idx) => {
                  const isActive = idx === activeCardIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => jumpToCard(idx)}
                      aria-label={item.shortTitle}
                      aria-pressed={isActive}
                      className="group py-2 flex items-center gap-2 focus-visible:outline-none"
                    >
                      <span
                        className={`block h-[3px] rounded-full transition-all duration-500 ${
                          isActive
                            ? 'w-12 bg-[#C59638]'
                            : 'w-6 bg-[#111111]/15 group-hover:bg-[#0D4A38]/40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* COLONNE CARROUSEL 3 CARTES (50 %) — dir="ltr" interne pour la géométrie des coordonnées X */}
            <div className="lg:col-span-6 min-w-0" dir="ltr">
              <div
                onMouseEnter={() => setIsCarouselHovered(true)}
                onMouseLeave={() => setIsCarouselHovered(false)}
                aria-roledescription="carousel"
                aria-label={
                  isAr
                    ? 'بطاقات الخزينة العامة للمملكة'
                    : 'Trois cartes photos vedettes de la Trésorerie Générale du Royaume'
                }
                className="relative w-full h-[370px] sm:h-[430px] lg:h-[475px] overflow-hidden select-none rounded-md"
              >
                <AnimatePresence initial={false} mode="popLayout">
                  {visibleSlots.map((slot) => {
                    const offset = slot - tick;
                    const cardIndex =
                      ((slot % heroCards.length) + heroCards.length) % heroCards.length;
                    const card = heroCards[cardIndex];
                    const isCenter = offset === 0;

                    const targetX = offset === 0 ? '0%' : offset > 0 ? '103%' : '-103%';
                    const targetOpacity = isCenter ? 1 : 0.3;
                    const targetScale = isCenter ? 1 : 0.92;

                    return (
                      <motion.div
                        key={slot}
                        initial={{ x: '160%', opacity: 0, scale: 0.88 }}
                        animate={{
                          x: targetX,
                          opacity: targetOpacity,
                          scale: targetScale,
                          zIndex: isCenter ? 20 : 10,
                        }}
                        exit={{ x: '-160%', opacity: 0, scale: 0.88, zIndex: 5 }}
                        transition={{ duration: 0.92, ease: EASE }}
                        onClick={() => {
                          if (isCenter) {
                            handleHeroCardClick(card);
                          } else if (offset === 1) {
                            setTick((prev) => prev + 1);
                          }
                        }}
                        className={`absolute inset-y-0 left-1/2 -ml-[39%] w-[78%] rounded-md overflow-hidden cursor-pointer group ${
                          isCenter
                            ? 'shadow-[0_24px_56px_rgba(13,74,56,0.2)]'
                            : 'shadow-[0_8px_24px_rgba(17,17,17,0.08)]'
                        }`}
                      >
                        <motion.img
                          src={card.image}
                          alt={card.shortTitle}
                          animate={{ scale: isCenter ? 1.04 : 1 }}
                          transition={{ duration: 4.8, ease: 'easeOut' }}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B221B]/80 via-[#0B221B]/12 to-transparent" />

                        <div
                          dir={isAr ? 'rtl' : 'ltr'}
                          className="absolute bottom-0 inset-x-0 p-5 sm:p-6"
                        >
                          <motion.div
                            initial={false}
                            animate={{ opacity: isCenter ? 1 : 0.5, y: isCenter ? 0 : 6 }}
                            transition={{ duration: 0.5, ease: EASE }}
                            className="inline-flex items-center gap-2"
                          >
                            <span
                              className="w-4 h-[2px] bg-[#C59638] shrink-0"
                              aria-hidden="true"
                            />
                            <span className="text-xs sm:text-sm font-bold tracking-wide text-[#E5C784] group-hover:text-white transition-colors">
                              {card.shortTitle}
                            </span>
                          </motion.div>
                        </div>

                        {isCenter && (
                          <div className="absolute bottom-0 inset-x-0 h-[3px] bg-white/20">
                            <motion.div
                              key={`bar-${tick}-${isCarouselHovered}`}
                              initial={{ width: isCarouselHovered ? '50%' : '0%' }}
                              animate={{ width: isCarouselHovered ? '50%' : '100%' }}
                              transition={{
                                duration: isCarouselHovered ? 0 : SLIDE_INTERVAL_MS / 1000,
                                ease: 'linear',
                              }}
                              className="h-full bg-[#C59638]"
                            />
                          </div>
                        )}
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BARRE DE RECHERCHE FLOTTANTE GLASSMORPHIC */}
      <div className="relative z-20 max-w-2xl mx-auto px-5 sm:px-8 -mt-8 sm:-mt-9">
        <div className="relative group">
          <motion.span
            aria-hidden="true"
            animate={{ opacity: [0.42, 0.8, 0.42], scale: [0.98, 1.03, 0.98] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -inset-x-4 -inset-y-2 rounded-full bg-gradient-to-r from-[#0D4A38]/14 via-[#C59638]/24 to-[#0D4A38]/14 blur-xl"
          />

          <motion.form
            onSubmit={handleSearch}
            role="search"
            aria-label={isAr ? 'البحث في البوابة' : 'Rechercher sur le portail'}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.5, ease: EASE }}
            className="relative overflow-hidden bg-white/80 backdrop-blur-md rounded-full p-2 sm:p-2.5 ring-1 ring-[#C59638]/35 focus-within:ring-[#0D4A38]/45 shadow-[0_18px_46px_rgba(13,74,56,0.11)] flex flex-col sm:flex-row items-stretch sm:items-center gap-2 transition-shadow duration-300"
          >
            <motion.span
              aria-hidden="true"
              initial={{ x: '-120%' }}
              animate={{ x: '240%' }}
              transition={{ duration: 3.6, repeat: Infinity, repeatDelay: 2.4, ease: 'easeInOut' }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/3 z-0 -skew-x-12 bg-gradient-to-r from-transparent via-[#C59638]/18 to-transparent"
            />

            <label htmlFor="quick-portal-search" className="sr-only">
              {isAr ? 'بحث' : 'Rechercher'}
            </label>
            <div className="relative z-10 flex items-center flex-1">
              <Search className="w-4 h-4 text-[#C59638] ms-4 shrink-0" aria-hidden="true" />
              <input
                id="quick-portal-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={isAr ? 'بحث...' : 'Rechercher...'}
                className="w-full px-3 py-2.5 text-sm text-[#111111] placeholder-[#666666] bg-transparent focus:outline-none"
              />
            </div>
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className="relative z-10 px-6 py-2.5 text-xs sm:text-sm font-semibold rounded-full bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors shrink-0 shadow-[0_6px_18px_rgba(13,74,56,0.18)]"
            >
              {isAr ? 'بحث' : 'Rechercher'}
            </motion.button>
          </motion.form>
        </div>
      </div>

      {/* 2. SERVICES PRIORITAIRES — SÉRIE STUDIO UNIFIÉE SUR FOND GRIS CLAIR */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 sm:pt-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: EASE }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
              {isAr ? 'الخدمات الإلكترونية' : 'Services en ligne'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              {isAr ? 'الولوج السريع إلى المساطر' : 'Accès rapides aux démarches'}
            </h2>
          </div>
          <p className="text-sm text-[#555555] max-w-md">
            {isAr
              ? 'الخدمات الرقمية الأساسية معروضة بوضوح وبأسلوب بصري موحد وراقٍ.'
              : 'Les téléservices essentiels présentés avec clarté, sans bordures lourdes ni doublons.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {localizedQuickServices.map((service, index) => (
            <motion.button
              key={service.id}
              type="button"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
              whileHover={{ y: -8 }}
              whileTap={{ scale: 0.985 }}
              onClick={() =>
                onOpenDemo({
                  title: service.title,
                  description: service.demoNote,
                  badge: service.badge,
                })
              }
              className={`surface-card gold-shimmer ${
                isAr ? 'text-right' : 'text-left'
              } rounded-md overflow-hidden flex flex-col group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A38]`}
            >
              <div className="relative h-48 w-full overflow-hidden bg-[#EFEFEF]">
                <img
                  src={SERVICE_IMAGES[service.id] || imgServicePaiement}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                />
                <span className="absolute top-3 start-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#0D4A38] shadow-[0_2px_10px_rgba(17,17,17,0.06)]">
                  {service.badge}
                </span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 inset-x-0 h-[2px] bg-[#C59638] ${
                    isAr ? 'origin-right' : 'origin-left'
                  } scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out`}
                />
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-xs text-[#555555] mt-2 leading-relaxed">{service.subtitle}</p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors">
                  <span>{isAr ? 'فتح الخدمة' : 'Ouvrir le service'}</span>
                  <ArrowIcon
                    className={`w-3.5 h-3.5 text-[#C59638] transition-transform duration-300 ${
                      isAr ? 'group-hover:-translate-x-1.5' : 'group-hover:translate-x-1.5'
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. ACCÈS PAR PROFIL USAGER — 7 PROFILS SUR UNE LIGNE */}
      <section className="bg-[#F9FAF9] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: EASE }}
            className="space-y-6 mb-10"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
                {isAr ? 'ولوج مخصص · 7 فئات للمرتفقين' : 'Accès personnalisés · 7 profils TGR'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'فضاء مخصص حسب فئتكم' : 'Un espace adapté à votre profil'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={isAr ? 'فئات مرتفقي الخزينة العامة' : 'Profils usagers de la TGR'}
              className="inline-flex flex-wrap lg:flex-nowrap gap-1 bg-white p-1.5 rounded-md shadow-[0_4px_20px_rgba(0,0,0,0.04)] max-w-full"
            >
              {localizedProfiles.map((profile) => {
                const selected = profile.id === activeProfile.id;
                return (
                  <button
                    key={profile.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    onClick={() => setActiveProfileId(profile.id)}
                    className={`relative px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-md transition-colors duration-200 whitespace-nowrap ${
                      selected ? 'text-white' : 'text-[#111111] hover:text-[#0D4A38]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="profile-active-bg"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#0D4A38] rounded-md"
                      />
                    )}
                    <span className="relative z-10">{profile.shortLabel}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeProfile.id}-${lang}`}
              initial={{ opacity: 0, x: isAr ? -24 : 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isAr ? 24 : -24 }}
              transition={{ duration: 0.36, ease: EASE }}
            >
              <p className="text-sm sm:text-base text-[#4A4A4A] mb-8 max-w-2xl">
                {activeProfile.summary}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
                {activeProfile.actions.map((action, idx) => {
                  const cardImg =
                    (PROFILE_ACTION_IMAGES[activeProfile.id] || [])[idx] || imgTaxesLocales;
                  const inner = (
                    <>
                      <div className="relative h-44 w-full overflow-hidden">
                        <img
                          src={cardImg}
                          alt={action.title}
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                        />
                        {action.type === 'demo' && (
                          <span className="absolute top-3 end-3 px-2.5 py-1 rounded text-[10px] font-bold uppercase tracking-wider bg-white/95 text-[#0D4A38]">
                            {isAr ? 'تجريبي' : 'Démo'}
                          </span>
                        )}
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors leading-snug">
                            {action.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#555555] mt-2 leading-relaxed">
                            {action.description}
                          </p>
                        </div>
                        <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors">
                          <span>
                            {action.type === 'route'
                              ? isAr
                                ? 'استكشاف الركن'
                                : 'Explorer la rubrique'
                              : isAr
                                ? 'عرض التفاصيل'
                                : 'Voir les détails'}
                          </span>
                          <ArrowIcon
                            className={`w-3.5 h-3.5 text-[#C59638] transition-transform duration-300 ${
                              isAr ? 'group-hover:-translate-x-1.5' : 'group-hover:translate-x-1.5'
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </>
                  );

                  if (action.type === 'route') {
                    return (
                      <motion.div
                        key={action.title}
                        whileHover={{ y: -7 }}
                        whileTap={{ scale: 0.985 }}
                        className="h-full"
                      >
                        <Link
                          to={action.to}
                          className="surface-card gold-shimmer h-full rounded-md overflow-hidden flex flex-col group"
                        >
                          {inner}
                        </Link>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.button
                      key={action.title}
                      type="button"
                      whileHover={{ y: -7 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() =>
                        onOpenDemo({
                          title: action.title,
                          description: action.demoDetail,
                          badge: isAr ? 'مسار خارج النطاق' : 'Parcours hors périmètre',
                        })
                      }
                      className={`surface-card gold-shimmer ${
                        isAr ? 'text-right' : 'text-left'
                      } h-full rounded-md overflow-hidden flex flex-col group`}
                    >
                      {inner}
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 4. REPÈRES & CHIFFRES CLÉS */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#111111] mb-2">
                {isAr
                  ? 'النشرة الشهرية · متم نونبر 2026'
                  : 'Bulletin mensuel · Fin novembre 2026'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'معالم وأرقام رئيسية' : 'Repères & chiffres clés'}
              </h2>
            </div>

            <motion.div whileHover={{ x: isAr ? -4 : 4 }}>
              <Link
                to="/documentation?section=Bulletins"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#111111] hover:text-[#0D4A38] transition-colors"
              >
                <span>
                  {isAr ? 'الاطلاع على النشرات الإحصائية' : 'Consulter les bulletins statistiques'}
                </span>
                <ArrowIcon className="w-4 h-4 text-[#C59638]" aria-hidden="true" />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {localizedKpis.map((kpi, idx) => (
              <KpiCard key={kpi.id} kpi={kpi} idx={idx} isAr={isAr} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACTUALITÉS & DERNIÈRES PUBLICATIONS */}
      <section className="bg-[#F9FAF9] py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
                {isAr ? 'الحياة المؤسساتية' : 'Vie institutionnelle'}
              </p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'المستجدات والمنشورات' : 'Actualités & publications'}
              </h2>
            </div>
            <Link
              to="/actualites"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:text-[#0D4A38] transition-colors group"
            >
              <span>{isAr ? 'كافة المستجدات' : 'Toute l’actualité'}</span>
              <ArrowIcon
                className={`w-4 h-4 text-[#C59638] transition-transform ${
                  isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                }`}
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-10">
            {latestNews.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -7 }}
                className="surface-card rounded-md overflow-hidden flex flex-col group"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={NEWS_IMAGES[idx] || imgInstitution}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <span className="absolute bottom-3 start-3 px-2.5 py-1 rounded text-[11px] font-bold bg-white/95 text-[#0D4A38]">
                    {item.tag}
                  </span>
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-semibold text-[#111111] mb-2">{item.date}</p>
                    <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors leading-snug">
                      <Link to="/actualites">{item.title}</Link>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] mt-2 leading-relaxed">
                      {item.excerpt}
                    </p>
                  </div>
                  <Link
                    to="/actualites"
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors"
                  >
                    <span>{isAr ? 'قراءة المقال' : 'Lire l’article'}</span>
                    <ArrowIcon
                      className={`w-3.5 h-3.5 text-[#C59638] transition-transform ${
                        isAr ? 'group-hover:-translate-x-1.5' : 'group-hover:translate-x-1.5'
                      }`}
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredDocs.map((doc) => (
              <motion.div
                key={doc.id}
                whileHover={{ y: -4 }}
                className="surface-card rounded-md p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 group"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                    {doc.category} · {doc.date}
                  </span>
                  <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors mt-1 leading-snug">
                    {doc.title}
                  </h3>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleQuickDownload(doc)}
                  className="px-4 py-2.5 text-xs font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors shrink-0 inline-flex items-center gap-1.5"
                >
                  {downloadedId === doc.id ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-[#E5C784]" aria-hidden="true" />
                      <span>{isAr ? 'تم التحميل' : 'Téléchargé'}</span>
                    </>
                  ) : (
                    <span>{isAr ? 'اطلاع (تجريبي)' : 'Consulter (démo)'}</span>
                  )}
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. L’INSTITUTION (MISSIONS & TUTELLE) + PARCOURS PUBLICS E-SERVICES */}
      <section id="institution" className="scroll-mt-10 bg-white py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
          <div>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
                  {isAr ? AR_INSTITUTION_INFO.ministry : INSTITUTION_INFO.ministry}
                </p>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
                  {isAr ? 'الخزينة العامة للمملكة' : 'La Trésorerie Générale du Royaume'}
                </h2>
              </div>
              <Link
                to="/informations-pratiques#annuaire"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#111111] hover:text-[#0D4A38] transition-colors group"
              >
                <span>
                  {isAr ? 'دليل الشبكة الترابية للخزينة' : 'Annuaire du réseau territorial'}
                </span>
                <ArrowIcon
                  className={`w-4 h-4 text-[#C59638] transition-transform ${
                    isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {localizedMissions.map((mission) => (
                <div
                  key={mission.id}
                  className="surface-card rounded-md p-6 flex flex-col justify-between group"
                >
                  <div>
                    <span className="inline-block text-xs font-extrabold tracking-widest text-[#0D4A38]">
                      {mission.code}
                    </span>
                    <div className="w-7 h-[2px] bg-[#C59638] mt-2 mb-4" aria-hidden="true" />
                    <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors leading-snug">
                      {mission.title}
                    </h3>
                    <p className="text-xs text-[#555555] mt-2.5 leading-relaxed">
                      {mission.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div id="eservices" className="scroll-mt-10 bg-[#F9FAF9] rounded-md p-7 sm:p-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
                  {isAr
                    ? 'بوابة الخدمات عن بعد · مساطر عمومية (تجريبية)'
                    : 'Portail E-Services · Parcours publics (démo)'}
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                  {isAr
                    ? 'التحقق من الشهادات، الأداء متعدد القنوات وتتبع التحويلات'
                    : 'Vérification d’attestation, Paiement multi-canal & Suivi de virement'}
                </h2>
              </div>
              <Link
                to="/informations-pratiques#guides"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#111111] hover:text-[#0D4A38] transition-colors group shrink-0"
              >
                <span>{isAr ? 'الأدلة الثنائية اللغة (عربي / فرنسي)' : 'Guides bilingues (FR / AR)'}</span>
                <ArrowIcon
                  className={`w-4 h-4 text-[#C59638] transition-transform ${
                    isAr ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {localizedEservices.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onOpenDemo({
                      title: item.title,
                      description: item.demoNote,
                      badge: item.tag,
                    })
                  }
                  className={`surface-card ${
                    isAr ? 'text-right' : 'text-left'
                  } rounded-md p-6 flex flex-col justify-between group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A38]`}
                >
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                      {item.tag}
                    </span>
                    <h3 className="text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors mt-2 leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-[#555555] mt-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors">
                    <span>{isAr ? 'معاينة المسار (تجريبي)' : 'Aperçu du parcours (démo)'}</span>
                    <ArrowIcon
                      className={`w-3.5 h-3.5 text-[#C59638] transition-transform duration-300 ${
                        isAr ? 'group-hover:-translate-x-1.5' : 'group-hover:translate-x-1.5'
                      }`}
                      aria-hidden="true"
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PORTAILS PARTENAIRES */}
      <section id="partenaires" className="scroll-mt-10 bg-[#F9FAF9] py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-9">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-1.5">
                {isAr ? 'المنظومة العمومية' : 'Écosystème public'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'البوابات الشريكة' : 'Portails partenaires'}
              </h2>
            </div>
            <p className="text-xs text-[#555555]">
              {isAr
                ? 'منصات عمومية مجمّعة بوضوح دون تكدس جانبي.'
                : 'Plateformes publiques regroupées sans surcharge latérale.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {localizedPartners.map((portal) => (
              <motion.button
                key={portal.id}
                type="button"
                whileTap={{ scale: 0.99 }}
                onClick={() =>
                  onOpenDemo({
                    title: portal.name,
                    description: isAr
                      ? `${portal.description} بوابة عمومية خارجية خارج نطاق هذا النموذج التجريبي.`
                      : `${portal.description} Portail public externe hors périmètre de cette démo.`,
                    badge: portal.tag,
                  })
                }
                className={`surface-card ${
                  isAr ? 'text-right' : 'text-left'
                } rounded-md p-5 flex items-start justify-between gap-4 group`}
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                    {portal.tag}
                  </span>
                  <h3 className="text-sm font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors mt-1">
                    {portal.name}
                  </h3>
                  <p className="text-xs text-[#555555] mt-1.5 leading-relaxed">
                    {portal.description}
                  </p>
                </div>
                <CornerArrow
                  className="w-4 h-4 text-[#111111] group-hover:text-[#0D4A38] transition-transform duration-300 shrink-0 mt-1"
                  aria-hidden="true"
                />
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
