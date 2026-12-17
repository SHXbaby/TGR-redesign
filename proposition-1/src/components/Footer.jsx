import { Link } from 'react-router-dom';
import { MapPin, Phone, Clock, ShieldCheck } from 'lucide-react';
import TgrEmblem from './TgrEmblem';
import { INSTITUTION_INFO } from '../data/tgrData';

export default function Footer({ onOpenDemo }) {
  return (
    <footer className="bg-[#0F2537] text-slate-200 mt-16 border-t-4 border-[#B8532A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Colonne 1 : Identité */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-1 bg-white rounded">
                <TgrEmblem className="w-9 h-9" />
              </div>
              <div>
                <p className="font-editorial text-base font-bold text-white leading-tight">
                  {INSTITUTION_INFO.nameFr}
                </p>
                <p lang="ar" dir="rtl" className="text-xs text-slate-300 mt-0.5">
                  {INSTITUTION_INFO.nameAr}
                </p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Portail public d’information, de publications statistiques et d’orientation vers les
              services financiers publics du Royaume du Maroc.
            </p>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#18354E] border border-[#2B4E6D] text-[11px] text-[#F5D799]">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{INSTITUTION_INFO.disclaimerShort}</span>
            </div>
          </div>

          {/* Colonne 2 : Navigation publique */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F5D799] mb-4">
              Rubriques publiques
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Accueil du portail
                </Link>
              </li>
              <li>
                <Link to="/documentation" className="hover:text-white transition-colors">
                  Documentation et publications
                </Link>
              </li>
              <li>
                <Link to="/actualites" className="hover:text-white transition-colors">
                  Actualités institutionnelles
                </Link>
              </li>
              <li>
                <Link to="/informations-pratiques" className="hover:text-white transition-colors">
                  FAQ &amp; Informations pratiques
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Accès services (état démo explicite) */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F5D799] mb-4">
              Téléservices (démo)
            </h2>
            <ul className="space-y-2.5 text-sm">
              {[
                'Paiement en ligne des taxes locales',
                'Avis d’imposition non reçu',
                'Téléchargement de quittances',
                'Espace fonctionnaires & ordonnateurs',
              ].map((label) => (
                <li key={label}>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenDemo({
                        title: label,
                        description:
                          'Cet accès téléservice est présenté à titre indicatif dans la maquette. Aucun traitement réel n’est effectué.',
                        badge: 'Indisponible dans la démo',
                      })
                    }
                    className="text-left text-slate-300 hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Coordonnées (texte accessible, remplaçant l'image JPG de 2015) */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F5D799] mb-4">
              Siège &amp; Contact
            </h2>
            <ul className="space-y-3 text-xs text-slate-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#E8B85B] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {INSTITUTION_INFO.address}
                  <br />
                  {INSTITUTION_INFO.postalBox}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#E8B85B] shrink-0" aria-hidden="true" />
                <span>Tél. : {INSTITUTION_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#E8B85B] shrink-0" aria-hidden="true" />
                <span>{INSTITUTION_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#223F58] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            © 2026 — {INSTITUTION_INFO.disclaimerShort} (Wonderful &amp; Co · Mission 01).
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/informations-pratiques" className="hover:text-white transition-colors">
              Charte Iltizam &amp; Déontologie
            </Link>
            <button
              type="button"
              onClick={() =>
                onOpenDemo({
                  title: 'Mentions légales du prototype',
                  description: INSTITUTION_INFO.disclaimerFull,
                  badge: 'Exercice interne',
                })
              }
              className="hover:text-white transition-colors"
            >
              Mentions légales
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
