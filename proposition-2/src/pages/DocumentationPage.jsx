import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  Download,
  Eye,
  X,
  RotateCcw,
  FileText,
  CheckCircle2,
  ChevronRight,
  SlidersHorizontal,
} from 'lucide-react';
import {
  DOCUMENTS,
  DOC_CATEGORIES,
  DOC_YEARS,
  downloadDemoFile,
} from '../data/tgrData';

export default function DocumentationPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(
    DOC_CATEGORIES.includes(searchParams.get('cat')) ? searchParams.get('cat') : 'Toutes'
  );
  const [year, setYear] = useState('Toutes');
  const [drawerDoc, setDrawerDoc] = useState(null);
  const [downloadedId, setDownloadedId] = useState(null);

  useEffect(() => {
    const q = searchParams.get('q');
    const cat = searchParams.get('cat');
    if (q !== null) setQuery(q);
    if (cat && DOC_CATEGORIES.includes(cat)) setCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    if (!drawerDoc) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setDrawerDoc(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerDoc]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DOCUMENTS.filter((doc) => {
      const okCat = category === 'Toutes' || doc.category === category;
      const okYear = year === 'Toutes' || doc.year === year;
      const okQuery =
        !q ||
        doc.title.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.ref.toLowerCase().includes(q) ||
        doc.category.toLowerCase().includes(q);
      return okCat && okYear && okQuery;
    });
  }, [query, category, year]);

  const hasFilters = query.trim() !== '' || category !== 'Toutes' || year !== 'Toutes';

  const resetAll = () => {
    setQuery('');
    setCategory('Toutes');
    setYear('Toutes');
    setSearchParams({});
  };

  const handleDownload = (doc) => {
    downloadDemoFile(doc);
    setDownloadedId(doc.id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-xs text-[#556962] mb-4">
        <Link to="/" className="hover:text-[#0E4D3B] hover:underline">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#0E4D3B]" aria-current="page">
          Documentation et publications
        </span>
      </nav>

      {/* En-tête */}
      <div className="mb-6">
        <p className="text-xs font-bold uppercase tracking-wider text-[#9A6E1D] mb-1">
          Centre de ressources · Données fictives locales
        </p>
        <h1 className="text-3xl font-bold text-[#0B3B2D] tracking-tight">
          Documentation et publications
        </h1>
        <p className="text-sm text-[#4C6159] mt-1.5 max-w-2xl">
          Parcourez les bulletins statistiques, circulaires et guides pratiques. Cliquez sur une
          carte pour ouvrir le tiroir de prévisualisation ou lancer un téléchargement démo.
        </p>
      </div>

      {/* SIGNATURE PROPOSITION 2 : Barre horizontale de filtres en haut + puces rapides */}
      <section
        aria-label="Recherche et filtres"
        className="bg-white border border-[#D4DDD8] rounded-md p-4 sm:p-5 mb-6 space-y-4"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-7 relative">
            <label htmlFor="p2-doc-search" className="sr-only">
              Rechercher un document
            </label>
            <Search
              className="w-4 h-4 text-[#556962] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="p2-doc-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Rechercher par titre, référence (BSFP, OMCP...) ou thème..."
              className="w-full pl-10 pr-3 py-2.5 text-sm rounded-md border border-[#CFD9D4] bg-[#F8FAF9] text-[#13221D] focus:bg-white focus:border-[#0E4D3B] focus:outline-none focus:ring-2 focus:ring-[#0E4D3B]/20"
            />
          </div>

          <div className="md:col-span-3 flex items-center gap-2">
            <SlidersHorizontal className="w-4 h-4 text-[#556962] shrink-0" aria-hidden="true" />
            <label htmlFor="p2-doc-year" className="sr-only">
              Filtrer par année
            </label>
            <select
              id="p2-doc-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3 py-2.5 text-sm rounded-md border border-[#CFD9D4] bg-[#F8FAF9] text-[#13221D] focus:bg-white focus:border-[#0E4D3B] focus:outline-none"
            >
              {DOC_YEARS.map((y) => (
                <option key={y} value={y}>
                  {y === 'Toutes' ? 'Toutes les années' : `Année ${y}`}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2 flex items-center justify-end">
            <button
              type="button"
              onClick={resetAll}
              disabled={!hasFilters}
              className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold rounded-md border transition-colors ${
                hasFilters
                  ? 'border-[#0E4D3B] text-[#0E4D3B] hover:bg-[#EAF3EF]'
                  : 'border-[#E2E8E5] text-[#9AA8A2] cursor-not-allowed'
              }`}
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Réinitialiser</span>
            </button>
          </div>
        </div>

        {/* Puces de catégories rapides */}
        <div
          className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#EEF2F0]"
          role="group"
          aria-label="Filtrer par catégorie"
        >
          {DOC_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors ${
                  active
                    ? 'bg-[#0E4D3B] text-white border-[#0E4D3B]'
                    : 'bg-[#F8FAF9] text-[#3B4E47] border-[#D4DDD8] hover:border-[#0E4D3B]'
                }`}
              >
                {cat}
              </button>
            );
          })}
          <span className="ml-auto text-xs text-[#556962]">
            <strong className="text-[#0E4D3B]">{filtered.length}</strong> résultat
            {filtered.length > 1 ? 's' : ''}
          </span>
        </div>
      </section>

      {/* GRILLE DE CARTES 3 COLONNES */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-[#D4DDD8] rounded-md p-12 text-center">
          <FileText className="w-9 h-9 text-[#8FA099] mx-auto mb-3" aria-hidden="true" />
          <h2 className="text-lg font-bold text-[#0B3B2D]">Aucun document trouvé</h2>
          <p className="text-sm text-[#556962] mt-1">
            Modifiez vos mots-clés ou réinitialisez les filtres actifs.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="mt-4 px-4 py-2 text-xs font-semibold rounded-md bg-[#0E4D3B] text-white hover:bg-[#093528]"
          >
            Afficher tout le catalogue
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((doc) => (
            <article
              key={doc.id}
              className="bg-white border border-[#D4DDD8] hover:border-[#0E4D3B] rounded-md p-5 flex flex-col justify-between transition-all hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#EAF3EF] text-[#0E4D3B]">
                    {doc.category}
                  </span>
                  <span className="text-[11px] font-mono text-[#556962] border border-[#DCE4E0] px-1.5 py-0.5 rounded bg-[#F8FAF9]">
                    {doc.format} · {doc.size}
                  </span>
                </div>

                <p className="text-[11px] font-mono text-[#9A6E1D] font-semibold">
                  {doc.ref} · {doc.date}
                </p>
                <h2 className="text-base font-bold text-[#13221D] mt-1 leading-snug">
                  {doc.title}
                </h2>
                <p className="text-xs text-[#556962] mt-2 leading-relaxed line-clamp-3">
                  {doc.summary}
                </p>
              </div>

              <div className="mt-5 pt-3.5 border-t border-[#EEF2F0] flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerDoc(doc)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded border border-[#0E4D3B] text-[#0E4D3B] hover:bg-[#EAF3EF] transition-colors"
                >
                  <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Aperçu</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleDownload(doc)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded bg-[#0E4D3B] text-white hover:bg-[#093528] transition-colors"
                >
                  {downloadedId === doc.id ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E6C886]" aria-hidden="true" />
                      <span>Téléchargé</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Télécharger</span>
                    </>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TIROIR LATÉRAL (SLIDE-OVER DRAWER) — Signature UX Proposition 2 */}
      {drawerDoc && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#0B2A20]/50 backdrop-blur-[1px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-doc-title"
          onClick={() => setDrawerDoc(null)}
        >
          <div
            className="w-full max-w-lg bg-white h-full shadow-2xl border-l border-[#D4DDD8] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-5 bg-[#0E4D3B] text-white flex items-start justify-between gap-4 border-b-3 border-[#C9973E]">
              <div>
                <p className="text-[11px] font-mono text-[#F2DCAB]">
                  {drawerDoc.ref} · {drawerDoc.date}
                </p>
                <h2 id="drawer-doc-title" className="text-lg font-bold mt-1 leading-snug">
                  {drawerDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDrawerDoc(null)}
                aria-label="Fermer le panneau d’aperçu"
                className="p-1.5 rounded text-emerald-100 hover:bg-[#17614C] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 flex-1 overflow-y-auto space-y-5">
              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="p-2.5 rounded bg-[#F4F6F5] border border-[#DCE4E0]">
                  <span className="block text-[10px] uppercase text-[#556962]">Catégorie</span>
                  <strong className="text-xs text-[#0E4D3B]">{drawerDoc.category}</strong>
                </div>
                <div className="p-2.5 rounded bg-[#F4F6F5] border border-[#DCE4E0]">
                  <span className="block text-[10px] uppercase text-[#556962]">Année</span>
                  <strong className="text-xs text-[#0E4D3B]">{drawerDoc.year}</strong>
                </div>
                <div className="p-2.5 rounded bg-[#F4F6F5] border border-[#DCE4E0]">
                  <span className="block text-[10px] uppercase text-[#556962]">Format</span>
                  <strong className="text-xs text-[#0E4D3B]">
                    {drawerDoc.format} ({drawerDoc.size})
                  </strong>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A6E1D] mb-1.5">
                  Résumé
                </h3>
                <p className="text-sm text-[#2D4039] leading-relaxed">{drawerDoc.summary}</p>
              </div>

              <div className="p-4 rounded-md bg-[#F8FAF9] border border-[#DCE4E0]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0E4D3B] mb-2">
                  Points clés (contenu de démonstration)
                </h3>
                <ul className="space-y-2 text-sm text-[#344841] list-disc pl-5">
                  {drawerDoc.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-md bg-[#FBF6EA] border border-[#EADAB2] text-xs text-[#5E4514]">
                Prototype non officiel — le téléchargement génère une fiche texte locale de
                démonstration sans aucune requête réseau.
              </div>
            </div>

            <div className="p-5 border-t border-[#DCE4E0] bg-[#F8FAF9] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setDrawerDoc(null)}
                className="px-4 py-2 text-xs font-semibold rounded border border-[#CFD9D4] bg-white text-[#344841] hover:bg-[#F4F6F5]"
              >
                Fermer
              </button>
              <button
                type="button"
                onClick={() => handleDownload(drawerDoc)}
                className="inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold rounded bg-[#0E4D3B] text-white hover:bg-[#093528]"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Télécharger la fiche démo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
