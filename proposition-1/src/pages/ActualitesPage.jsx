import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, ChevronLeft, ArrowRight, ArrowLeft } from 'lucide-react';
import { NEWS_ITEMS } from '../data/tgrData';
import { AR_NEWS_ITEMS, AR_NEWS_TAGS } from '../data/translations';

import imgBulletins from '../assets/cards/bulletins.jpg';
import imgInstitution from '../assets/cards/institution.jpg';
import imgBonsTresor from '../assets/cards/bons-tresor.jpg';
import imgFonctionnaires from '../assets/cards/subject-fonctionnaires.jpg';
import imgReclamations from '../assets/cards/subject-reclamations.jpg';

const TAGS = ['Toutes', 'Statistiques', 'Coopération', 'Modernisation', 'Réglementation'];
const IMAGES = [imgBulletins, imgInstitution, imgBonsTresor, imgFonctionnaires, imgReclamations];
const EASE = [0.22, 1, 0.36, 1];

export default function ActualitesPage({ lang = 'fr' }) {
  const [selectedTag, setSelectedTag] = useState('Toutes');
  const [expandedId, setExpandedId] = useState(NEWS_ITEMS[0].id);
  const isAr = lang === 'ar';
  const BreadcrumbIcon = isAr ? ChevronLeft : ChevronRight;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;

  const visibleNews = (
    selectedTag === 'Toutes' ? NEWS_ITEMS : NEWS_ITEMS.filter((item) => item.tag === selectedTag)
  ).map((item) => (isAr && AR_NEWS_ITEMS[item.id] ? { ...item, ...AR_NEWS_ITEMS[item.id] } : item));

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
            {isAr ? 'المستجدات' : 'Actualités'}
          </span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#111111] mb-2">
              {isAr
                ? 'أخبار مؤسساتية · معطيات تجريبية'
                : 'Dépêches institutionnelles · Données fictives'}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#111111] tracking-tight">
              {isAr ? 'مستجدات الخزينة العامة للمملكة' : 'Actualités du Trésor'}
            </h1>
          </div>

          <div
            className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-md shadow-[0_4px_18px_rgba(0,0,0,0.04)]"
            role="group"
            aria-label={isAr ? 'تصفية حسب الموضوع' : 'Filtrer par thème'}
          >
            {TAGS.map((tag) => {
              const active = selectedTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTag(tag)}
                  aria-pressed={active}
                  className={`relative px-3.5 py-2 text-xs font-semibold rounded-md transition-colors ${
                    active ? 'text-white' : 'text-[#111111] hover:text-[#0D4A38]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="news-tag-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#0D4A38] rounded-md"
                    />
                  )}
                  <span className="relative z-10">{isAr ? AR_NEWS_TAGS[tag] || tag : tag}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-6">
          {visibleNews.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: idx * 0.06, ease: EASE }}
                whileHover={{ y: -3 }}
                className="surface-card rounded-md overflow-hidden flex flex-col md:flex-row group"
              >
                <div className="md:w-72 h-48 md:h-auto shrink-0 overflow-hidden">
                  <img
                    src={IMAGES[idx % IMAGES.length]}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-106"
                  />
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 text-xs font-bold mb-2">
                      <span className="text-[#111111] uppercase tracking-wider">{item.tag}</span>
                      <span className="text-[#666666] font-medium">{item.date}</span>
                    </div>
                    <h2 className="text-xl font-bold text-[#111111] group-hover:text-[#0D4A38] transition-colors leading-snug">
                      {item.title}
                    </h2>
                    <p className="text-sm text-[#555555] mt-2 leading-relaxed">{item.excerpt}</p>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="pt-4 mt-4 space-y-4">
                            <p className="text-sm text-[#222222] leading-relaxed">{item.body}</p>
                            {item.relatedDocId && (
                              <Link
                                to="/documentation"
                                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors"
                              >
                                <span>
                                  {isAr ? 'الاطلاع على الوثيقة المرتبطة' : 'Consulter le document associé'}
                                </span>
                                <ArrowIcon className="w-3.5 h-3.5 text-[#E5C784]" aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div className="mt-5">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isOpen ? null : item.id)}
                      aria-expanded={isOpen}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D4A38] hover:text-[#C59638] transition-colors"
                    >
                      <span>
                        {isOpen
                          ? isAr
                            ? 'طيّ الخبر'
                            : 'Réduire la dépêche'
                          : isAr
                            ? 'قراءة الخبر كاملاً'
                            : 'Lire la dépêche complète'}
                      </span>
                      <ArrowIcon className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
