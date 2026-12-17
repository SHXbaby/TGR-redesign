import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Lock, ShieldAlert, Phone } from 'lucide-react';
import TgrEmblem from './TgrEmblem';
import { INSTITUTION_INFO } from '../data/tgrData';

const NAV_ITEMS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/documentation', label: 'Documentation & Publications' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/informations-pratiques', label: 'FAQ & Infos pratiques' },
];

export default function Header({ onOpenDemo }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [textScale, setTextScale] = useState('md');
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-sm', 'text-scale-md', 'text-scale-lg');
    root.classList.add(`text-scale-${textScale}`);
  }, [textScale]);

  return (
    <header className="bg-white border-b border-[#DCD9D0] sticky top-0 z-40">
      {/* Lien d'évitement accessibilité clavier */}
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#0F2537] focus:text-white focus:px-4 focus:py-2 focus:rounded focus:text-sm focus:font-medium"
      >
        Aller au contenu principal
      </a>

      {/* Bandeau obligatoire de confidentialité & utilitaires */}
      <div className="bg-[#0F2537] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-[#E8B85B] shrink-0" aria-hidden="true" />
            <span className="font-semibold tracking-wide uppercase text-[11px] text-[#F5D799]">
              {INSTITUTION_INFO.disclaimerShort}
            </span>
            <span className="hidden md:inline text-slate-300">
              — Refonte front-end (Proposition 1 : Institutionnel Éditorial)
            </span>
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-slate-200">
              <Phone className="w-3 h-3 text-[#E8B85B]" aria-hidden="true" />
              <span>{INSTITUTION_INFO.phone}</span>
            </span>

            {/* Contrôle accessible de taille de texte (modernisation de A+ / A-) */}
            <div
              className="inline-flex items-center border border-slate-600 rounded overflow-hidden"
              role="group"
              aria-label="Taille du texte"
            >
              {[
                { key: 'sm', label: 'A-', title: 'Réduire la taille du texte' },
                { key: 'md', label: 'A', title: 'Taille de texte standard' },
                { key: 'lg', label: 'A+', title: 'Agrandir la taille du texte' },
              ].map((btn) => (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setTextScale(btn.key)}
                  title={btn.title}
                  aria-pressed={textScale === btn.key}
                  className={`px-2 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B85B] ${
                    textScale === btn.key
                      ? 'bg-[#B8532A] text-white'
                      : 'text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Filet géométrique institutionnel discret */}
      <div className="h-1 tgr-geo-strip" aria-hidden="true" />

      {/* Bloc identité trilingue + action espace téléservices */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-3.5 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-3.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8532A] rounded"
          >
            <TgrEmblem className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5 text-[11px] text-[#5B6770] leading-tight">
                <span lang="ar" dir="rtl" className="font-semibold text-[#0F2537]">
                  {INSTITUTION_INFO.nameAr}
                </span>
                <span className="text-[#C7C2B6]" aria-hidden="true">
                  |
                </span>
                <span className="hidden sm:inline tracking-wide">
                  {INSTITUTION_INFO.nameAmazigh}
                </span>
              </div>
              <p className="font-editorial text-lg sm:text-xl font-bold text-[#0F2537] tracking-tight group-hover:text-[#B8532A] transition-colors leading-snug">
                {INSTITUTION_INFO.nameFr}
              </p>
              <p className="text-[11px] uppercase tracking-wider text-[#64707D] hidden sm:block">
                {INSTITUTION_INFO.ministry}
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                onOpenDemo({
                  title: 'Connexion à vos Téléservices',
                  description:
                    'L’authentification aux espaces privés (Contribuables, Fonctionnaires, Ordonnateurs, Banque TGR) est exclue de ce prototype public.',
                  badge: 'Hors périmètre démo',
                })
              }
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded border border-[#0F2537] text-[#0F2537] hover:bg-[#0F2537] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8532A]"
            >
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Espace Téléservices</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="navigation-mobile"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu de navigation'}
              className="lg:hidden inline-flex items-center justify-center p-2 rounded border border-[#DCD9D0] text-[#0F2537] hover:bg-[#F3F1EC] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8532A]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Navigation principale desktop */}
        <nav
          aria-label="Navigation principale"
          className="hidden lg:flex items-center justify-between border-t border-[#ECE9E2]"
        >
          <ul className="flex items-center gap-1 -mb-px">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    `inline-block px-4 py-3 text-sm font-medium border-b-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B8532A] ${
                      isActive
                        ? 'border-[#B8532A] text-[#0F2537] font-semibold bg-[#FAF9F6]'
                        : 'border-transparent text-[#465362] hover:text-[#0F2537] hover:border-[#C7C2B6]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <span className="text-xs text-[#64707D]">
            Portail public de démonstration · 2026
          </span>
        </nav>
      </div>

      {/* Menu mobile */}
      {mobileOpen && (
        <nav
          id="navigation-mobile"
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-[#DCD9D0] bg-[#FAF9F6]"
        >
          <div className="px-4 py-3 space-y-1">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `block px-3.5 py-2.5 text-sm font-medium rounded border-l-3 transition-colors ${
                    isActive
                      ? 'bg-white border-[#B8532A] text-[#0F2537] font-semibold shadow-xs'
                      : 'border-transparent text-[#465362] hover:bg-white hover:text-[#0F2537]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}

            <div className="pt-2 mt-2 border-t border-[#E2DFD7]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo({
                    title: 'Connexion à vos Téléservices',
                    description:
                      'L’authentification aux espaces privés est volontairement exclue de ce prototype front-end non officiel.',
                    badge: 'Hors périmètre démo',
                  });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded bg-[#0F2537] text-white hover:bg-[#183954]"
              >
                <Lock className="w-4 h-4" aria-hidden="true" />
                <span>Espace Téléservices (démo)</span>
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
