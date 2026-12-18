import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import tgrLogo from '../assets/tgr-logo.png';
import { INSTITUTION_INFO } from '../data/tgrData';
import { AR_INSTITUTION_INFO } from '../data/translations';

export default function Footer({ onOpenDemo, lang = 'fr' }) {
  const isAr = lang === 'ar';
  const info = isAr ? AR_INSTITUTION_INFO : INSTITUTION_INFO;

  const navLinks = isAr
    ? [
        { to: '/', label: 'الصفحة الرئيسية للبوابة' },
        { to: '/#institution', label: 'المؤسسة والمهام' },
        { to: '/documentation', label: 'الوثائق والمنشورات' },
        { to: '/documentation?section=Formulaires', label: 'الاستمارات القابلة للتحميل' },
        { to: '/actualites', label: 'المستجدات المؤسساتية' },
        { to: '/informations-pratiques#guides', label: 'أدلة الخدمات عن بعد (FR / AR)' },
        { to: '/informations-pratiques#annuaire', label: 'دليل الخزينات الجهوية' },
      ]
    : [
        { to: '/', label: 'Accueil du portail' },
        { to: '/#institution', label: 'L’Institution & Missions' },
        { to: '/documentation', label: 'Documentation et publications' },
        { to: '/documentation?section=Formulaires', label: 'Formulaires à télécharger' },
        { to: '/actualites', label: 'Actualités institutionnelles' },
        { to: '/informations-pratiques#guides', label: 'Guides E-Services (FR / AR)' },
        { to: '/informations-pratiques#annuaire', label: 'Annuaire régional' },
      ];

  const demoServices = isAr
    ? [
        'الأداء الإلكتروني للرسوم المحلية',
        'إشعار ضريبي غير مستلم',
        'تحميل الوصولات الإلكترونية',
        'فضاء الموظفين والآمرين بالصرف',
      ]
    : [
        'Paiement en ligne des taxes locales',
        'Avis d’imposition non reçu',
        'Téléchargement de quittances',
        'Espace fonctionnaires & ordonnateurs',
      ];

  return (
    <footer dir={isAr ? 'rtl' : 'ltr'} className="bg-[#0D4A38] text-white mt-20">
      <div className="h-1 bg-[#C59638]" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Identité avec logo officiel inchangé sur cartouche blanc épuré */}
          <div className="space-y-5">
            <div className="inline-block bg-white px-4 py-2.5 rounded-md">
              <img
                src={tgrLogo}
                alt="Trésorerie Générale du Royaume"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              {isAr
                ? 'البوابة العمومية للمعلومات والنشرات الإحصائية والتوجيه نحو الخدمات المالية العمومية بالمملكة المغربية.'
                : 'Portail public d’information, de publications statistiques et d’orientation vers les services financiers publics du Royaume du Maroc.'}
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#E5C784]">
              {info.disclaimerShort}
            </p>
          </div>

          {/* Rubriques */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#E5C784] mb-4">
              {isAr ? 'التصفح السريع' : 'Navigation'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className={`text-white/80 hover:text-[#E5C784] transition-colors inline-block duration-200 ${
                      isAr ? 'hover:-translate-x-1' : 'hover:translate-x-1'
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Téléservices démo */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#E5C784] mb-4">
              {isAr ? 'الخدمات عن بعد (تجريبي)' : 'Téléservices (démo)'}
            </h2>
            <ul className="space-y-2.5 text-sm">
              {demoServices.map((label) => (
                <li key={label}>
                  <motion.button
                    type="button"
                    whileHover={{ x: isAr ? -4 : 4 }}
                    onClick={() =>
                      onOpenDemo({
                        title: label,
                        description: isAr
                          ? 'يُعرض هذا الولوج للخدمات عن بعد على سبيل التوضيح فقط في هذا النموذج غير الرسمي.'
                          : 'Cet accès téléservice est présenté à titre indicatif dans ce prototype non officiel.',
                        badge: isAr ? 'غير متاح في النسخة التجريبية' : 'Indisponible dans la démo',
                      })
                    }
                    className={`${isAr ? 'text-right' : 'text-left'} text-white/80 hover:text-[#E5C784] transition-colors`}
                  >
                    {label}
                  </motion.button>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordonnées accessibles en texte clair */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-widest text-[#E5C784] mb-4">
              {isAr ? 'المقر المركزي — الرباط' : 'Siège central — Rabat'}
            </h2>
            <div className="space-y-2.5 text-xs text-white/80 leading-relaxed">
              <p>
                {info.address}
                <br />
                {info.postalBox}
              </p>
              <p className="font-semibold text-white">
                {isAr ? 'الهاتف: ' : 'Tél. : '}
                <span dir="ltr" className="inline-block">
                  {info.phone}
                </span>
              </p>
              <p>{info.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/60">
          <p>
            © 2026 — {info.disclaimerShort} · {isAr ? 'المقترح 1' : 'Proposition 1'}
          </p>
          <div className="flex items-center gap-6">
            <Link to="/informations-pratiques" className="hover:text-[#E5C784] transition-colors">
              {isAr ? 'ميثاق التزام' : 'Charte Iltizam'}
            </Link>
            <button
              type="button"
              onClick={() =>
                onOpenDemo({
                  title: isAr ? 'البيانات القانونية للنموذج' : 'Mentions légales du prototype',
                  description: info.disclaimerFull,
                  badge: isAr ? 'تمرين داخلي' : 'Exercice interne',
                })
              }
              className="hover:text-[#E5C784] transition-colors"
            >
              {isAr ? 'بيانات قانونية' : 'Mentions légales'}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
