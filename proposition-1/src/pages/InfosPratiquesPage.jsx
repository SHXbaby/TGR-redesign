import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  Search,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  MessageSquareWarning,
} from 'lucide-react';
import { FAQ_ITEMS, INSTITUTION_INFO } from '../data/tgrData';

export default function InfosPratiquesPage({ onOpenDemo }) {
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  const filteredFaq = useMemo(() => {
    const q = faqQuery.trim().toLowerCase();
    if (!q) return FAQ_ITEMS;
    return FAQ_ITEMS.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.topic.toLowerCase().includes(q)
    );
  }, [faqQuery]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
      <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-xs text-[#64707D] mb-4">
        <Link to="/" className="hover:text-[#0F2537] hover:underline">
          Accueil
        </Link>
        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="font-semibold text-[#0F2537]" aria-current="page">
          FAQ &amp; Informations pratiques
        </span>
      </nav>

      <div className="border-b border-[#DCD9D0] pb-6 mb-8">
        <p className="text-xs font-bold uppercase tracking-wider text-[#B8532A] mb-1">
          Aide aux usagers &amp; Coordonnées
        </p>
        <h1 className="font-editorial text-3xl font-bold text-[#0F2537]">
          FAQ &amp; Informations pratiques
        </h1>
        <p className="text-sm text-[#52606D] mt-2 max-w-2xl">
          Réponses aux questions fréquentes sur les taxes locales, avis d’imposition, publications
          et engagements de service public.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Colonne gauche : FAQ Accordéon accessible (8 cols) */}
        <div className="lg:col-span-8 space-y-5">
          <div className="relative">
            <label htmlFor="faq-search" className="sr-only">
              Rechercher dans la FAQ
            </label>
            <Search
              className="w-4 h-4 text-[#64707D] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="faq-search"
              type="search"
              value={faqQuery}
              onChange={(e) => setFaqQuery(e.target.value)}
              placeholder="Rechercher une question (taxe, quittance, bulletin, démo)..."
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded border border-[#CFCBC2] bg-white text-[#17202A] focus:border-[#0F2537] focus:outline-none focus:ring-2 focus:ring-[#B8532A]/30"
            />
          </div>

          <div className="bg-white border border-[#DCD9D0] rounded divide-y divide-[#ECEAE4]">
            {filteredFaq.length === 0 ? (
              <div className="p-8 text-center text-sm text-[#52606D]">
                Aucune question trouvée pour « {faqQuery} ».
              </div>
            ) : (
              filteredFaq.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                        aria-expanded={isOpen}
                        aria-controls={`faq-panel-${item.id}`}
                        className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#FAF9F6] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8532A]"
                      >
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#B8532A] mb-0.5">
                            {item.topic}
                          </span>
                          <span className="font-sans text-sm sm:text-base font-semibold text-[#0F2537]">
                            {item.question}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 text-[#64707D] shrink-0 transition-transform ${
                            isOpen ? 'rotate-180 text-[#B8532A]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div
                        id={`faq-panel-${item.id}`}
                        className="px-5 pb-5 text-sm text-[#364152] leading-relaxed bg-[#FAF9F6]/60"
                      >
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Colonne droite : Coordonnées Rabat + Charte Iltizam + Réclamations démo (4 cols) */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="bg-white border border-[#DCD9D0] border-t-3 border-t-[#0F2537] rounded p-5">
            <h2 className="font-editorial text-lg font-bold text-[#0F2537] mb-4">
              Siège central — Rabat
            </h2>
            <ul className="space-y-3.5 text-sm text-[#364152]">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#B8532A] shrink-0 mt-1" aria-hidden="true" />
                <span>
                  {INSTITUTION_INFO.address}
                  <br />
                  <span className="text-xs text-[#64707D]">{INSTITUTION_INFO.postalBox}</span>
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#B8532A] shrink-0" aria-hidden="true" />
                <span className="font-medium">{INSTITUTION_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#B8532A] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION_INFO.hours}</span>
              </li>
            </ul>
          </div>

          <div className="bg-[#FAF9F6] border border-[#DCD9D0] rounded p-5">
            <div className="flex items-center gap-2 text-[#0F2537] mb-2">
              <ShieldCheck className="w-5 h-5 text-[#B8532A]" aria-hidden="true" />
              <h2 className="font-editorial text-base font-bold">Charte Iltizam &amp; Éthique</h2>
            </div>
            <p className="text-xs text-[#52606D] leading-relaxed">
              Qualité d’accueil, transparence des procédures, intégrité et équité envers tous les
              usagers du service public financier.
            </p>
            <Link
              to="/documentation?q=Iltizam"
              className="mt-3 inline-block text-xs font-semibold text-[#B8532A] hover:underline"
            >
              Consulter la charte dans Documentation →
            </Link>
          </div>

          <div className="bg-white border border-[#DCD9D0] rounded p-5">
            <div className="flex items-center gap-2 text-[#0F2537] mb-2">
              <MessageSquareWarning className="w-5 h-5 text-[#B8532A]" aria-hidden="true" />
              <h2 className="font-editorial text-base font-bold">Réclamations en ligne</h2>
            </div>
            <p className="text-xs text-[#52606D] leading-relaxed mb-3">
              Le dépôt de réclamations nominatives implique la collecte de données personnelles et
              est donc désactivé dans cette démonstration.
            </p>
            <button
              type="button"
              onClick={() =>
                onOpenDemo({
                  title: 'Réclamations en ligne',
                  description:
                    'Conformément au cahier des charges, aucun formulaire de collecte de données personnelles ou de suivi de réclamation réel n’est actif dans ce prototype.',
                  badge: 'Indisponible dans la démo',
                })
              }
              className="w-full px-4 py-2 text-xs font-semibold rounded border border-[#0F2537] text-[#0F2537] hover:bg-[#0F2537] hover:text-white transition-colors"
            >
              Information sur le service (démo)
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
