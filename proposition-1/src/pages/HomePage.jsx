import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  CreditCard,
  FileSearch,
  Receipt,
  Lock,
  ArrowRight,
  Download,
  FileText,
  ExternalLink,
  Calendar,
  Building2,
  CheckCircle2,
} from 'lucide-react';
import {
  QUICK_SERVICES,
  USER_PROFILES,
  KEY_FIGURES,
  DOCUMENTS,
  NEWS_ITEMS,
  PARTNER_PORTALS,
  downloadDemoDocument,
} from '../data/tgrData';

const SERVICE_ICONS = {
  'credit-card': CreditCard,
  'file-search': FileSearch,
  receipt: Receipt,
  lock: Lock,
};

const QUICK_SEARCH_SUGGESTIONS = [
  'Bulletin novembre 2026',
  'Taxe d’habitation',
  'Finances locales',
  'Charte Iltizam',
];

export default function HomePage({ onOpenDemo }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProfileId, setActiveProfileId] = useState(USER_PROFILES[0].id);
  const [downloadedId, setDownloadedId] = useState(null);
  const navigate = useNavigate();

  const activeProfile =
    USER_PROFILES.find((p) => p.id === activeProfileId) || USER_PROFILES[0];
  const featuredDocs = DOCUMENTS.filter((doc) => doc.featured);
  const latestNews = NEWS_ITEMS.slice(0, 3);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    navigate(trimmed ? `/documentation?q=${encodeURIComponent(trimmed)}` : '/documentation');
  };

  const handleQuickDownload = (doc) => {
    downloadDemoDocument(doc);
    setDownloadedId(doc.id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div>
      {/* 1. HERO INSTITUTIONNEL ORIENTÉ SERVICES & RECHERCHE */}
      <section className="bg-[#0F2537] text-white border-b-4 border-[#B8532A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Colonne gauche : Mission + Recherche globale */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[#E8B85B] mb-2">
                  Service public des finances · Royaume du Maroc
                </p>
                <h1 className="font-editorial text-3xl sm:text-4xl font-bold leading-tight text-white">
                  Vos démarches, publications et services du Trésor public en un seul accès clair.
                </h1>
                <p className="mt-3.5 text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  La Trésorerie Générale du Royaume accompagne les citoyens, entreprises,
                  fonctionnaires et collectivités territoriales dans la gestion et la transparence
                  des finances publiques.
                </p>
              </div>

              {/* Barre de recherche globale */}
              <form
                onSubmit={handleHeroSearch}
                role="search"
                aria-label="Rechercher dans la documentation et les publications"
                className="bg-white p-1.5 rounded shadow-sm flex flex-col sm:flex-row gap-1.5 max-w-2xl"
              >
                <label htmlFor="hero-search" className="sr-only">
                  Rechercher un bulletin, une taxe ou un formulaire
                </label>
                <div className="relative flex-1">
                  <Search
                    className="w-4 h-4 text-[#64707D] absolute left-3 top-1/2 -translate-y-1/2"
                    aria-hidden="true"
                  />
                  <input
                    id="hero-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher un bulletin, une taxe, un formulaire..."
                    className="w-full pl-9 pr-3 py-2.5 text-sm text-[#17202A] placeholder-[#64707D] bg-transparent focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-2.5 text-sm font-semibold rounded-xs bg-[#B8532A] text-white hover:bg-[#9E4420] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F2537] shrink-0"
                >
                  Rechercher
                </button>
              </form>

              {/* Suggestions rapides */}
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-300">Recherches fréquentes :</span>
                {QUICK_SEARCH_SUGGESTIONS.map((term) => (
                  <Link
                    key={term}
                    to={`/documentation?q=${encodeURIComponent(term)}`}
                    className="px-2.5 py-1 rounded bg-[#183750] border border-[#2A4E6C] text-slate-100 hover:bg-[#224A6B] transition-colors"
                  >
                    {term}
                  </Link>
                ))}
              </div>
            </div>

            {/* Colonne droite : Panneau structuré d'accès rapides */}
            <div className="lg:col-span-5 bg-white text-[#17202A] rounded border border-[#DCD9D0] shadow-md overflow-hidden">
              <div className="px-5 py-3.5 bg-[#FAF9F6] border-b border-[#E5E2DA] flex items-center justify-between">
                <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#0F2537]">
                  Accès rapides aux téléservices
                </h2>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#FDF2EC] text-[#B8532A] border border-[#F2D3C2]">
                  Mode démo
                </span>
              </div>

              <ul className="divide-y divide-[#ECEAE4]">
                {QUICK_SERVICES.map((service) => {
                  const Icon = SERVICE_ICONS[service.icon] || FileText;
                  return (
                    <li key={service.id}>
                      <button
                        type="button"
                        onClick={() =>
                          onOpenDemo({
                            title: service.title,
                            description: service.demoNote,
                            badge: service.badge,
                          })
                        }
                        className="w-full text-left px-5 py-3.5 hover:bg-[#FAF9F6] transition-colors flex items-start gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8532A]"
                      >
                        <div className="w-9 h-9 rounded bg-[#F1F4F7] border border-[#DDE4EB] flex items-center justify-center text-[#0F2537] group-hover:bg-[#0F2537] group-hover:text-white transition-colors shrink-0 mt-0.5">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-semibold text-[#0F2537] group-hover:text-[#B8532A] transition-colors">
                              {service.title}
                            </span>
                            <ArrowRight
                              className="w-4 h-4 text-[#8C96A0] group-hover:text-[#B8532A] group-hover:translate-x-0.5 transition-all shrink-0"
                              aria-hidden="true"
                            />
                          </div>
                          <p className="text-xs text-[#52606D] mt-0.5 leading-snug">
                            {service.subtitle}
                          </p>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ACCÈS PAR PROFIL USAGER (Remplace le petit <select> latéral de 2015) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#B8532A] mb-1">
              Orientation personnalisée
            </p>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#0F2537]">
              Accès selon votre profil
            </h2>
          </div>
          <p className="text-sm text-[#52606D] max-w-xl">
            Sélectionnez votre profil pour afficher immédiatement les démarches, guides et
            publications qui vous concernent.
          </p>
        </div>

        {/* Barre d'onglets accessibles */}
        <div
          role="tablist"
          aria-label="Profils usagers de la TGR"
          className="grid grid-cols-2 lg:grid-cols-4 border border-[#DCD9D0] rounded-t bg-[#F4F2EC] overflow-hidden"
        >
          {USER_PROFILES.map((profile) => {
            const selected = profile.id === activeProfile.id;
            return (
              <button
                key={profile.id}
                role="tab"
                type="button"
                id={`tab-${profile.id}`}
                aria-selected={selected}
                aria-controls={`panel-${profile.id}`}
                onClick={() => setActiveProfileId(profile.id)}
                className={`px-4 py-3.5 text-left text-sm font-semibold border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8532A] ${
                  selected
                    ? 'bg-white text-[#0F2537] border-[#B8532A]'
                    : 'text-[#4B5866] border-transparent hover:bg-[#FAF9F6] hover:text-[#0F2537]'
                }`}
              >
                <span className="block">{profile.label}</span>
              </button>
            );
          })}
        </div>

        {/* Contenu de l'onglet actif */}
        <div
          role="tabpanel"
          id={`panel-${activeProfile.id}`}
          aria-labelledby={`tab-${activeProfile.id}`}
          className="bg-white border-x border-b border-[#DCD9D0] rounded-b p-6"
        >
          <p className="text-sm text-[#364152] mb-5 max-w-3xl">{activeProfile.summary}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {activeProfile.actions.map((action) =>
              action.type === 'route' ? (
                <Link
                  key={action.title}
                  to={action.to}
                  className="p-4 rounded border border-[#E2DFD7] bg-[#FAF9F6] hover:border-[#0F2537] hover:bg-white transition-all flex flex-col justify-between group"
                >
                  <div>
                    <h3 className="font-sans text-sm font-bold text-[#0F2537] group-hover:text-[#B8532A] transition-colors">
                      {action.title}
                    </h3>
                    <p className="text-xs text-[#52606D] mt-1.5 leading-relaxed">
                      {action.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2537] group-hover:text-[#B8532A]">
                    Consulter la rubrique
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ) : (
                <button
                  key={action.title}
                  type="button"
                  onClick={() =>
                    onOpenDemo({
                      title: action.title,
                      description: action.demoDetail,
                      badge: 'Parcours hors périmètre',
                    })
                  }
                  className="text-left p-4 rounded border border-[#E2DFD7] bg-[#FAF9F6] hover:border-[#B8532A] hover:bg-white transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-sans text-sm font-bold text-[#0F2537] group-hover:text-[#B8532A] transition-colors">
                        {action.title}
                      </h3>
                      <span className="text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded bg-[#FDF2EC] text-[#B8532A] shrink-0">
                        Démo
                      </span>
                    </div>
                    <p className="text-xs text-[#52606D] mt-1.5 leading-relaxed">
                      {action.description}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#52606D] group-hover:text-[#B8532A]">
                    Voir l’état du service
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </button>
              )
            )}
          </div>
        </div>
      </section>

      {/* 3. CHIFFRES CLÉS DES FINANCES PUBLIQUES (Synthèse éditoriale) */}
      <section className="bg-white border-y border-[#DCD9D0] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B8532A] mb-1">
                Transparence budgétaire (données fictives de démonstration)
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[#0F2537]">
                Repères &amp; chiffres clés
              </h2>
            </div>
            <Link
              to="/documentation?cat=Bulletins%20statistiques"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2537] hover:text-[#B8532A]"
            >
              <span>Tous les bulletins statistiques</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {KEY_FIGURES.map((kpi) => (
              <div
                key={kpi.id}
                className="p-5 rounded border border-[#DCD9D0] border-t-3 border-t-[#0F2537] bg-[#FAF9F6]"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-[#52606D]">
                  {kpi.label}
                </p>
                <p className="font-editorial text-3xl font-bold text-[#0F2537] mt-2 tabular-nums">
                  {kpi.value}
                </p>
                <p className="text-xs font-medium text-[#B8532A] mt-1">{kpi.period}</p>
                <p className="text-xs text-[#52606D] mt-2 leading-relaxed">{kpi.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PUBLICATIONS À LA UNE & ACTUALITÉS SOBRES (2 colonnes structurées) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Colonne Publications phares (5 cols) */}
          <div className="lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#DCD9D0] pb-3 mb-5">
              <h2 className="font-editorial text-xl font-bold text-[#0F2537]">
                Derniers bulletins publiés
              </h2>
              <Link
                to="/documentation"
                className="text-xs font-semibold text-[#B8532A] hover:underline"
              >
                Tout voir →
              </Link>
            </div>

            <div className="space-y-4">
              {featuredDocs.map((doc) => (
                <article
                  key={doc.id}
                  className="p-5 rounded bg-white border border-[#DCD9D0] hover:border-[#0F2537] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 text-xs mb-2">
                    <span className="font-semibold text-[#B8532A]">{doc.category}</span>
                    <span className="text-[#64707D]">
                      {doc.format} · {doc.size}
                    </span>
                  </div>
                  <h3 className="font-editorial text-base font-bold text-[#0F2537] leading-snug">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-[#52606D] mt-2 leading-relaxed">{doc.summary}</p>
                  <div className="mt-4 pt-3 border-t border-[#ECEAE4] flex items-center justify-between gap-3">
                    <span className="text-[11px] font-mono text-[#64707D]">{doc.ref}</span>
                    <button
                      type="button"
                      onClick={() => handleQuickDownload(doc)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded bg-[#0F2537] text-white hover:bg-[#1A3B56] transition-colors"
                    >
                      {downloadedId === doc.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#E8B85B]" aria-hidden="true" />
                          <span>Démo téléchargée</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Télécharger (démo)</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Colonne Actualités institutionnelles (7 cols) */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#DCD9D0] pb-3 mb-5">
              <h2 className="font-editorial text-xl font-bold text-[#0F2537]">
                Actualités institutionnelles
              </h2>
              <Link
                to="/actualites"
                className="text-xs font-semibold text-[#B8532A] hover:underline"
              >
                Toute l’actualité →
              </Link>
            </div>

            <div className="bg-white border border-[#DCD9D0] rounded divide-y divide-[#ECEAE4]">
              {latestNews.map((item) => (
                <article key={item.id} className="p-5 hover:bg-[#FAF9F6] transition-colors">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs mb-1.5">
                    <span className="inline-flex items-center gap-1 text-[#64707D]">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      {item.date}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-[#F1F4F7] text-[#0F2537] font-semibold text-[11px]">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="font-editorial text-base font-bold text-[#0F2537] leading-snug">
                    <Link to="/actualites" className="hover:text-[#B8532A] transition-colors">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="text-xs sm:text-sm text-[#52606D] mt-1.5 leading-relaxed">
                    {item.excerpt}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. PORTAILS PARTENAIRES & ÉCOSYSTÈME (Remplace la colonne de 15+ bannières) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-4">
        <div className="bg-white border border-[#DCD9D0] rounded p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#B8532A] mb-1">
                Écosystème public
              </p>
              <h2 className="font-editorial text-2xl font-bold text-[#0F2537]">
                Portails partenaires &amp; plateformes liées
              </h2>
            </div>
            <p className="text-xs text-[#64707D] max-w-md">
              Regroupement structuré des plateformes publiques auparavant dispersées en bannières
              latérales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PARTNER_PORTALS.map((portal) => (
              <button
                key={portal.id}
                type="button"
                onClick={() =>
                  onOpenDemo({
                    title: portal.name,
                    description: `${portal.description} Cet accès renvoie vers un portail externe public hors périmètre de cette démo locale.`,
                    badge: 'Portail partenaire',
                  })
                }
                className="text-left p-4 rounded border border-[#E2DFD7] bg-[#FAF9F6] hover:border-[#0F2537] hover:bg-white transition-all group"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#B8532A]">
                    <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{portal.tag}</span>
                  </div>
                  <ExternalLink
                    className="w-3.5 h-3.5 text-[#8C96A0] group-hover:text-[#0F2537] shrink-0"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="font-sans text-sm font-bold text-[#0F2537] mt-2 group-hover:text-[#B8532A] transition-colors">
                  {portal.name}
                </h3>
                <p className="text-xs text-[#52606D] mt-1 leading-relaxed">{portal.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
