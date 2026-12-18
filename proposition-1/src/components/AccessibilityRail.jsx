import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, User } from 'lucide-react';

const EASE = [0.22, 1, 0.36, 1];

// Rail flottant épuré : cercle dynamique Téléservices (changement de couleur au clic) au-dessus de la flèche retour en haut
export default function AccessibilityRail({ onOpenDemo, lang = 'fr' }) {
  const isAr = lang === 'ar';
  const [showTop, setShowTop] = useState(false);
  const [teleservicesActive, setTeleservicesActive] = useState(false);
  const [clickPulse, setClickPulse] = useState(0);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleTeleservicesClick = () => {
    setTeleservicesActive((prev) => !prev);
    setClickPulse((prev) => prev + 1);
    if (onOpenDemo) {
      onOpenDemo({
        title: isAr ? 'الولوج إلى الخدمات عن بعد' : 'Connexion à vos Téléservices',
        description: isAr
          ? 'تم تعطيل الولوج المؤمن إلى الفضاءات الخاصة (الملزمين، الموظفين، الآمرين بالصرف، بنك الخزينة) في هذا النموذج العمومي.'
          : 'L’accès authentifié aux espaces privés (Contribuables, Fonctionnaires, Ordonnateurs, Banque TGR) est volontairement désactivé dans ce prototype public.',
        badge: isAr ? 'خارج النطاق' : 'Hors périmètre démo',
      });
    }
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.35, duration: 0.45, ease: EASE }}
      aria-label="Accès rapide Téléservices et retour en haut"
      className="fixed right-5 bottom-8 z-30 flex flex-col items-center gap-3"
    >
      {/* Cercle dynamique Téléservices placé juste au-dessus de la flèche */}
      <div
        className="relative flex items-center justify-center"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Halo dynamique continu */}
        <motion.span
          aria-hidden="true"
          animate={{
            scale: [1, 1.24, 1],
            opacity: [0.35, 0.06, 0.35],
          }}
          transition={{
            duration: 2.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className={`pointer-events-none absolute inset-0 rounded-full border ${
            teleservicesActive ? 'border-[#0D4A38]/55' : 'border-[#C59638]/65'
          }`}
        />

        {/* Onde au clic */}
        <AnimatePresence>
          {clickPulse > 0 && (
            <motion.span
              key={clickPulse}
              aria-hidden="true"
              initial={{ scale: 0.9, opacity: 0.7 }}
              animate={{ scale: 1.9, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className={`pointer-events-none absolute inset-0 rounded-full ${
                teleservicesActive ? 'bg-[#C59638]/45' : 'bg-[#0D4A38]/40'
              }`}
            />
          )}
        </AnimatePresence>

        {/* Étiquette discrète à gauche au survol */}
        <AnimatePresence>
          {hovered && (
            <motion.span
              initial={{ opacity: 0, x: 8, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 8, scale: 0.96 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="pointer-events-none absolute right-full mr-3 px-3 py-1.5 rounded-full bg-[#111111] text-white text-[11px] font-semibold tracking-wide whitespace-nowrap shadow-[0_10px_24px_rgba(17,17,17,0.18)]"
            >
              {isAr ? 'الخدمات عن بعد' : 'Téléservices'}
            </motion.span>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          aria-label="Espace Téléservices"
          aria-pressed={teleservicesActive}
          whileHover={{ scale: 1.1, rotate: 6 }}
          whileTap={{ scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
          onClick={handleTeleservicesClick}
          className={`relative z-10 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0D4A38] ${
            teleservicesActive
              ? 'bg-[#C59638] text-[#111111] shadow-[0_10px_28px_rgba(197,150,56,0.42)]'
              : 'bg-[#0D4A38] text-[#E5C784] hover:bg-[#083225] shadow-[0_10px_28px_rgba(13,74,56,0.28)]'
          }`}
        >
          <User className="w-5 h-5" strokeWidth={2.2} aria-hidden="true" />
          <span
            aria-hidden="true"
            className={`absolute top-2 right-2 w-2 h-2 rounded-full transition-colors duration-300 ${
              teleservicesActive ? 'bg-[#0D4A38]' : 'bg-[#C59638]'
            }`}
          />
        </motion.button>
      </div>

      {/* Flèche retour en haut en cercle coordonné */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.75, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 10 }}
            transition={{ duration: 0.25, ease: EASE }}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Revenir en haut"
            title="Revenir en haut"
            className="w-11 h-11 rounded-full bg-white text-[#0D4A38] hover:bg-[#0D4A38] hover:text-[#E5C784] shadow-[0_10px_28px_rgba(17,17,17,0.12)] flex items-center justify-center transition-colors duration-300"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={2.3} aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}
