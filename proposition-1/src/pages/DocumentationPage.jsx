import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Download,
  Eye,
  RotateCcw,
  X,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
} from 'lucide-react';
import {
  DOCUMENTS,
  DOCUMENT_SECTIONS,
  DOCUMENT_CATEGORIES,
  DOCUMENT_YEARS,
  downloadDemoDocument,
} from '../data/tgrData';
import { AR_DOC_SECTIONS, AR_DOC_CATEGORIES, AR_DOCUMENTS } from '../data/translations';

import imgBulletins from '../assets/cards/bulletins.jpg';
import imgCollectivites from '../assets/cards/collectivites.jpg';
import imgBonsTresor from '../assets/cards/bons-tresor.jpg';
import imgServicePaiement from '../assets/cards/service-paiement.jpg';
import imgMarches from '../assets/cards/subject-marches.jpg';
import imgBanque from '../assets/cards/subject-banque.jpg';
import imgFonctionnaires from '../assets/cards/subject-fonctionnaires.jpg';
import imgReclamations from '../assets/cards/subject-reclamations.jpg';

const CATEGORY_IMAGES = {
  Bulletins: imgBulletins,
  'Marchés publics': imgMarches,
  'Collectivités territoriales': imgCollectivites,
  'Fiscalité et recouvrement': imgServicePaiement,
  'Comptabilité publique': imgBanque,
  'Dépenses de personnel': imgFonctionnaires,
  'Rapports & Loi de Finances': imgBonsTresor,
  'Brochures, Codes & Guides': imgReclamations,
  'Formulaires à télécharger': imgReclamations,
};

const EASE = [0.22, 1, 0.36, 1];

export default function DocumentationPage({ lang = 'fr' }) {
  const isAr = lang === 'ar';
  const BreadcrumbIcon = isAr ? ChevronLeft : ChevronRight;

  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [section, setSection] = useState(
    DOCUMENT_SECTIONS.includes(searchParams.get('section'))
      ? searchParams.get('section')
      : 'Toutes les sections'
  );
  const [category, setCategory] = useState(
    DOCUMENT_CATEGORIES.includes(searchParams.get('cat'))
      ? searchParams.get('cat')
      : 'Toutes les catégories'
  );
  const [year, setYear] = useState('Toutes les années');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [downloadedId, setDownloadedId] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('cat');
    const secParam = searchParams.get('section');
    setQuery(qParam || '');
    setCategory(
      catParam && DOCUMENT_CATEGORIES.includes(catParam) ? catParam : 'Toutes les catégories'
    );
    setSection(
      secParam && DOCUMENT_SECTIONS.includes(secParam) ? secParam : 'Toutes les sections'
    );
  }, [searchParams]);

  useEffect(() => {
    if (!previewDoc) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc]);

  const localizedDocs = useMemo(
    () =>
      DOCUMENTS.map((doc) => {
        const ar = AR_DOCUMENTS[doc.id];
        return {
          ...doc,
          displayTitle: isAr && ar ? ar.title : doc.title,
          displayDate: isAr && ar ? ar.date : doc.date,
          displaySummary: isAr && ar ? ar.summary : doc.summary,
          displayHighlights: isAr && ar ? ar.highlights : doc.highlights,
          displaySection: isAr ? AR_DOC_SECTIONS[doc.section] || doc.section : doc.section,
          displayCategory: isAr ? AR_DOC_CATEGORIES[doc.category] || doc.category : doc.category,
        };
      }),
    [isAr]
  );

  const filteredDocs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return localizedDocs.filter((doc) => {
      const matchesSection = section === 'Toutes les sections' || doc.section === section;
      const matchesCategory = category === 'Toutes les catégories' || doc.category === category;
      const matchesYear = year === 'Toutes les années' || doc.year === year;
      const matchesQuery =
        !normalized ||
        doc.title.toLowerCase().includes(normalized) ||
        doc.displayTitle.toLowerCase().includes(normalized) ||
        doc.summary.toLowerCase().includes(normalized) ||
        doc.displaySummary.toLowerCase().includes(normalized) ||
        doc.ref.toLowerCase().includes(normalized) ||
        doc.category.toLowerCase().includes(normalized) ||
        doc.displayCategory.toLowerCase().includes(normalized) ||
        doc.section.toLowerCase().includes(normalized);
      return matchesSection && matchesCategory && matchesYear && matchesQuery;
    });
  }, [localizedDocs, query, section, category, year]);

  const hasActiveFilters =
    query.trim() !== '' ||
    section !== 'Toutes les sections' ||
    category !== 'Toutes les catégories' ||
    year !== 'Toutes les années';

  const resetFilters = () => {
    setQuery('');
    setSection('Toutes les sections');
    setCategory('Toutes les catégories');
    setYear('Toutes les années');
    setSearchParams({});
  };

  const handleDownload = (doc) => {
    downloadDemoDocument(doc);
    setDownloadedId(doc.id);
    setTimeout(() => setDownloadedId(null), 2400);
  };

  return (
    <div className="bg-[#F9FAF9] min-h-screen py-10 sm:py-14">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <nav
          aria-label={isAr ? 'مسار التصفح' : 'Fil d’Ariane'}
          className="flex items-center gap-1.5 text-xs text-[#666666] mb-5"
        >
          <Link to="/" className="hover:text-[#0D4A38] transition-colors">
            {isAr ? 'الرئيسية' : 'Accueil'}
          </Link>
          <BreadcrumbIcon className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#0D4A38]" aria-current="page">
            {isAr ? 'الوثائق والمنشورات' : 'Documentation et publications'}
          </span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
              {isAr ? 'المرجع الوثائقي العمومي · فهرس محلي' : 'Référentiel public TGR · Catalogue local'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              {isAr ? 'الوثائق والمنشورات' : 'Documentation et publications'}
            </h1>
            <p className="text-sm text-[#555555] mt-2 max-w-2xl">
              {isAr
                ? 'اطلعوا على النصوص التشريعية والتنظيمية، المنشورات الرسمية، النشرات الإحصائية الشهرية والاستمارات القابلة للتحميل.'
                : 'Retrouvez les textes législatifs et réglementaires, les publications officielles, les bulletins mensuels de statistiques et les formulaires à télécharger.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setMobileFiltersOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-md bg-white text-[#111111] shadow-xs"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#0D4A38]" aria-hidden="true" />
            <span>
              {mobileFiltersOpen
                ? isAr
                  ? 'إخفاء الفلاتر'
                  : 'Masquer les filtres'
                : isAr
                  ? 'تصفية الفهرس'
                  : 'Filtrer le catalogue'}
            </span>
          </button>
        </motion.div>

        {/* Onglets des rubriques officielles */}
        <div
          className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-md shadow-[0_4px_20px_rgba(0,0,0,0.04)] mb-8"
          role="tablist"
          aria-label={isAr ? 'الأقسام الوثائقية الكبرى' : 'Grandes rubriques documentaires'}
        >
          {DOCUMENT_SECTIONS.map((sec) => {
            const active = section === sec;
            return (
              <button
                key={sec}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSection(sec)}
                className={`relative px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-colors ${
                  active ? 'text-white' : 'text-[#111111] hover:text-[#0D4A38]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="doc-section-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 bg-[#0D4A38] rounded-md"
                  />
                )}
                <span className="relative z-10">
                  {isAr ? AR_DOC_SECTIONS[sec] || sec : sec}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Sidebar de filtres */}
          <aside
            aria-label={isAr ? 'فلاتر الفهرس' : 'Filtres du catalogue'}
            className={`lg:col-span-4 xl:col-span-3 surface-card rounded-md p-6 space-y-6 lg:sticky lg:top-8 ${
              mobileFiltersOpen ? 'block' : 'hidden lg:block'
            }`}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#0D4A38]">
                {isAr ? 'تصفية النتائج' : 'Affiner'}
              </h2>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#C59638] hover:text-[#0D4A38] transition-colors"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  {isAr ? 'إعادة الضبط' : 'Réinitialiser'}
                </button>
              )}
            </div>

            <div>
              <label htmlFor="doc-search" className="block text-xs font-bold text-[#111111] mb-2">
                {isAr ? 'كلمة مفتاحية أو مرجع' : 'Mot-clé ou référence'}
              </label>
              <div className="relative">
                <Search
                  className="w-4 h-4 text-[#0D4A38] absolute start-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="doc-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isAr ? 'صفقات، نشرة، محاسبة، استمارة...' : 'Marchés, BSFP, comptabilité...'
                  }
                  className="w-full ps-10 pe-3 py-2.5 text-sm rounded-md bg-[#F7F8F7] text-[#111111] placeholder-[#737373] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4A38]"
                />
              </div>
            </div>

            <fieldset>
              <legend className="text-xs font-bold text-[#111111] mb-2">
                {isAr ? 'التصنيف الموضوعاتي' : 'Thématique'}
              </legend>
              <div className="space-y-1">
                {DOCUMENT_CATEGORIES.map((cat) => {
                  const active = category === cat;
                  return (
                    <motion.button
                      key={cat}
                      type="button"
                      whileHover={{ x: isAr ? -3 : 3 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setCategory(cat)}
                      aria-pressed={active}
                      className={`w-full ${
                        isAr ? 'text-right' : 'text-left'
                      } px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
                        active
                          ? 'bg-[#0D4A38] text-white'
                          : 'text-[#111111] hover:bg-[#F5F6F5] hover:text-[#0D4A38]'
                      }`}
                    >
                      {isAr ? AR_DOC_CATEGORIES[cat] || cat : cat}
                    </motion.button>
                  );
                })}
              </div>
            </fieldset>

            <div>
              <label htmlFor="doc-year" className="block text-xs font-bold text-[#111111] mb-2">
                {isAr ? 'السنة' : 'Année'}
              </label>
              <select
                id="doc-year"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-md bg-[#F7F8F7] text-[#111111] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D4A38]"
              >
                {DOCUMENT_YEARS.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr === 'Toutes les années' && isAr ? 'جميع السنوات' : yr}
                  </option>
                ))}
              </select>
            </div>
          </aside>

          {/* Résultats */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-5">
            <div className="text-xs text-[#555555]">
              <strong className="text-[#0D4A38] text-sm">{filteredDocs.length}</strong>{' '}
              {isAr
                ? 'وثيقة متاحة'
                : filteredDocs.length > 1
                  ? 'documents disponibles'
                  : 'document disponible'}
            </div>

            {filteredDocs.length === 0 ? (
              <div className="surface-card rounded-md p-12 text-center">
                <h2 className="text-lg font-bold text-[#111111]">
                  {isAr ? 'لم يتم العثور على أي وثيقة' : 'Aucun document trouvé'}
                </h2>
                <p className="text-sm text-[#555555] mt-1">
                  {isAr
                    ? 'عدّلوا معايير التصفية أو أعيدوا ضبط البحث.'
                    : 'Modifiez vos filtres ou réinitialisez la recherche.'}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-5 px-5 py-2.5 text-xs font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225]"
                >
                  {isAr ? 'عرض جميع الوثائق' : 'Afficher tout le catalogue'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredDocs.map((doc, idx) => (
                  <motion.article
                    key={doc.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.25), ease: EASE }}
                    whileHover={{ y: -4 }}
                    className="surface-card gold-shimmer rounded-md overflow-hidden flex flex-col sm:flex-row group"
                  >
                    <div className="sm:w-44 h-36 sm:h-auto shrink-0 overflow-hidden bg-[#EFEFEF]">
                      <img
                        src={CATEGORY_IMAGES[doc.category] || imgBulletins}
                        alt={doc.displayCategory}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                      />
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold mb-1.5">
                          <span className="text-[#111111] uppercase tracking-wider">
                            {doc.displaySection}
                          </span>
                          <span className="text-[#737373] font-medium">
                            · {doc.displayCategory} · {doc.displayDate}
                          </span>
                        </div>
                        <h2 className="text-base sm:text-lg font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors leading-snug">
                          {doc.displayTitle}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#555555] mt-1.5 leading-relaxed">
                          {doc.displaySummary}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5">
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => setPreviewDoc(doc)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md bg-[#F5F6F5] text-[#111111] hover:bg-[#0D4A38] hover:text-white transition-colors"
                        >
                          <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{isAr ? 'معاينة' : 'Aperçu'}</span>
                        </motion.button>
                        <motion.button
                          type="button"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => handleDownload(doc)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors"
                        >
                          {downloadedId === doc.id ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#E5C784]" aria-hidden="true" />
                              <span>{isAr ? 'تم التحميل' : 'Téléchargé'}</span>
                            </>
                          ) : (
                            <>
                              <Download className="w-3.5 h-3.5 text-[#E5C784]" aria-hidden="true" />
                              <span>{isAr ? 'تحميل (تجريبي)' : 'Télécharger (démo)'}</span>
                            </>
                          )}
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modale d'aperçu */}
      <AnimatePresence>
        {previewDoc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/55 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-doc-title"
            onClick={() => setPreviewDoc(null)}
          >
            <motion.div
              dir={isAr ? 'rtl' : 'ltr'}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className="w-full max-w-xl bg-white rounded-md shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-6 py-5 bg-[#0D4A38] text-white flex items-start justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#E5C784]">
                    {previewDoc.ref} · {previewDoc.displaySection} · {previewDoc.displayDate}
                  </p>
                  <h2 id="preview-doc-title" className="text-lg font-bold mt-1">
                    {previewDoc.displayTitle}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewDoc(null)}
                  aria-label={isAr ? 'إغلاق المعاينة' : 'Fermer l’aperçu'}
                  className="p-1.5 rounded-md text-white/80 hover:text-white hover:bg-white/10"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <p className="text-sm text-[#3A3A3A] leading-relaxed">
                  {previewDoc.displaySummary}
                </p>
                <div className="p-4 rounded-md bg-[#F8F9F8]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0D4A38] mb-2">
                    {isAr ? 'أهم مضامين الوثيقة (تجريبي)' : 'Points clés du document (démo)'}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#111111] list-disc ps-5">
                    {previewDoc.displayHighlights.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    className="px-4 py-2 text-xs font-bold rounded-md text-[#111111] hover:bg-[#F5F6F5]"
                  >
                    {isAr ? 'إغلاق' : 'Fermer'}
                  </button>
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => handleDownload(previewDoc)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225]"
                  >
                    <Download className="w-3.5 h-3.5 text-[#E5C784]" aria-hidden="true" />
                    <span>{isAr ? 'تحميل البطاقة التجريبية' : 'Télécharger la fiche démo'}</span>
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
