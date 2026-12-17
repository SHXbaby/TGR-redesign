import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronRight,
  ChevronDown,
  MapPin,
  Phone,
  Clock,
  ShieldCheck,
  MessageSquareWarning,
} from 'lucide-react';
import { FAQ_LIST, FAQ_TOPICS, INSTITUTION } from '../data/tgrData';

export default function InfosPratiquesPage({ onOpenDemo }) {
  const [topic, setTopic] = useState('Tous');
  const [openId, setOpenId] = useState(FAQ_LIST[0].id);

  const visibleFaq = useMemo(
    () => (topic === 'Tous' ? FAQ_LIST : FAQ_LIST.filter((f) => f.topic === topic)),
    [topic]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
      <div>
        <nav aria-label="Fil d’Ariane" className="flex items-center gap-1.5 text-xs text-[#556962] mb-4">
          <Link to="/" className="hover:text-[#0E4D3B] hover:underline">
            Accueil
          </Link>
          <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
          <span className="font-semibold text-[#0E4D3B]" aria-current="page">
            FAQ &amp; Informations pratiques
          </span>
        </nav>

        <p className="text-xs font-bold uppercase tracking-wider text-[#9A6E1D] mb-1">
          Support usagers &amp; Coordonnées
        </p>
        <h1 className="text-3xl font-bold text-[#0B3B2D] tracking-tight">
          FAQ &amp; Informations pratiques
        </h1>
      </div>

      {/* Onglets thématiques FAQ */}
      <section className="bg-white border border-[#D4DDD8] rounded-md p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#EEF2F0] mb-4">
          <h2 className="text-lg font-bold text-[#0B3B2D]">Questions fréquentes</h2>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Thèmes de la FAQ">
            {FAQ_TOPICS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTopic(t)}
                aria-pressed={topic === t}
                className={`px-3 py-1.5 text-xs font-semibold rounded border transition-colors ${
                  topic === t
                    ? 'bg-[#0E4D3B] text-white border-[#0E4D3B]'
                    : 'bg-[#F8FAF9] text-[#3B4E47] border-[#D4DDD8] hover:border-[#0E4D3B]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#EEF2F0]">
          {visibleFaq.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left py-4 flex items-center justify-between gap-4 hover:text-[#0E4D3B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3B] rounded"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wide text-[#9A6E1D] block">
                        {item.topic}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#13221D]">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-[#556962] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#0E4D3B]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <p className="pb-4 text-sm text-[#344841] leading-relaxed">{item.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bandeau 3 cartes : Siège Rabat, Charte Iltizam, Réclamations démo */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white border border-[#D4DDD8] border-t-3 border-t-[#0E4D3B] rounded-md p-5">
          <h2 className="text-base font-bold text-[#0B3B2D] mb-3">Siège central — Rabat</h2>
          <ul className="space-y-2.5 text-xs text-[#344841]">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#9A6E1D] shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                {INSTITUTION.address}
                <br />
                {INSTITUTION.postalBox}
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#9A6E1D] shrink-0" aria-hidden="true" />
              <span className="font-semibold">{INSTITUTION.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#9A6E1D] shrink-0" aria-hidden="true" />
              <span>{INSTITUTION.hours}</span>
            </li>
          </ul>
        </div>

        <div className="bg-[#FBF8F1] border border-[#E6D6B0] rounded-md p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#0B3B2D] mb-2">
              <ShieldCheck className="w-5 h-5 text-[#9A6E1D]" aria-hidden="true" />
              <h2 className="text-base font-bold">Charte Iltizam &amp; Déontologie</h2>
            </div>
            <p className="text-xs text-[#4C6159] leading-relaxed">
              Engagements de transparence, de qualité d’accueil et d’éthique au service des usagers
              des finances publiques.
            </p>
          </div>
          <Link
            to="/documentation?q=Iltizam"
            className="mt-4 inline-block text-xs font-semibold text-[#0E4D3B] hover:underline"
          >
            Voir la charte dans Documentation →
          </Link>
        </div>

        <div className="bg-white border border-[#D4DDD8] rounded-md p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[#0B3B2D] mb-2">
              <MessageSquareWarning className="w-5 h-5 text-[#9A6E1D]" aria-hidden="true" />
              <h2 className="text-base font-bold">Réclamations en ligne</h2>
            </div>
            <p className="text-xs text-[#4C6159] leading-relaxed">
              Aucun formulaire de collecte de données personnelles n’est activé dans cette
              simulation interne.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              onOpenDemo({
                title: 'Réclamations en ligne',
                description:
                  'Le dépôt réel de réclamations est exclu du périmètre de ce prototype front-end non officiel.',
                badge: 'Hors périmètre',
              })
            }
            className="mt-4 w-full px-3.5 py-2 text-xs font-semibold rounded border border-[#0E4D3B] text-[#0E4D3B] hover:bg-[#0E4D3B] hover:text-white transition-colors"
          >
            Consulter la note démo
          </button>
        </div>
      </section>
    </div>
  );
}
