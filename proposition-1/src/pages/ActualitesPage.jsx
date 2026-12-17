import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, ArrowRight, FileText } from 'lucide-react';
import { NEWS_ITEMS } from '../data/tgrData';

const TAGS = ['Toutes', 'Statistiques', 'Coopération', 'Modernisation', 'Réglementation'];

export default function ActualitesPage() {
  const [selectedTag, setSelectedTag] = useState('Toutes');
  const [expandedId, setExpandedId] = useState(NEWS_ITEMS[0].id);

  const visibleNews =
    selectedTag === 'Toutes'
      ? NEWS_ITEMS
      : NEWS_ITEMS.filter((item) => item.tag === selectedTag);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-xs text-[#64707D] mb-4">
        <Link to="/" className="hover:text-[#0F2537] hover:underline">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#0F2537]" aria-current="page">
          Actualités
        </span>
      </nav>

      <div className="border-b border-[#DCD9D0] pb-6 mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B8532A] mb-1">
          Dépêches institutionnelles · Données fictives
        </p>
        <h1 className="font-editorial text-3xl font-bold text-[#0F2537]">
          Actualités de la Trésorerie Générale du Royaume
        </h1>
        <p className="text-sm text-[#52606D] mt-2 max-w-2xl">
          Suivez les publications mensuelles, la coopération internationale et les chantiers de
          modernisation des services publics financiers.
        </p>

        {/* Filtres par thème */}
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filtrer les actualités par thème">
          {TAGS.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                aria-pressed={active}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded border transition-colors ${
                  active
                    ? 'bg-[#0F2537] text-white border-[#0F2537]'
                    : 'bg-white text-[#364152] border-[#DCD9D0] hover:border-[#0F2537]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {visibleNews.map((item) => {
          const isOpen = expandedId === item.id;
          return (
            <article
              key={item.id}
              className="bg-white border border-[#DCD9D0] rounded overflow-hidden"
            >
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs mb-2">
                  <span className="inline-flex items-center gap-1 text-[#64707D]">
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {item.date}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-[#F1F4F7] text-[#0F2537] font-semibold text-[11px]">
                    {item.tag}
                  </span>
                </div>

                <h2 className="font-editorial text-xl font-bold text-[#0F2537] leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm text-[#52606D] mt-2 leading-relaxed">{item.excerpt}</p>

                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-[#ECEAE4] space-y-4">
                    <p className="text-sm text-[#2D3748] leading-relaxed">{item.body}</p>
                    {item.relatedDocId && (
                      <Link
                        to="/documentation"
                        className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded bg-[#FAF9F6] border border-[#DCD9D0] text-[#0F2537] hover:border-[#B8532A] hover:text-[#B8532A]"
                      >
                        <FileText className="w-4 h-4" aria-hidden="true" />
                        <span>Consulter le document associé dans Documentation</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                )}

                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setExpandedId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="text-xs font-semibold text-[#B8532A] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8532A] rounded"
                  >
                    {isOpen ? 'Réduire la dépêche' : 'Lire la dépêche complète →'}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
