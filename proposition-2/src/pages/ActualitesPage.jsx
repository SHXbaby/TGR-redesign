import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ChevronRight, ArrowRight, FileText } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/tgrData';

const TAGS = ['Toutes', 'Statistiques', 'Coopération', 'Modernisation', 'Réglementation'];

export default function ActualitesPage() {
  const [tag, setTag] = useState('Toutes');
  const [activeArticleId, setActiveArticleId] = useState(NEWS_ARTICLES[0].id);

  const items =
    tag === 'Toutes' ? NEWS_ARTICLES : NEWS_ARTICLES.filter((a) => a.tag === tag);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-xs text-[#556962] mb-4">
        <Link to="/" className="hover:text-[#0E4D3B] hover:underline">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#0E4D3B]" aria-current="page">
          Actualités
        </span>
      </nav>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#9A6E1D] mb-1">
            Veille institutionnelle · Données de démonstration
          </p>
          <h1 className="text-3xl font-bold text-[#0B3B2D] tracking-tight">Actualités</h1>
        </div>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filtrer par thématique">
          {TAGS.map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTag(t)}
              aria-pressed={tag === t}
              className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors ${
                tag === t
                  ? 'bg-[#0E4D3B] text-white border-[#0E4D3B]'
                  : 'bg-white text-[#3B4E47] border-[#D4DDD8] hover:border-[#0E4D3B]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Grille de cartes avec mise en avant de la première dépêche */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((article, index) => {
          const isLead = index === 0 && tag === 'Toutes';
          const isOpen = activeArticleId === article.id;
          return (
            <article
              key={article.id}
              className={`${
                isLead ? 'md:col-span-2 bg-[#0E4D3B] text-white border-[#0B3B2D]' : 'bg-white text-[#13221D] border-[#D4DDD8]'
              } border rounded-md p-6 flex flex-col justify-between`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5 text-xs mb-2.5">
                  <span
                    className={`px-2 py-0.5 rounded font-semibold text-[11px] ${
                      isLead ? 'bg-[#1A634E] text-[#F2DCAB]' : 'bg-[#EAF3EF] text-[#0E4D3B]'
                    }`}
                  >
                    {article.tag}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 ${
                      isLead ? 'text-emerald-100/80' : 'text-[#556962]'
                    }`}
                  >
                    <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                    {article.date}
                  </span>
                </div>

                <h2 className={`font-bold leading-snug ${isLead ? 'text-2xl' : 'text-lg'}`}>
                  {article.title}
                </h2>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isLead ? 'text-emerald-100/90' : 'text-[#4C6159]'
                  }`}
                >
                  {article.excerpt}
                </p>

                {isOpen && (
                  <div
                    className={`mt-4 pt-4 border-t text-sm leading-relaxed space-y-3 ${
                      isLead
                        ? 'border-[#1E6853] text-emerald-50'
                        : 'border-[#EEF2F0] text-[#2D4039]'
                    }`}
                  >
                    <p>{article.body}</p>
                    {article.docLink && (
                      <Link
                        to={article.docLink}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded ${
                          isLead
                            ? 'bg-[#C9973E] text-[#0B2A20] hover:bg-[#D7A851]'
                            : 'bg-[#EAF3EF] text-[#0E4D3B] hover:bg-[#DCECE5]'
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ouvrir le document associé</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    )}
                  </div>
                )}
              </div>

              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => setActiveArticleId(isOpen ? null : article.id)}
                  aria-expanded={isOpen}
                  className={`text-xs font-semibold hover:underline ${
                    isLead ? 'text-[#F2DCAB]' : 'text-[#0E4D3B]'
                  }`}
                >
                  {isOpen ? 'Fermer le détail' : 'Lire la dépêche complète →'}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
