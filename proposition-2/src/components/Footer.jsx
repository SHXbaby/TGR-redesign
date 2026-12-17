import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import TgrEmblem from './TgrEmblem';
import { INSTITUTION } from '../data/tgrData';

export default function Footer({ onOpenDemo }) {
  return (
    <footer className="bg-[#0B3B2D] text-emerald-100/90 mt-16 border-t-4 border-[#C9973E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <TgrEmblem className="w-10 h-10 shrink-0" />
              <div>
                <p className="text-sm font-bold text-white leading-tight">{INSTITUTION.nameFr}</p>
                <p lang="ar" dir="rtl" className="text-xs text-[#E6C886] mt-0.5">
                  {INSTITUTION.nameAr}
                </p>
              </div>
            </div>
            <p className="text-xs text-emerald-100/75 leading-relaxed">
              Portail public orienté services, statistiques et transparence des finances publiques
              (refonte conceptuelle 2026).
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#124E3C] border border-[#256D57] text-[11px] text-[#F2DCAB]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{INSTITUTION.disclaimer}</span>
            </div>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#F2DCAB] mb-3.5">
              Navigation
            </h2>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/documentation" className="hover:text-white transition-colors">
                  Documentation &amp; Publications
                </Link>
              </li>
              <li>
                <Link to="/actualites" className="hover:text-white transition-colors">
                  Actualités
                </Link>
              </li>
              <li>
                <Link to="/informations-pratiques" className="hover:text-white transition-colors">
                  FAQ &amp; Informations pratiques
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#F2DCAB] mb-3.5">
              Services (démo)
            </h2>
            <ul className="space-y-2 text-sm">
              {[
                'Paiement en ligne',
                'Avis d’imposition non reçu',
                'Quittances électroniques',
                'Connexion Téléservices',
              ].map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDemo({
                        title: item,
                        description:
                          'Accès téléservice exclu du périmètre de cette démonstration front-end non officielle.',
                        badge: 'Démo uniquement',
                      })
                    }
                    className="text-left text-emerald-100/80 hover:text-white transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#F2DCAB] mb-3.5">
              Contact institutionnel
            </h2>
            <ul className="space-y-2.5 text-xs text-emerald-100/80">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E6C886] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {INSTITUTION.address}
                  <br />
                  {INSTITUTION.postalBox}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#E6C886] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#E6C886] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#1A5845] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-emerald-100/65">
          <p>© 2026 — {INSTITUTION.disclaimer} (Wonderful &amp; Co · Mission 01).</p>
          <p>Proposition 2 : Portail Services &amp; Bento</p>
        </div>
      </div>
    </footer>
  );
}
