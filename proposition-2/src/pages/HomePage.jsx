import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  ArrowUpRight,
  CreditCard,
  FileSearch,
  Receipt,
  BookOpen,
  Building2,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  INTENT_SHORTCUTS,
  BENTO_PROFILES,
  STATS_STRIP,
  DOCUMENTS,
  NEWS_ARTICLES,
  ECOSYSTEM_PORTALS,
} from '../data/tgrData';

const INTENT_ICONS = {
  pay: CreditCard,
  notice: FileSearch,
  receipt: Receipt,
  docs: BookOpen,
};

export default function HomePage({ onOpenDemo }) {
  const [query, setQuery] = useState('');
  const [activeProfileId, setActiveProfileId] = useState(BENTO_PROFILES[0].id);
  const navigate = useNavigate();

  const activeProfile =
    BENTO_PROFILES.find((p) => p.id === activeProfileId) || BENTO_PROFILES[0];

  // Suggestions locales instantanées dans la barre de recherche centrale
  const instantMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    return DOCUMENTS.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q) ||
        d.ref.toLowerCase().includes(q)
    ).slice(0, 4);
  }, [query]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    navigate(trimmed ? `/documentation?q=${encodeURIComponent(trimmed)}` : '/documentation');
  };

  return (
    <div>
      {/* 1. HERO CENTRÉ ORIENTÉ INTENTION (Inspiration u.ae + Idarati, coins nets structurés) */}
      <section className="relative bg-white border-b border-[#D9E0DC] overflow-hidden">
        <div className="absolute inset-0 tgr-zellige-accent pointer-events-none" aria-hidden="true" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-[#EAF3EF] border border-[#CFE3DA] text-xs font-semibold text-[#0E4D3B] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#9A6E1D]" aria-hidden="true" />
            <span>Portail numérique des finances publiques · 2026</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0B3B2D] tracking-tight leading-tight">
            Que souhaitez-vous accomplir aujourd’hui ?
          </h1>
          <p className="mt-3.5 text-sm sm:text-base text-[#4C6159] max-w-2xl mx-auto leading-relaxed">
            Accédez rapidement aux démarches fiscales locales, bulletins mensuels, textes
            réglementaires et guides dédiés à votre profil.
          </p>

          {/* Barre de recherche centrale type commande avec aperçu instantané */}
          <div className="mt-7 max-w-2xl mx-auto relative">
            <form
              onSubmit={handleSubmit}
              role="search"
              aria-label="Recherche rapide sur le portail TGR"
              className="flex items-center bg-white border-2 border-[#0E4D3B] rounded-md shadow-sm p-1.5"
            >
              <label htmlFor="p2-hero-search" className="sr-only">
                Rechercher un service, un bulletin ou un formulaire
              </label>
              <Search className="w-5 h-5 text-[#0E4D3B] ml-2.5 shrink-0" aria-hidden="true" />
              <input
                id="p2-hero-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex : bulletin novembre 2026, taxe d’habitation, finances locales..."
                className="flex-1 px-3 py-2 text-sm text-[#13221D] placeholder-[#6B7F77] bg-transparent focus:outline-none"
              />
              <button
                type="submit"
                className="px-5 py-2 text-sm font-semibold rounded bg-[#0E4D3B] text-white hover:bg-[#093528] transition-colors shrink-0"
              >
                Rechercher
              </button>
            </form>

            {instantMatches.length > 0 && (
              <div className="mt-1.5 bg-white border border-[#D4DDD8] rounded-md shadow-lg text-left divide-y divide-[#EEF2F0] z-20 relative">
                {instantMatches.map((doc) => (
                  <Link
                    key={doc.id}
                    to={`/documentation?q=${encodeURIComponent(doc.ref)}`}
                    className="flex items-center justify-between gap-3 px-4 py-2.5 hover:bg-[#F4F6F5] transition-colors"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0E4D3B] truncate">{doc.title}</p>
                      <p className="text-[11px] text-[#5C7068]">
                        {doc.ref} · {doc.category} · {doc.year}
                      </p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#0E4D3B] shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* 4 Tuiles d'intention immédiate (coins structurés 6px) */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-left">
            {INTENT_SHORTCUTS.map((item) => {
              const Icon = INTENT_ICONS[item.id] || BookOpen;
              const baseClass =
                'p-4 rounded-md bg-white border border-[#D4DDD8] hover:border-[#0E4D3B] hover:shadow-sm transition-all flex items-start gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3B]';
              if (item.type === 'route') {
                return (
                  <Link key={item.id} to={item.to} className={baseClass}>
                    <div className="w-9 h-9 rounded bg-[#EAF3EF] text-[#0E4D3B] group-hover:bg-[#0E4D3B] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#13221D] group-hover:text-[#0E4D3B] leading-snug">
                        {item.label}
                      </p>
                      <p className="text-[11px] text-[#5C7068] mt-0.5">{item.sublabel}</p>
                    </div>
                  </Link>
                );
              }
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() =>
                    onOpenDemo({
                      title: item.demoTitle,
                      description: item.demoMessage,
                      badge: 'Parcours démo',
                    })
                  }
                  className={`${baseClass} text-left`}
                >
                  <div className="w-9 h-9 rounded bg-[#FBF6EA] border border-[#EADAB2] text-[#9A6E1D] group-hover:bg-[#0E4D3B] group-hover:text-white group-hover:border-[#0E4D3B] transition-colors flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#13221D] group-hover:text-[#0E4D3B] leading-snug">
                      {item.label}
                    </p>
                    <p className="text-[11px] text-[#5C7068] mt-0.5">{item.sublabel}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. SÉLECTEUR DE PROFIL INTERACTIF + GRILLE BENTO MODULAIRE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A6E1D] mb-1">
              Parcours sur mesure
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0B3B2D] tracking-tight">
              Services organisés par profil usager
            </h2>
          </div>

          {/* Sélecteur de profil structuré (boutons segmentés nets) */}
          <div
            role="tablist"
            aria-label="Choisir votre profil"
            className="inline-flex flex-wrap gap-1.5 bg-white p-1.5 rounded-md border border-[#D4DDD8]"
          >
            {BENTO_PROFILES.map((profile) => {
              const selected = profile.id === activeProfile.id;
              return (
                <button
                  key={profile.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveProfileId(profile.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3B] ${
                    selected
                      ? 'bg-[#0E4D3B] text-white'
                      : 'text-[#3B4E47] hover:bg-[#F4F6F5] hover:text-[#0E4D3B]'
                  }`}
                >
                  {profile.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* GRILLE BENTO ASYMÉTRIQUE (12 colonnes) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Grande carte vedette (7 cols) */}
          <div className="lg:col-span-7 bg-[#0E4D3B] text-white rounded-md p-6 sm:p-7 flex flex-col justify-between border border-[#0B3B2D]">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider rounded bg-[#1A634E] text-[#F2DCAB]">
                  {activeProfile.featured.tag}
                </span>
                <span className="text-xs text-emerald-100/80">{activeProfile.audience}</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                {activeProfile.featured.title}
              </h3>
              <p className="mt-3 text-sm text-emerald-100/85 leading-relaxed">
                {activeProfile.featured.description}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#1D634F] flex flex-wrap items-center gap-3">
              <Link
                to={activeProfile.featured.to}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded bg-[#C9973E] text-[#0B2A20] hover:bg-[#D7A851] transition-colors"
              >
                <span>{activeProfile.featured.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <button
                type="button"
                onClick={() =>
                  onOpenDemo({
                    title: activeProfile.featured.secondaryLabel,
                    description: activeProfile.featured.secondaryDemo,
                    badge: 'Hors périmètre démo',
                  })
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded border border-emerald-200/40 text-white hover:bg-[#17614C] transition-colors"
              >
                <span>{activeProfile.featured.secondaryLabel}</span>
              </button>
            </div>
          </div>

          {/* Colonne droite Bento (5 cols) : 1 tuile repère + 3 tuiles d'action */}
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2 bg-[#FBF8F1] border border-[#E6D6B0] rounded-md p-5 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#9A6E1D]">
                  Repère {activeProfile.label}
                </p>
                <p className="text-2xl font-bold text-[#0B3B2D] mt-1 tabular-nums">
                  {activeProfile.heroMetric.value}
                </p>
                <p className="text-xs text-[#4C6159] mt-0.5">{activeProfile.heroMetric.caption}</p>
              </div>
              <Link
                to="/documentation"
                className="px-3 py-2 text-xs font-semibold rounded border border-[#C9973E] text-[#0B3B2D] bg-white hover:bg-[#0E4D3B] hover:text-white hover:border-[#0E4D3B] transition-colors shrink-0"
              >
                Catalogue →
              </Link>
            </div>

            {activeProfile.tiles.map((tile, idx) => {
              const spanClass = idx === 2 ? 'sm:col-span-2' : '';
              const cardClass = `${spanClass} bg-white border border-[#D4DDD8] hover:border-[#0E4D3B] rounded-md p-4 transition-all flex flex-col justify-between group text-left`;
              if (tile.type === 'route') {
                return (
                  <Link key={tile.title} to={tile.to} className={cardClass}>
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#EAF3EF] text-[#0E4D3B]">
                          {tile.badge}
                        </span>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#7C9088] group-hover:text-[#0E4D3B]"
                          aria-hidden="true"
                        />
                      </div>
                      <h4 className="text-sm font-bold text-[#13221D] group-hover:text-[#0E4D3B]">
                        {tile.title}
                      </h4>
                      <p className="text-xs text-[#556962] mt-1 leading-relaxed">
                        {tile.description}
                      </p>
                    </div>
                  </Link>
                );
              }
              return (
                <button
                  key={tile.title}
                  type="button"
                  onClick={() =>
                    onOpenDemo({
                      title: tile.title,
                      description: tile.demoMessage,
                      badge: tile.badge,
                    })
                  }
                  className={cardClass}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-[#FBF6EA] text-[#9A6E1D] border border-[#EADAB2]">
                        {tile.badge}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#7C9088] group-hover:text-[#9A6E1D]"
                        aria-hidden="true"
                      />
                    </div>
                    <h4 className="text-sm font-bold text-[#13221D] group-hover:text-[#0E4D3B]">
                      {tile.title}
                    </h4>
                    <p className="text-xs text-[#556962] mt-1 leading-relaxed">{tile.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. BANDEAU CHIFFRES CLÉS TABULAIRES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-white border border-[#D4DDD8] rounded-md grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5ECE8]">
          {STATS_STRIP.map((stat) => (
            <div key={stat.label} className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[#556962]">
                {stat.label}
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-[#0E4D3B] mt-1.5 tabular-nums">
                {stat.value}
              </p>
              <p className="text-xs text-[#6B7F77] mt-1">{stat.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. ACTUALITÉS RÉCENTES (Cartes horizontales compactes) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#9A6E1D] mb-1">
              Publications &amp; dépêches
            </p>
            <h2 className="text-2xl font-bold text-[#0B3B2D] tracking-tight">
              À la une du Trésor
            </h2>
          </div>
          <Link
            to="/actualites"
            className="text-xs sm:text-sm font-semibold text-[#0E4D3B] hover:underline inline-flex items-center gap-1"
          >
            <span>Voir toutes les actualités</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {NEWS_ARTICLES.slice(0, 3).map((article) => (
            <article
              key={article.id}
              className="bg-white border border-[#D4DDD8] rounded-md p-5 flex flex-col justify-between hover:border-[#0E4D3B] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                  <span className="px-2 py-0.5 rounded bg-[#EAF3EF] text-[#0E4D3B] font-semibold text-[11px]">
                    {article.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#6B7F77] text-[11px]">
                    <Calendar className="w-3 h-3" aria-hidden="true" />
                    {article.date}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#13221D] leading-snug">
                  <Link to="/actualites" className="hover:text-[#0E4D3B] transition-colors">
                    {article.title}
                  </Link>
                </h3>
                <p className="text-xs text-[#556962] mt-2 leading-relaxed">{article.excerpt}</p>
              </div>
              <Link
                to="/actualites"
                className="mt-4 pt-3 border-t border-[#EEF2F0] inline-flex items-center gap-1 text-xs font-semibold text-[#0E4D3B] hover:text-[#9A6E1D]"
              >
                <span>Lire la suite</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </section>

      {/* 5. ÉCOSYSTÈME & PORTAILS PARTENAIRES (Grille compacte unifiée) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-4">
        <div className="bg-white border border-[#D4DDD8] rounded-md p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
            <h2 className="text-lg font-bold text-[#0B3B2D]">
              Portails partenaires &amp; plateformes publiques liées
            </h2>
            <span className="text-xs text-[#6B7F77]">Accès centralisé sans surcharge latérale</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ECOSYSTEM_PORTALS.map((portal) => (
              <button
                key={portal.name}
                type="button"
                onClick={() =>
                  onOpenDemo({
                    title: portal.name,
                    description:
                      'Ce lien renvoie vers un portail public partenaire externe (hors périmètre de cette maquette locale).',
                    badge: portal.tag,
                  })
                }
                className="flex items-center justify-between gap-3 p-3.5 rounded-md border border-[#DCE4E0] bg-[#F8FAF9] hover:bg-white hover:border-[#0E4D3B] transition-all text-left group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Building2
                    className="w-4 h-4 text-[#9A6E1D] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#13221D] group-hover:text-[#0E4D3B] truncate">
                      {portal.name}
                    </p>
                    <p className="text-[11px] text-[#6B7F77]">{portal.tag}</p>
                  </div>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 text-[#7C9088] group-hover:text-[#0E4D3B] shrink-0"
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
