import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  Search,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Download,
  MapPin,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  PRACTICAL_TOPICS,
  RECLAMATIONS_INFO,
  ESERVICES_GUIDES,
  REGIONAL_ANNUAIRE,
  INSTITUTION_INFO,
  downloadDemoDocument,
} from '../data/tgrData';
import {
  AR_INSTITUTION_INFO,
  AR_PRACTICAL_TOPICS,
  AR_RECLAMATIONS,
  AR_ANNUAIRE,
  AR_FAQ_ITEMS,
} from '../data/translations';

import imgCollectivites from '../assets/cards/collectivites.jpg';
import imgInstitution from '../assets/cards/institution.jpg';
import imgServiceAvis from '../assets/cards/service-avis.jpg';
import imgMarches from '../assets/cards/subject-marches.jpg';
import imgFonctionnaires from '../assets/cards/subject-fonctionnaires.jpg';
import imgBanque from '../assets/cards/subject-banque.jpg';
import imgBonsTresor from '../assets/cards/bons-tresor.jpg';

const TOPIC_IMAGES = {
  depenses: imgMarches,
  impots: imgServiceAvis,
  fonctionnaires: imgFonctionnaires,
  collectivites: imgCollectivites,
  banque: imgBanque,
  'bons-tresor': imgBonsTresor,
};

const EASE = [0.22, 1, 0.36, 1];

export default function InfosPratiquesPage({ onOpenDemo, lang = 'fr' }) {
  const isAr = lang === 'ar';
  const BreadcrumbIcon = isAr ? ChevronLeft : ChevronRight;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  const instInfo = isAr ? AR_INSTITUTION_INFO : INSTITUTION_INFO;

  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const initialTopic = PRACTICAL_TOPICS.some((t) => t.id === searchParams.get('topic'))
    ? searchParams.get('topic')
    : PRACTICAL_TOPICS[0].id;
  const [activeTopicId, setActiveTopicId] = useState(initialTopic);
  const [faqQuery, setFaqQuery] = useState('');
  const [annuaireQuery, setAnnuaireQuery] = useState('');
  const [downloadedGuideId, setDownloadedGuideId] = useState(null);
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  useEffect(() => {
    const paramTopic = searchParams.get('topic');
    if (paramTopic && PRACTICAL_TOPICS.some((t) => t.id === paramTopic)) {
      setActiveTopicId(paramTopic);
    }
  }, [searchParams]);

  useEffect(() => {
    if (!location.hash) return;
    const targetId = location.hash.replace('#', '');
    const el = document.getElementById(targetId);
    if (el) {
      setTimeout(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }), 80);
    }
  }, [location.hash]);

  const handleSelectTopic = (id) => {
    setActiveTopicId(id);
    setSearchParams({ topic: id }, { replace: true });
  };

  const localizedTopics = useMemo(
    () =>
      PRACTICAL_TOPICS.map((t) =>
        isAr && AR_PRACTICAL_TOPICS[t.id] ? { ...t, ...AR_PRACTICAL_TOPICS[t.id] } : t
      ),
    [isAr]
  );

  const activeTopic =
    localizedTopics.find((t) => t.id === activeTopicId) || localizedTopics[0];

  const localizedFaq = useMemo(
    () =>
      FAQ_ITEMS.map((item) =>
        isAr && AR_FAQ_ITEMS[item.id] ? { ...item, ...AR_FAQ_ITEMS[item.id] } : item
      ),
    [isAr]
  );

  const filteredFaq = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return localizedFaq;
    return localizedFaq.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
    );
  }, [localizedFaq, faqQuery]);

  const localizedAnnuaire = useMemo(
    () =>
      REGIONAL_ANNUAIRE.map((office) =>
        isAr && AR_ANNUAIRE[office.id]
          ? {
              ...office,
              ...AR_ANNUAIRE[office.id],
              hours: 'الإثنين–الجمعة · 08:30 – 16:30',
            }
          : office
      ),
    [isAr]
  );

  const filteredAnnuaire = useMemo(() => {
    const q = annuaireQuery.trim().toLowerCase();
    if (!q) return localizedAnnuaire;
    return localizedAnnuaire.filter(
      (office) =>
        office.city.toLowerCase().includes(q) ||
        office.region.toLowerCase().includes(q) ||
        office.office.toLowerCase().includes(q)
    );
  }, [localizedAnnuaire, annuaireQuery]);

  const reclamationsCommitments = isAr
    ? AR_RECLAMATIONS.commitments
    : RECLAMATIONS_INFO.commitments;
  const reclamationsProfiles = isAr
    ? AR_RECLAMATIONS.profileRequirements
    : RECLAMATIONS_INFO.profileRequirements;

  const handleDownloadGuide = (guide) => {
    downloadDemoDocument({
      ref: guide.ref,
      section: 'Guides E-Services',
      category: 'Guides bilingues FR / AR',
      title: `${guide.titleFr} — ${guide.titleAr}`,
      year: '2026',
      date: '2026',
      format: 'PDF',
      size: '320 Ko',
      summary: guide.summary,
      highlights: [
        `Titre français : ${guide.titleFr}`,
        `العنوان بالعربية : ${guide.titleAr}`,
        'Fiche explicative locale générée pour la démonstration.',
      ],
    });
    setDownloadedGuideId(guide.id);
    setTimeout(() => setDownloadedGuideId(null), 2400);
  };

  return (
    <div className="bg-[#F9FAF9] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16">
        {/* En-tête */}
        <div>
          <nav
            aria-label={isAr ? 'مسار التصفح' : 'Fil d’Ariane'}
            className="flex items-center gap-1.5 text-xs text-[#666666] mb-5"
          >
            <Link to="/" className="hover:text-[#0D4A38] transition-colors">
              {isAr ? 'الرئيسية' : 'Accueil'}
            </Link>
            <BreadcrumbIcon className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="font-semibold text-[#0D4A38]" aria-current="page">
              {isAr ? 'معلومات عملية، الشكايات والأسئلة الشائعة' : 'FAQ & Informations pratiques'}
            </span>
          </nav>

          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
            {isAr ? 'مواكبة المرتفقين · الخزينة العامة' : 'Accompagnement des usagers · TGR'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
            {isAr
              ? 'معلومات عملية، الشكايات والأسئلة الشائعة'
              : 'Informations pratiques, Réclamations & FAQ'}
          </h1>
          <p className="text-sm text-[#555555] mt-2 max-w-2xl">
            {isAr
              ? 'المجالات العملية الستة للخزينة العامة للمملكة، الأدلة الثنائية اللغة للخدمات عن بعد، دليل الخزينات الجهوية والأسئلة الأكثر شيوعاً.'
              : 'Les six domaines pratiques de la Trésorerie Générale du Royaume, les guides bilingues E-Services, l’annuaire régional et les réponses aux questions fréquentes.'}
          </p>
        </div>

        {/* 1. LES 6 DOMAINES D'INFORMATIONS PRATIQUES TGR */}
        <section>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-1">
                {isAr ? 'أدلة حسب المجال' : 'Guides par domaine'}
              </p>
              <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'معلومات عملية' : 'Informations pratiques'}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={isAr ? 'مجالات المعلومات العملية' : 'Domaines d’informations pratiques'}
              className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-md shadow-[0_4px_18px_rgba(0,0,0,0.04)]"
            >
              {localizedTopics.map((topic) => {
                const selected = topic.id === activeTopic.id;
                return (
                  <button
                    key={topic.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => handleSelectTopic(topic.id)}
                    className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
                      selected ? 'text-white' : 'text-[#111111] hover:text-[#0D4A38]'
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="practical-topic-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#0D4A38] rounded-md"
                      />
                    )}
                    <span className="relative z-10">{topic.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${activeTopic.id}-${lang}`}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.32, ease: EASE }}
              className="surface-card rounded-md overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              <div className="lg:col-span-5 h-56 lg:h-auto overflow-hidden bg-[#EFEFEF]">
                <img
                  src={TOPIC_IMAGES[activeTopic.id] || imgInstitution}
                  alt={activeTopic.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="lg:col-span-7 p-7 sm:p-9 flex flex-col justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#111111]">
                  {isAr ? 'ركن عملي' : 'Rubrique pratique'}
                </span>
                <h3 className="text-2xl font-extrabold text-[#111111] mt-1">{activeTopic.title}</h3>
                <p className="text-sm text-[#555555] mt-2 leading-relaxed">{activeTopic.summary}</p>
                <ul className="mt-5 space-y-2.5">
                  {activeTopic.items.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#111111]">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0D4A38] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* 2. GUIDES BILINGUES E-SERVICES (FR / AR) */}
        <section id="guides" className="scroll-mt-10 surface-card rounded-md p-7 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-1.5">
                {isAr
                  ? 'بوابة الخدمات عن بعد · دعائم ثنائية اللغة'
                  : 'Portail E-Services · Supports bilingues FR / AR'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'الأدلة العملية للاستعمال' : 'Guides pratiques d’utilisation'}
              </h2>
              <p className="text-sm text-[#555555] mt-2 max-w-2xl">
                {isAr
                  ? 'اطلعوا على الأدلة الرسمية للمواكبة (وحدة 4T، إنشاء الحساب، تغيير البريد الإلكتروني، كلمة السر والمصادقة الثنائية 2FA).'
                  : 'Retrouvez les guides officiels d’accompagnement (module 4T, création de compte, e-mail, mot de passe et authentification 2FA) en fiches locales téléchargeables.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {ESERVICES_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="p-5 rounded-md bg-[#F9FAF9] flex flex-col justify-between gap-4 hover:bg-white hover:shadow-[0_12px_30px_rgba(13,74,56,0.12)] transition-all"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#111111]">
                    {guide.ref}
                  </span>
                  <h3 className="text-sm font-bold text-[#111111] mt-1.5 leading-snug">
                    {isAr ? guide.titleAr : guide.titleFr}
                  </h3>
                  <p
                    dir={isAr ? 'ltr' : 'rtl'}
                    className="text-xs font-semibold text-[#0D4A38] mt-1"
                  >
                    {isAr ? guide.titleFr : guide.titleAr}
                  </p>
                  {!isAr && (
                    <p className="text-xs text-[#555555] mt-2 leading-relaxed">{guide.summary}</p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDownloadGuide(guide)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors"
                >
                  {downloadedGuideId === guide.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C784]" aria-hidden="true" />
                      <span>{isAr ? 'تم تحميل الدليل' : 'Guide téléchargé'}</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5 text-[#E5C784]" aria-hidden="true" />
                      <span>{isAr ? 'تحميل الدليل (تجريبي)' : 'Télécharger le guide (démo)'}</span>
                    </>
                  )}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 3. DISPOSITIF RÉCLAMATIONS EN LIGNE */}
        <section id="reclamations" className="scroll-mt-10 surface-card rounded-md p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-1.5">
                {isAr ? 'جودة الخدمة وقابلية التتبع' : 'Qualité de service & traçabilité'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                {isAr
                  ? 'الشكايات عبر الإنترنت — دليل قبل البدء'
                  : 'Réclamations en ligne — Guide avant de commencer'}
              </h2>
              <p className="text-sm text-[#555555] mt-2 max-w-2xl">
                {isAr
                  ? 'تلبيةً لتطلعات المواطنين والشركاء، يرتكز نظام معالجة الشكايات على ثلاثة التزامات أساسية ويتطلب إدخال معرفات دقيقة حسب فئتكم.'
                  : 'Pour répondre aux attentes des citoyens et partenaires, le dispositif de réclamations repose sur trois engagements et requiert des identifiants précis selon votre profil.'}
              </p>
            </div>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={() =>
                onOpenDemo({
                  title: isAr ? 'إيداع شكاية عبر الإنترنت' : 'Poster une réclamation en ligne',
                  description: isAr
                    ? 'تم تعطيل الإيداع الاسمي للشكايات في هذا النموذج التجريبي غير الرسمي لضمان عدم جمع أي معطيات شخصية.'
                    : 'Le dépôt nominatif de réclamations est désactivé dans ce prototype front-end non officiel afin de ne collecter aucune donnée personnelle.',
                  badge: isAr ? 'خارج النطاق' : 'Hors périmètre démo',
                })
              }
              className="inline-flex items-center gap-2 px-5 py-3 text-xs sm:text-sm font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors shrink-0"
            >
              <span>{isAr ? 'الولوج للإيداع (تجريبي)' : 'Accéder au dépôt (démo)'}</span>
              <ArrowIcon className="w-4 h-4 text-[#E5C784]" aria-hidden="true" />
            </motion.button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {reclamationsCommitments.map((text, idx) => (
              <div key={text} className="p-5 rounded-md bg-[#F9FAF9]">
                <span className="text-xs font-extrabold text-[#C59638]">0{idx + 1}</span>
                <p className="text-sm font-semibold text-[#111111] mt-2 leading-relaxed">{text}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#0D4A38] mb-4">
              {isAr ? 'المراجع المطلوبة حسب وضعيتكم' : 'Références à renseigner selon votre statut'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {reclamationsProfiles.map((row) => (
                <div
                  key={row.profile}
                  className="p-4 rounded-md bg-[#F9FAF9] hover:bg-white hover:shadow-[0_10px_28px_rgba(13,74,56,0.10)] transition-all"
                >
                  <p className="text-xs font-extrabold text-[#0D4A38]">{row.profile}</p>
                  <p className="text-xs text-[#4A4A4A] mt-1 leading-relaxed">{row.requirement}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. ANNUAIRE DU RÉSEAU TERRITORIAL */}
        <section id="annuaire" className="scroll-mt-10 surface-card rounded-md p-7 sm:p-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-1.5">
                {isAr
                  ? 'الشبكة الترابية · معطيات تجريبية'
                  : 'Réseau territorial · Données de démonstration'}
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#111111] tracking-tight">
                {isAr ? 'دليل الخزينات الجهوية' : 'Annuaire des Trésoreries Régionales'}
              </h2>
            </div>

            <div className="relative w-full lg:w-80 bg-[#F9FAF9] rounded-md">
              <label htmlFor="annuaire-search" className="sr-only">
                {isAr ? 'البحث حسب المدينة أو الجهة' : 'Filtrer par ville ou région'}
              </label>
              <Search
                className="w-4 h-4 text-[#0D4A38] absolute start-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="annuaire-search"
                type="search"
                value={annuaireQuery}
                onChange={(e) => setAnnuaireQuery(e.target.value)}
                placeholder={isAr ? 'بحث حسب المدينة أو الجهة...' : 'Filtrer par ville ou région...'}
                className="w-full ps-10 pe-4 py-2.5 text-xs sm:text-sm rounded-md bg-transparent text-[#111111] placeholder-[#737373] focus:outline-none focus:ring-2 focus:ring-[#0D4A38]"
              />
            </div>
          </div>

          {filteredAnnuaire.length === 0 ? (
            <p className="text-sm text-[#555555] py-6 text-center">
              {isAr
                ? `لم يتم العثور على أي خزينة لـ «${annuaireQuery}».`
                : `Aucune trésorerie trouvée pour « ${annuaireQuery} ».`}
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredAnnuaire.map((office) => (
                <div
                  key={office.id}
                  className="p-4 rounded-md bg-[#F9FAF9] hover:bg-white hover:shadow-[0_12px_30px_rgba(13,74,56,0.12)] transition-all space-y-1.5"
                >
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                    <MapPin className="w-3.5 h-3.5 text-[#0D4A38] shrink-0" aria-hidden="true" />
                    <span>{office.city}</span>
                  </div>
                  <p className="text-xs font-bold text-[#0D4A38] leading-snug">{office.office}</p>
                  <p className="text-[11px] text-[#555555] leading-relaxed">{office.address}</p>
                  <p dir="ltr" className="text-xs font-semibold text-[#111111] pt-1 inline-block">
                    {office.phone}
                  </p>
                  <p className="text-[11px] text-[#666666]">{office.hours}</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 5. FAQ RECHERCHABLE + SIÈGE RABAT */}
        <section id="faq" className="scroll-mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-5">
            <h2 className="text-2xl font-extrabold text-[#111111] tracking-tight">
              {isAr ? 'الأسئلة الشائعة' : 'Questions fréquentes'}
            </h2>

            <div className="relative bg-white rounded-md shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
              <label htmlFor="faq-search" className="sr-only">
                {isAr ? 'البحث في الأسئلة الشائعة' : 'Rechercher dans la FAQ'}
              </label>
              <Search
                className="w-4 h-4 text-[#0D4A38] absolute start-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="faq-search"
                type="search"
                value={faqQuery}
                onChange={(e) => setFaqQuery(e.target.value)}
                placeholder={
                  isAr
                    ? 'ابحث عن سؤال (ضريبة، وصل، شكاية، نشرة)...'
                    : 'Rechercher une question (taxe, quittance, réclamation, bulletin)...'
                }
                className="w-full ps-11 pe-4 py-3.5 text-sm rounded-md bg-transparent text-[#111111] placeholder-[#737373] focus:outline-none focus:ring-2 focus:ring-[#0D4A38]"
              />
            </div>

            <div className="space-y-3">
              {filteredFaq.length === 0 ? (
                <div className="surface-card rounded-md p-8 text-center text-sm text-[#555555]">
                  {isAr
                    ? `لا توجد نتائج لـ «${faqQuery}».`
                    : `Aucune question trouvée pour « ${faqQuery} ».`}
                </div>
              ) : (
                filteredFaq.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className="surface-card rounded-md overflow-hidden">
                      <h3>
                        <button
                          type="button"
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          aria-expanded={isOpen}
                          className={`w-full ${
                            isAr ? 'text-right' : 'text-left'
                          } px-6 py-5 flex items-center justify-between gap-4 group`}
                        >
                          <div>
                            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#111111] mb-1">
                              {item.topic}
                            </span>
                            <span className="text-sm sm:text-base font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors">
                              {item.question}
                            </span>
                          </div>
                          <ChevronDown
                            className={`w-5 h-5 shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-[#0D4A38]' : 'text-[#C59638]'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28, ease: EASE }}
                            className="overflow-hidden"
                          >
                            <p className="px-6 pb-6 text-sm text-[#4A4A4A] leading-relaxed">
                              {item.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <aside id="coordonnees" className="scroll-mt-10 lg:col-span-4 space-y-6">
            <div className="surface-card rounded-md overflow-hidden">
              <img
                src={imgCollectivites}
                alt={isAr ? 'المقر المركزي — حي الرياض، الرباط' : 'Siège central Hay Riad, Rabat'}
                className="w-full h-36 object-cover"
              />
              <div className="p-6 space-y-2.5 text-sm text-[#3A3A3A]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                  {isAr ? 'بيانات الاتصال' : 'Coordonnées'}
                </span>
                <h3 className="text-lg font-bold text-[#111111]">
                  {isAr ? 'المقر المركزي — الرباط' : 'Siège central — Rabat'}
                </h3>
                <p className="text-xs leading-relaxed text-[#555555]">
                  {instInfo.address}
                  <br />
                  {instInfo.postalBox}
                </p>
                <p dir="ltr" className="text-sm font-bold text-[#0D4A38] inline-block">
                  {instInfo.phone}
                </p>
                <p className="text-xs text-[#666666]">{instInfo.hours}</p>
              </div>
            </div>

            <div className="surface-card rounded-md overflow-hidden">
              <img
                src={imgInstitution}
                alt={isAr ? 'ميثاق التزام والأخلاقيات' : 'Charte Iltizam et déontologie'}
                className="w-full h-32 object-cover"
              />
              <div className="p-6">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#111111]">
                  {isAr ? 'الشفافية' : 'Transparence'}
                </span>
                <h3 className="text-base font-bold text-[#111111] mt-1">
                  {isAr ? 'ميثاق «التزام» والأخلاقيات' : 'Charte Iltizam & Déontologie'}
                </h3>
                <p className="text-xs text-[#555555] mt-2 leading-relaxed">
                  {isAr
                    ? 'التزامات جودة الاستقبال، الانفتاح والنزاهة تجاه كافة المرتفقين.'
                    : 'Engagements d’accueil, d’ouverture et d’intégrité envers tous les usagers.'}
                </p>
                <Link
                  to="/documentation?q=Iltizam"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#0D4A38] hover:text-[#C59638] transition-colors"
                >
                  <span>{isAr ? 'الاطلاع على الميثاق' : 'Consulter la charte'}</span>
                  <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </aside>
        </section>
      </div>
    </div>
  );
}
