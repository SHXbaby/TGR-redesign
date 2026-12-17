import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Lock, ShieldAlert, Search } from 'lucide-react';
import TgrEmblem from './TgrEmblem';
import { INSTITUTION } from '../data/tgrData';

const LINKS = [
  { to: '/', label: 'Accueil', end: true },
  { to: '/documentation', label: 'Documentation' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/informations-pratiques', label: 'FAQ & Infos' },
];

export default function Header({ onOpenDemo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-[#D9E0DC]">
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#0E4D3B] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
      >
        Aller au contenu principal
      </a>

      {/* Bandeau obligatoire discret façon USWDS / UAE */}
      <div className="bg-[#0B3B2D] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-3.5 h-3.5 text-[#E6C886] shrink-0" aria-hidden="true" />
            <span className="font-semibold uppercase tracking-wider text-[11px] text-[#F2DCAB]">
              {INSTITUTION.disclaimer}
            </span>
            <span className="hidden md:inline text-emerald-100/80">
              · Proposition 2 : Portail Services &amp; Bento
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-[11px] text-emerald-100/90">
            <span lang="ar" dir="rtl" className="font-semibold text-white">
              {INSTITUTION.nameAr}
            </span>
            <span aria-hidden="true">·</span>
            <span>{INSTITUTION.nameAmazigh}</span>
          </div>
        </div>
      </div>

      {/* Barre de navigation compacte unifiée (single-tier) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3B] rounded-md"
        >
          <TgrEmblem className="w-10 h-10 shrink-0" />
          <div className="leading-tight">
            <p className="text-sm sm:text-base font-bold text-[#0E4D3B] group-hover:text-[#093528] tracking-tight">
              {INSTITUTION.nameFr}
            </p>
            <p className="text-[11px] text-[#556962] hidden sm:block">
              Royaume du Maroc · Portail public 2026
            </p>
          </div>
        </Link>

        {/* Liens desktop */}
        <nav aria-label="Navigation principale" className="hidden lg:flex items-center gap-1">
          {LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `px-3.5 py-2 text-sm font-medium rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0E4D3B] ${
                  isActive
                    ? 'bg-[#EAF3EF] text-[#0E4D3B] font-semibold'
                    : 'text-[#3B4E47] hover:bg-[#F4F6F5] hover:text-[#0E4D3B]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions droite */}
        <div className="flex items-center gap-2">
          <Link
            to="/documentation"
            aria-label="Rechercher dans la documentation"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-[#D4DDD8] text-[#3B4E47] hover:border-[#0E4D3B] hover:text-[#0E4D3B] transition-colors"
          >
            <Search className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden xl:inline">Rechercher</span>
          </Link>

          <button
            type="button"
            onClick={() =>
              onOpenDemo({
                title: 'Espace Téléservices (Connexion)',
                description:
                  'Les parcours authentifiés (Contribuable, Fonctionnaire, Ordonnateur, Banque TGR) sont volontairement désactivés dans cette démonstration publique.',
                badge: 'Hors périmètre',
              })
            }
            className="hidden md:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md bg-[#0E4D3B] text-white hover:bg-[#0A3A2C] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9973E]"
          >
            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Téléservices</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-p2"
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            className="lg:hidden p-2 rounded-md border border-[#D4DDD8] text-[#0E4D3B] hover:bg-[#F4F6F5]"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <nav
          id="mobile-nav-p2"
          aria-label="Navigation mobile"
          className="lg:hidden border-t border-[#D9E0DC] bg-[#F8FAF9] px-4 py-3 space-y-1"
        >
          {LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `block px-3.5 py-2.5 text-sm font-medium rounded-md ${
                  isActive
                    ? 'bg-[#0E4D3B] text-white font-semibold'
                    : 'text-[#2D4039] hover:bg-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenDemo({
                title: 'Espace Téléservices',
                description:
                  'Aucun parcours réel de connexion n’est actif dans ce prototype non officiel.',
                badge: 'Hors périmètre',
              });
            }}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-semibold rounded-md border border-[#0E4D3B] text-[#0E4D3B] bg-white"
          >
            <Lock className="w-4 h-4" aria-hidden="true" />
            <span>Espace Téléservices (démo)</span>
          </button>
        </nav>
      )}
    </header>
  );
}
