import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  Filter,
  Download,
  Eye,
  RotateCcw,
  FileText,
  X,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import {
  DOCUMENTS,
  DOCUMENT_CATEGORIES,
  DOCUMENT_YEARS,
  downloadDemoDocument,
} from '../data/tgrData';

const FORMATS = ['Tous', 'PDF', 'CSV', 'DOCX'];

export default function DocumentationPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(
    DOCUMENT_CATEGORIES.includes(searchParams.get('cat'))
      ? searchParams.get('cat')
      : 'Toutes les catégories'
  );
  const [year, setYear] = useState('Toutes les années');
  const [format, setFormat] = useState('Tous');
  const [previewDoc, setPreviewDoc] = useState(null);
  const [downloadedId, setDownloadedId] = useState(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Synchronise les paramètres d'URL si l'utilisateur arrive depuis la recherche Accueil
  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('cat');
    if (qParam !== null) setQuery(qParam);
    if (catParam && DOCUMENT_CATEGORIES.includes(catParam)) setCategory(catParam);
  }, [searchParams]);

  useEffect(() => {
    if (!previewDoc) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewDoc(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewDoc]);

  const filteredDocs = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return DOCUMENTS.filter((doc) => {
      const matchesCategory =
        category === 'Toutes les catégories' || doc.category === category;
      const matchesYear = year === 'Toutes les années' || doc.year === year;
      const matchesFormat = format === 'Tous' || doc.format === format;
      const matchesQuery =
        !normalized ||
        doc.title.toLowerCase().includes(normalized) ||
        doc.summary.toLowerCase().includes(normalized) ||
        doc.ref.toLowerCase().includes(normalized) ||
        doc.category.toLowerCase().includes(normalized);
      return matchesCategory && matchesYear && matchesFormat && matchesQuery;
    });
  }, [query, category, year, format]);

  const hasActiveFilters =
    query.trim() !== '' ||
    category !== 'Toutes les catégories' ||
    year !== 'Toutes les années' ||
    format !== 'Tous';

  const resetFilters = () => {
    setQuery('');
    setCategory('Toutes les catégories');
    setYear('Toutes les années');
    setFormat('Tous');
    setSearchParams({});
  };

  const handleDownload = (doc) => {
    downloadDemoDocument(doc);
    setDownloadedId(doc.id);
    setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      {/* Fil d'Ariane */}
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-xs text-[#64707D] mb-4">
        <Link to="/" className="hover:text-[#0F2537] hover:underline">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#0F2537]" aria-current="page">
          Documentation et publications
        </span>
      </nav>

      {/* En-tête de page */}
      <div className="border-b border-[#DCD9D0] pb-6 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#B8532A] mb-1">
            Catalogue public · Données de démonstration
          </p>
          <h1 className="font-editorial text-3xl font-bold text-[#0F2537]">
            Documentation et publications
          </h1>
          <p className="text-sm text-[#52606D] mt-2 max-w-2xl">
            Consultez et filtrez les bulletins mensuels, textes réglementaires, rapports d’études
            et guides pratiques. Les fichiers téléchargés sont générés localement à titre de
            démonstration.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setMobileFiltersOpen((v) => !v)}
          className="lg:hidden inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded border border-[#DCD9D0] bg-white text-[#0F2537]"
        >
          <Filter className="w-4 h-4" aria-hidden="true" />
          <span>{mobileFiltersOpen ? 'Masquer les filtres' : 'Afficher les filtres'}</span>
        </button>
      </div>

      {/* Mise en page signature Proposition 1 : Sidebar de filtres fixe à gauche + Liste structurée */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* SIDEBAR DE FILTRES */}
        <aside
          aria-label="Filtres du catalogue documentaire"
          className={`lg:col-span-4 xl:col-span-3 bg-white border border-[#DCD9D0] rounded p-5 space-y-6 lg:sticky lg:top-28 ${
            mobileFiltersOpen ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between border-b border-[#ECEAE4] pb-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-[#0F2537] flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-[#B8532A]" aria-hidden="true" />
              <span>Affiner la recherche</span>
            </h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8532A] hover:underline"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                Réinitialiser
              </button>
            )}
          </div>

          {/* Mot-clé */}
          <div>
            <label htmlFor="doc-search" className="block text-xs font-semibold text-[#0F2537] mb-1.5">
              Mot-clé ou référence
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#64707D] absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="doc-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ex. BSFP, taxe, marchés..."
                className="w-full pl-9 pr-3 py-2 text-sm rounded border border-[#CFCBC2] bg-[#FAF9F6] text-[#17202A] focus:bg-white focus:border-[#0F2537] focus:outline-none focus:ring-2 focus:ring-[#B8532A]/30"
              />
            </div>
          </div>

          {/* Catégorie */}
          <fieldset>
            <legend className="text-xs font-semibold text-[#0F2537] mb-2">Catégorie</legend>
            <div className="space-y-1">
              {DOCUMENT_CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    aria-pressed={active}
                    className={`w-full text-left px-3 py-2 text-xs rounded transition-colors flex items-center justify-between ${
                      active
                        ? 'bg-[#0F2537] text-white font-semibold'
                        : 'text-[#364152] hover:bg-[#FAF9F6]'
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Année */}
          <div>
            <label htmlFor="doc-year" className="block text-xs font-semibold text-[#0F2537] mb-1.5">
              Année de publication
            </label>
            <select
              id="doc-year"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded border border-[#CFCBC2] bg-[#FAF9F6] text-[#17202A] focus:bg-white focus:border-[#0F2537] focus:outline-none"
            >
              {DOCUMENT_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
          </div>

          {/* Format */}
          <fieldset>
            <legend className="text-xs font-semibold text-[#0F2537] mb-2">Format</legend>
            <div className="grid grid-cols-4 gap-1.5">
              {FORMATS.map((fmt) => {
                const active = format === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormat(fmt)}
                    aria-pressed={active}
                    className={`py-1.5 text-xs font-semibold rounded border transition-colors ${
                      active
                        ? 'bg-[#B8532A] text-white border-[#B8532A]'
                        : 'bg-[#FAF9F6] text-[#364152] border-[#DCD9D0] hover:border-[#0F2537]'
                    }`}
                  >
                    {fmt}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </aside>

        {/* LISTE ÉDITORIALE DES DOCUMENTS */}
        <div className="lg:col-span-8 xl:col-span-9 space-y-4">
          {/* Barre de résultats */}
          <div className="bg-white border border-[#DCD9D0] rounded px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <p className="text-[#364152]">
              <strong className="text-[#0F2537]">{filteredDocs.length}</strong>{' '}
              {filteredDocs.length > 1 ? 'documents trouvés' : 'document trouvé'} sur{' '}
              {DOCUMENTS.length}
            </p>
            {hasActiveFilters && (
              <div className="flex flex-wrap items-center gap-1.5">
                {category !== 'Toutes les catégories' && (
                  <span className="px-2 py-0.5 rounded bg-[#F1F4F7] text-[#0F2537] font-medium">
                    {category}
                  </span>
                )}
                {year !== 'Toutes les années' && (
                  <span className="px-2 py-0.5 rounded bg-[#F1F4F7] text-[#0F2537] font-medium">
                    Année {year}
                  </span>
                )}
                {format !== 'Tous' && (
                  <span className="px-2 py-0.5 rounded bg-[#FDF2EC] text-[#B8532A] font-medium">
                    {format}
                  </span>
                )}
              </div>
            )}
          </div>

          {filteredDocs.length === 0 ? (
            <div className="bg-white border border-[#DCD9D0] rounded p-10 text-center">
              <FileText className="w-8 h-8 text-[#8C96A0] mx-auto mb-3" aria-hidden="true" />
              <h2 className="font-editorial text-lg font-bold text-[#0F2537]">
                Aucun document ne correspond à vos critères
              </h2>
              <p className="text-sm text-[#52606D] mt-1">
                Essayez d’élargir l’année ou de réinitialiser les filtres sélectionnés.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 px-4 py-2 text-sm font-semibold rounded bg-[#0F2537] text-white hover:bg-[#193A55]"
              >
                Afficher tous les documents
              </button>
            </div>
          ) : (
            <div className="bg-white border border-[#DCD9D0] rounded divide-y divide-[#ECEAE4]">
              {filteredDocs.map((doc) => (
                <article
                  key={doc.id}
                  className="p-5 hover:bg-[#FAF9F6] transition-colors flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs mb-1.5">
                      <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-[#F1F4F7] text-[#0F2537] font-semibold">
                        {doc.ref}
                      </span>
                      <span className="font-semibold text-[#B8532A]">{doc.category}</span>
                      <span className="text-[#8C96A0]" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#64707D]">{doc.date}</span>
                      <span className="px-1.5 py-0.5 rounded border border-[#DCD9D0] bg-white text-[11px] font-semibold text-[#364152]">
                        {doc.format} · {doc.size}
                      </span>
                    </div>

                    <h2 className="font-editorial text-lg font-bold text-[#0F2537] leading-snug">
                      {doc.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#52606D] mt-1.5 leading-relaxed">
                      {doc.summary}
                    </p>
                  </div>

                  <div className="flex sm:flex-row md:flex-col gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewDoc(doc)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded border border-[#0F2537] text-[#0F2537] hover:bg-[#0F2537] hover:text-white transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Aperçu</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(doc)}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded bg-[#B8532A] text-white hover:bg-[#9C431E] transition-colors"
                    >
                      {downloadedId === doc.id ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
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
        </div>
      </div>

      {/* MODALE D'APERÇU DOCUMENTAIRE */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2537]/60"
          role="dialog"
          aria-modal="true"
          aria-labelledby="preview-doc-title"
          onClick={() => setPreviewDoc(null)}
        >
          <div
            className="w-full max-w-xl bg-white border border-[#DCD9D0] rounded shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#0F2537] text-white flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] font-mono text-[#F5D799]">
                  {previewDoc.ref} · {previewDoc.category} · {previewDoc.date}
                </p>
                <h2 id="preview-doc-title" className="font-editorial text-lg font-bold mt-1">
                  {previewDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Fermer l’aperçu"
                className="p-1 rounded text-slate-300 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <p className="text-sm text-[#364152] leading-relaxed">{previewDoc.summary}</p>
              <div className="p-4 rounded bg-[#FAF9F6] border border-[#E5E2DA]">
                <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-[#0F2537] mb-2">
                  Points clés du document (démo)
                </h3>
                <ul className="space-y-1.5 text-sm text-[#364152] list-disc pl-5">
                  {previewDoc.highlights.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-[#64707D]">
                  Format simulé : {previewDoc.format} ({previewDoc.size})
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(null)}
                    className="px-3.5 py-2 text-xs font-semibold rounded border border-[#DCD9D0] text-[#364152] hover:bg-[#FAF9F6]"
                  >
                    Fermer
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(previewDoc)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded bg-[#B8532A] text-white hover:bg-[#9C431E]"
                  >
                    <Download className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Télécharger la fiche démo</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
