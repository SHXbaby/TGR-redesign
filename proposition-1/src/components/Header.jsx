import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, ArrowRight, ArrowLeft } from 'lucide-react';
import tgrLogo from '../assets/tgr-logo.png';

const EASE = [0.22, 1, 0.36, 1];

// Navigation issue des rubriques officielles TGR (Français)
const NAV_MENUS_FR = [
  {
    id: 'accueil',
    label: 'Accueil',
    to: '/',
    end: true,
    groups: [
      {
        heading: 'La Trésorerie Générale du Royaume',
        links: [
          {
            label: 'L’Institution, Missions & Tutelle',
            desc: 'Ministère de l’Économie et des Finances · 4 missions clés',
            to: '/#institution',
          },
          {
            label: 'Portail E-Services (QR, Multi-canal)',
            desc: 'Vérification d’attestation et parcours publics (démo)',
            to: '/#eservices',
          },
          {
            label: 'Portails partenaires',
            desc: 'PMMP, OMCP, GID, FONDAFIP, Maroc.ma, Iltizam',
            to: '/#partenaires',
          },
        ],
      },
    ],
  },
  {
    id: 'actualites',
    label: 'Actualités',
    to: '/actualites',
    end: false,
    groups: [
      {
        heading: 'Actualités réglementaires & institutionnelles',
        links: [
          {
            label: 'Bulletin finances publiques · nov. 2026',
            desc: 'Progression des recettes ordinaires (+7,4 %)',
            to: '/actualites',
          },
          {
            label: 'Coopération internationale 2026',
            desc: 'Délégations de Côte d’Ivoire et du Burundi',
            to: '/actualites',
          },
          {
            label: 'Zoom · Système de paie wadef @ujour',
            desc: 'Personnel des collectivités territoriales',
            to: '/actualites',
          },
          {
            label: 'Dématérialisation des pièces RH',
            desc: 'Suppression durable des échanges papier',
            to: '/actualites',
          },
        ],
      },
    ],
  },
  {
    id: 'documentation',
    label: 'Documentation',
    to: '/documentation',
    end: false,
    wide: true,
    groups: [
      {
        heading: 'Textes législatifs & réglementaires',
        links: [
          { label: 'Marchés publics', to: '/documentation?cat=March%C3%A9s%20publics' },
          {
            label: 'Collectivités territoriales',
            to: '/documentation?cat=Collectivit%C3%A9s%20territoriales',
          },
          {
            label: 'Fiscalité et recouvrement',
            to: '/documentation?cat=Fiscalit%C3%A9%20et%20recouvrement',
          },
          {
            label: 'Comptabilité publique',
            to: '/documentation?cat=Comptabilit%C3%A9%20publique',
          },
          {
            label: 'Dépenses de personnel',
            to: '/documentation?cat=D%C3%A9penses%20de%20personnel',
          },
          {
            label: 'Codes & déontologie',
            to: '/documentation?cat=Brochures%2C%20Codes%20%26%20Guides',
          },
        ],
      },
      {
        heading: 'Publications, Bulletins & Formulaires',
        links: [
          {
            label: 'Bulletins finances publiques & locales',
            desc: 'Séries mensuelles 2026 et archives',
            to: '/documentation?section=Bulletins',
          },
          {
            label: 'Rapports & Loi de Finances',
            desc: 'Tableaux de bord et rapports d’activité',
            to: '/documentation?cat=Rapports%20%26%20Loi%20de%20Finances',
          },
          {
            label: 'Formulaires à télécharger',
            desc: 'Duplicata d’avis, fiche réclamation & guide 2FA',
            to: '/documentation?section=Formulaires',
          },
          {
            label: 'Tout le catalogue documentaire',
            desc: 'Recherche multicritères et fiches démo',
            to: '/documentation',
          },
        ],
      },
    ],
  },
  {
    id: 'infos',
    label: 'Infos pratiques',
    to: '/informations-pratiques',
    end: false,
    groups: [
      {
        heading: 'Les 6 domaines pratiques TGR',
        links: [
          { label: 'Dépenses Publiques', to: '/informations-pratiques?topic=depenses' },
          { label: 'Impôts et taxes', to: '/informations-pratiques?topic=impots' },
          { label: 'Fonctionnaires', to: '/informations-pratiques?topic=fonctionnaires' },
          { label: 'Collectivités locales', to: '/informations-pratiques?topic=collectivites' },
          { label: 'Banque TGR', to: '/informations-pratiques?topic=banque' },
          { label: 'Bons du Trésor', to: '/informations-pratiques?topic=bons-tresor' },
        ],
      },
    ],
  },
  {
    id: 'reclamations',
    label: 'Réclamations & FAQ',
    to: '/informations-pratiques#reclamations',
    end: false,
    groups: [
      {
        heading: 'Accompagnement & écoute usagers',
        links: [
          {
            label: 'Guides E-Services (FR / AR)',
            desc: 'Module 4T, création de compte, mot de passe & 2FA',
            to: '/informations-pratiques#guides',
          },
          {
            label: 'Réclamations en ligne',
            desc: 'Engagements de délai et identifiants par profil',
            to: '/informations-pratiques#reclamations',
          },
          {
            label: 'Annuaire du réseau territorial',
            desc: 'Trésoreries régionales & perceptions (démo)',
            to: '/informations-pratiques#annuaire',
          },
          {
            label: 'Questions fréquentes (FAQ)',
            desc: 'Impôts locaux, avis, quittances et démarches',
            to: '/informations-pratiques#faq',
          },
        ],
      },
    ],
  },
];

// Navigation complète en Arabe institutionnel (RTL)
const NAV_MENUS_AR = [
  {
    id: 'accueil',
    label: 'الرئيسية',
    to: '/',
    end: true,
    groups: [
      {
        heading: 'الخزينة العامة للمملكة',
        links: [
          {
            label: 'المؤسسة، المهام والوصاية',
            desc: 'وزارة الاقتصاد والمالية · 4 مهام أساسية',
            to: '/#institution',
          },
          {
            label: 'بوابة الخدمات عن بعد (QR / متعدد القنوات)',
            desc: 'التحقق من الشهادات والمساطر العمومية (تجريبي)',
            to: '/#eservices',
          },
          {
            label: 'البوابات الشريكة',
            desc: 'الصفقات العمومية، GID، المرصد، Maroc.ma، التزام',
            to: '/#partenaires',
          },
        ],
      },
    ],
  },
  {
    id: 'actualites',
    label: 'المستجدات',
    to: '/actualites',
    end: false,
    groups: [
      {
        heading: 'المستجدات التنظيمية والمؤسساتية',
        links: [
          {
            label: 'نشرة إحصائيات المالية العمومية · نونبر 2026',
            desc: 'ارتفاع المداخيل العادية (+7.4 %)',
            to: '/actualites',
          },
          {
            label: 'التعاون الدولي 2026',
            desc: 'زيارتا وفدي كوت ديفوار وبوروندي',
            to: '/actualites',
          },
          {
            label: 'زوم · منظومة الأجور wadef @ujour',
            desc: 'أجور موظفي الجماعات الترابية',
            to: '/actualites',
          },
          {
            label: 'رقمنة الوثائق التبريرية للأجور',
            desc: 'تقليص مستدام للتبادل الورقي',
            to: '/actualites',
          },
        ],
      },
    ],
  },
  {
    id: 'documentation',
    label: 'الوثائق والمنشورات',
    to: '/documentation',
    end: false,
    wide: true,
    groups: [
      {
        heading: 'النصوص التشريعية والتنظيمية',
        links: [
          { label: 'الصفقات العمومية', to: '/documentation?cat=March%C3%A9s%20publics' },
          {
            label: 'الجماعات الترابية',
            to: '/documentation?cat=Collectivit%C3%A9s%20territoriales',
          },
          {
            label: 'الجبايات والتحصيل',
            to: '/documentation?cat=Fiscalit%C3%A9%20et%20recouvrement',
          },
          {
            label: 'المحاسبة العمومية',
            to: '/documentation?cat=Comptabilit%C3%A9%20publique',
          },
          {
            label: 'نفقات الموظفين',
            to: '/documentation?cat=D%C3%A9penses%20de%20personnel',
          },
          {
            label: 'المدونات وميثاق التزام',
            to: '/documentation?cat=Brochures%2C%20Codes%20%26%20Guides',
          },
        ],
      },
      {
        heading: 'المنشورات، النشرات والاستمارات',
        links: [
          {
            label: 'نشرات المالية العمومية والمحلية',
            desc: 'السلاسل الشهرية 2026 والأرشيف',
            to: '/documentation?section=Bulletins',
          },
          {
            label: 'تقارير قانون المالية',
            desc: 'لوحات القيادة والتقارير السنوية',
            to: '/documentation?cat=Rapports%20%26%20Loi%20de%20Finances',
          },
          {
            label: 'الاستمارات القابلة للتحميل',
            desc: 'نسخة إشعار ضريبي، شكاية ودليل 2FA',
            to: '/documentation?section=Formulaires',
          },
          {
            label: 'الفهرس الوثائقي الكامل',
            desc: 'بحث متقدم وبطاقات تجريبية للتحميل',
            to: '/documentation',
          },
        ],
      },
    ],
  },
  {
    id: 'infos',
    label: 'معلومات عملية',
    to: '/informations-pratiques',
    end: false,
    groups: [
      {
        heading: 'المجالات العملية الستة للخزينة',
        links: [
          { label: 'النفقات العمومية', to: '/informations-pratiques?topic=depenses' },
          { label: 'الضرائب والرسوم', to: '/informations-pratiques?topic=impots' },
          { label: 'الموظفون', to: '/informations-pratiques?topic=fonctionnaires' },
          { label: 'الجماعات المحلية', to: '/informations-pratiques?topic=collectivites' },
          { label: 'بنك الخزينة العامة', to: '/informations-pratiques?topic=banque' },
          { label: 'سندات الخزينة', to: '/informations-pratiques?topic=bons-tresor' },
        ],
      },
    ],
  },
  {
    id: 'reclamations',
    label: 'الشكايات والأسئلة',
    to: '/informations-pratiques#reclamations',
    end: false,
    groups: [
      {
        heading: 'المواكبة والاستماع للمرتفقين',
        links: [
          {
            label: 'أدلة الخدمات عن بعد (عربي / فرنسي)',
            desc: 'وحدة 4T، إنشاء الحساب، كلمة السر و 2FA',
            to: '/informations-pratiques#guides',
          },
          {
            label: 'الشكايات عبر الإنترنت',
            desc: 'الالتزامات والمعرفات المطلوبة حسب كل فئة',
            to: '/informations-pratiques#reclamations',
          },
          {
            label: 'دليل الخزينات الجهوية',
            desc: 'الشبكة الترابية والقباضات (بيانات تجريبية)',
            to: '/informations-pratiques#annuaire',
          },
          {
            label: 'الأسئلة الشائعة (FAQ)',
            desc: 'الرسوم المحلية، الإشعارات والوصولات',
            to: '/informations-pratiques#faq',
          },
        ],
      },
    ],
  },
];

const LANG_OPTIONS = [
  { id: 'fr', label: 'FR' },
  { id: 'ar', label: 'عربي' },
  { id: 'amz', label: 'ⵜⵎⵣ' },
];

export default function Header({ onOpenDemo, lang = 'fr', onChangeLang }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpandedId, setMobileExpandedId] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const navRef = useRef(null);
  const location = useLocation();
  const isAr = lang === 'ar';
  const menus = isAr ? NAV_MENUS_AR : NAV_MENUS_FR;
  const LinkArrow = isAr ? ArrowLeft : ArrowRight;

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenuId(null);
  }, [location.pathname, location.search, location.hash, lang]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenMenuId(null);
    };
    const onPointerDown = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenuId(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onPointerDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onPointerDown);
    };
  }, []);

  const handleToggleMenu = (id) => {
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const isMenuActive = (item) => {
    if (item.id === 'accueil') return location.pathname === '/';
    if (item.id === 'reclamations') {
      return (
        location.pathname === '/informations-pratiques' &&
        (location.hash === '#reclamations' ||
          location.hash === '#faq' ||
          location.hash === '#guides' ||
          location.hash === '#annuaire')
      );
    }
    if (item.id === 'infos') {
      return (
        location.pathname === '/informations-pratiques' &&
        !['#reclamations', '#faq', '#guides', '#annuaire'].includes(location.hash)
      );
    }
    return location.pathname.startsWith(item.to);
  };

  return (
    <header className="relative z-40 bg-[#F9FAF9]">
      {/* Lien d'évitement clavier */}
      <a
        href="#contenu-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#0D4A38] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm focus:font-semibold"
      >
        {isAr ? 'الانتقال إلى المحتوى الرئيسي' : 'Aller au contenu principal'}
      </a>

      {/* Barre principale : dir="ltr" pour conserver le logo officiel TGR TOUJOURS À GAUCHE */}
      <div
        dir="ltr"
        className="max-w-7xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-4"
      >
        <Link
          to="/"
          className="inline-flex items-center shrink-0 transition-transform duration-300 hover:scale-[1.015] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A38] rounded"
        >
          <img
            src={tgrLogo}
            alt="Trésorerie Générale du Royaume"
            className="h-10 xl:h-12 w-auto object-contain select-none"
          />
        </Link>

        {/* Navigation desktop : les rubriques s'orientent en RTL en Arabe tout en gardant le logo à gauche */}
        <nav
          ref={navRef}
          dir={isAr ? 'rtl' : 'ltr'}
          aria-label={isAr ? 'القائمة الرئيسية' : 'Navigation principale'}
          className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
        >
          {menus.map((item) => {
            const active = isMenuActive(item);
            const hasDropdown = Boolean(item.groups);
            const isOpen = openMenuId === item.id;

            return (
              <div key={item.id} className="relative">
                <div className="relative inline-flex items-center">
                  <NavLink
                    to={item.to}
                    end={item.end}
                    onClick={() => setOpenMenuId(null)}
                    className={`relative py-2 px-1.5 xl:px-2.5 ${
                      isAr ? 'text-[14.5px] xl:text-[15.5px]' : 'text-[13px] xl:text-sm'
                    } font-semibold transition-colors duration-200 rounded-md whitespace-nowrap ${
                      active || isOpen ? 'text-[#0D4A38]' : 'text-[#111111] hover:text-[#0D4A38]'
                    }`}
                  >
                    <span className="relative z-10">{item.label}</span>
                  </NavLink>

                  {hasDropdown && (
                    <button
                      type="button"
                      onClick={() => handleToggleMenu(item.id)}
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      aria-label={
                        isAr ? `فتح قائمة ${item.label}` : `Ouvrir la liste ${item.label}`
                      }
                      className={`p-1 xl:p-1.5 rounded-full transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D4A38] ${
                        isOpen
                          ? 'bg-[#0D4A38]/10 text-[#C59638]'
                          : 'text-[#666666] hover:text-[#0D4A38] hover:bg-[#0D4A38]/8'
                      }`}
                    >
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#C59638]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  )}

                  {active && (
                    <motion.span
                      layoutId="active-nav-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-3 -bottom-0.5 h-[2.5px] bg-[#C59638] rounded-full"
                    />
                  )}
                </div>

                {/* Panneau déroulant animé (orienté RTL en Arabe) */}
                <AnimatePresence>
                  {hasDropdown && isOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 6, scale: 0.98 }}
                      transition={{ duration: 0.22, ease: EASE }}
                      className={`absolute top-full pt-2.5 z-50 ${
                        item.id === 'reclamations' || item.id === 'infos'
                          ? isAr
                            ? 'left-0'
                            : 'right-0'
                          : 'left-1/2 -translate-x-1/2'
                      }`}
                    >
                      <div
                        dir={isAr ? 'rtl' : 'ltr'}
                        className={`bg-white rounded-md shadow-[0_22px_55px_rgba(13,74,56,0.14)] overflow-hidden ${
                          item.wide ? 'w-[540px]' : 'w-[320px]'
                        }`}
                      >
                        <div className="h-[2.5px] bg-[#C59638]" aria-hidden="true" />

                        <div
                          className={`p-5 ${
                            item.wide ? 'grid grid-cols-2 gap-6' : 'space-y-3'
                          }`}
                        >
                          {item.groups.map((group) => (
                            <div key={group.heading}>
                              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#111111] mb-2.5 px-2.5">
                                {group.heading}
                              </p>
                              <ul className="space-y-0.5">
                                {group.links.map((link) => (
                                  <li key={link.label}>
                                    <Link
                                      to={link.to}
                                      onClick={() => setOpenMenuId(null)}
                                      className="group/link flex items-start justify-between gap-2 px-2.5 py-2 rounded-md hover:bg-[#F7F9F8] transition-colors"
                                    >
                                      <div>
                                        <span className="block text-[13px] font-semibold text-[#111111] group-hover/link:text-[#0D4A38] transition-colors leading-snug">
                                          {link.label}
                                        </span>
                                        {link.desc && (
                                          <span className="block text-[11px] text-[#666666] mt-0.5 leading-snug">
                                            {link.desc}
                                          </span>
                                        )}
                                      </div>
                                      <LinkArrow
                                        className="w-3.5 h-3.5 text-[#C59638] opacity-0 group-hover/link:opacity-100 transition-all duration-200 shrink-0 mt-1"
                                        aria-hidden="true"
                                      />
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        {/* Sélecteur trilingue discret (FR / عربي / ⵜⵎⵣ) — toujours ancré à droite sur desktop */}
        <div
          dir="ltr"
          role="group"
          aria-label={isAr ? 'تغيير اللغة' : 'Langue d’affichage'}
          className="hidden lg:inline-flex items-center gap-0.5 shrink-0 pl-2 border-l border-black/10"
        >
          {LANG_OPTIONS.map((opt) => {
            const selected = lang === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLang && onChangeLang(opt.id)}
                aria-pressed={selected}
                className={`px-2 py-1 rounded text-[11px] font-bold transition-colors ${
                  selected
                    ? 'bg-[#0D4A38] text-white'
                    : 'text-[#111111] hover:text-[#0D4A38] hover:bg-black/5'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Contrôles mobiles (sélecteur langue + menu burger) */}
        <div className="flex lg:hidden items-center gap-2 shrink-0">
          <div className="inline-flex items-center gap-0.5 bg-white/80 p-0.5 rounded-md">
            {LANG_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChangeLang && onChangeLang(opt.id)}
                className={`px-2 py-1 rounded text-[11px] font-bold ${
                  lang === opt.id ? 'bg-[#0D4A38] text-white' : 'text-[#111111]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="navigation-mobile"
            aria-label={
              mobileOpen
                ? isAr
                  ? 'إغلاق القائمة'
                  : 'Fermer le menu'
                : isAr
                  ? 'فتح القائمة'
                  : 'Ouvrir le menu'
            }
            className="p-2.5 rounded-md text-[#111111] hover:text-[#0D4A38] hover:bg-[#F7F8F7] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile animé */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="navigation-mobile"
            dir={isAr ? 'rtl' : 'ltr'}
            aria-label={isAr ? 'القائمة المتنقلة' : 'Navigation mobile'}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: EASE }}
            className="lg:hidden overflow-hidden bg-white shadow-lg"
          >
            <div className="px-5 py-4 space-y-1.5 max-h-[75vh] overflow-y-auto">
              {menus.map((item) => {
                const active = isMenuActive(item);
                const hasDropdown = Boolean(item.groups);
                const expanded = mobileExpandedId === item.id;

                return (
                  <div key={item.id} className="rounded-md overflow-hidden">
                    <div className="flex items-center justify-between">
                      <NavLink
                        to={item.to}
                        end={item.end}
                        className={`flex-1 px-4 py-3 text-sm font-semibold rounded-md transition-colors ${
                          active
                            ? 'bg-[#0D4A38] text-white'
                            : 'text-[#111111] hover:text-[#0D4A38] hover:bg-[#F7F8F7]'
                        }`}
                      >
                        {item.label}
                      </NavLink>
                      {hasDropdown && (
                        <button
                          type="button"
                          onClick={() => setMobileExpandedId(expanded ? null : item.id)}
                          aria-expanded={expanded}
                          aria-label={
                            isAr ? `عرض أقسام ${item.label}` : `Afficher les sous-rubriques de ${item.label}`
                          }
                          className="p-3 text-[#111111] hover:text-[#0D4A38]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              expanded ? 'rotate-180 text-[#C59638]' : ''
                            }`}
                          />
                        </button>
                      )}
                    </div>

                    <AnimatePresence initial={false}>
                      {hasDropdown && expanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: EASE }}
                          className="overflow-hidden ps-4 pe-2 pb-2"
                        >
                          {item.groups.map((group) => (
                            <div key={group.heading} className="pt-2">
                              <p className="text-[10px] font-bold uppercase tracking-wider text-[#111111] px-3 mb-1">
                                {group.heading}
                              </p>
                              {group.links.map((link) => (
                                <Link
                                  key={link.label}
                                  to={link.to}
                                  className="block px-3 py-2 text-xs font-medium text-[#333333] hover:text-[#0D4A38] hover:bg-[#F7F9F8] rounded-md"
                                >
                                  {link.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenDemo({
                    title: isAr ? 'الولوج إلى الخدمات عن بعد' : 'Connexion à vos Téléservices',
                    description: isAr
                      ? 'لا يوجد أي مسار مصادقة فعلي في هذا النموذج التجريبي غير الرسمي.'
                      : 'Aucun parcours d’authentification réel n’est actif dans ce prototype non officiel.',
                    badge: isAr ? 'خارج النطاق' : 'Hors périmètre démo',
                  });
                }}
                className="w-full mt-2 px-4 py-3 text-sm font-semibold rounded-md bg-[#C59638] text-[#111111] hover:bg-[#b5872d] transition-colors"
              >
                {isAr ? 'فضاء الخدمات عن بعد (تجريبي)' : 'Espace Téléservices (démo)'}
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
