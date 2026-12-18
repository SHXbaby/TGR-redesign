import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const DRAW_EASE = [0.4, 0, 0.2, 1];

// Écran de transition 2s calibré sur le rythme de u.ae/en/media :
// - Voile blanc transparent pur rgba(255,255,255,0.8) sans flou + verrouillage du scroll
// - Étoile TGR 100 % FIXE au centre, sans texte en dessous et sans points arrondis (strokeLinecap="butt")
// - Double tracé écho architectural (0 -> 1.15s) qui s'efface pour laisser l'emblème complet net
// - Disparition fluide du logo EN PREMIER (1.42s -> 1.88s), puis du voile blanc 100 ms après (1.52s -> 2.00s)
export default function PageLoader({ visible, durationMs = 2000, loadKey = 0 }) {
  const durationSec = durationMs / 1000;

  useEffect(() => {
    if (!visible) return undefined;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key={`tgr-page-loader-${loadKey}`}
          initial={{ backgroundColor: 'rgba(255, 255, 255, 0.8)' }}
          animate={{
            backgroundColor: [
              'rgba(255, 255, 255, 0.8)',
              'rgba(255, 255, 255, 0.8)',
              'rgba(255, 255, 255, 0)',
            ],
          }}
          exit={{ opacity: 0, transition: { duration: 0.08 } }}
          transition={{
            duration: durationSec,
            times: [0, 0.76, 1],
            ease: [0.42, 0, 0.58, 1],
          }}
          role="status"
          aria-live="polite"
          aria-label="Chargement en cours"
          className="fixed inset-0 z-[1000] flex items-center justify-center select-none pointer-events-auto cursor-wait overflow-hidden"
        >
          {/* Emblème officiel TGR fixe (~200px) : tracés principaux + lignes d'écho rapides inspirées de u.ae */}
          <motion.svg
            viewBox="0 0 120 124"
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 1, 0] }}
            transition={{
              duration: durationSec,
              times: [0, 0.71, 0.94],
              ease: [0.42, 0, 0.58, 1],
            }}
            className="w-44 h-44 sm:w-52 sm:h-52 overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="tgrStarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FBB03B" />
                <stop offset="55%" stopColor="#F08222" />
                <stop offset="100%" stopColor="#D96116" />
              </linearGradient>
              <linearGradient id="tgrArcGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#4F585E" />
                <stop offset="70%" stopColor="#727C83" />
                <stop offset="100%" stopColor="#A6B0B6" stopOpacity="0.3" />
              </linearGradient>
              <linearGradient id="tgrSwooshGrad" x1="0%" y1="50%" x2="100%" y2="50%">
                <stop offset="0%" stopColor="#99A2A8" stopOpacity="0.22" />
                <stop offset="45%" stopColor="#656F76" />
                <stop offset="100%" stopColor="#475158" />
              </linearGradient>
            </defs>

            {/* Étoile octogonale officielle — totalement FIXE au centre */}
            <g>
              <rect x="41" y="33" width="38" height="38" rx="1" fill="url(#tgrStarGrad)" />
              <rect
                x="41"
                y="33"
                width="38"
                height="38"
                rx="1"
                transform="rotate(45 60 52)"
                fill="url(#tgrStarGrad)"
              />
            </g>

            {/* Trait écho parallèle sur l'arc (style u.ae) qui accompagne le tracé puis s'efface */}
            <motion.path
              d="M 24 82 A 47 47 0 1 1 105 42"
              fill="none"
              stroke="#C59638"
              strokeWidth="1.2"
              strokeLinecap="butt"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1], opacity: [0, 0.55, 0] }}
              transition={{
                duration: durationSec * 0.58,
                times: [0, 0.7, 1],
                ease: DRAW_EASE,
              }}
            />

            {/* Arc ouvert principal du logo : tracé tendu et net sans point */}
            <motion.path
              d="M 27 80 A 43 43 0 1 1 102 44"
              fill="none"
              stroke="url(#tgrArcGrad)"
              strokeWidth="3.2"
              strokeLinecap="butt"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: durationSec * 0.56, ease: DRAW_EASE },
                opacity: { duration: 0.06 },
              }}
            />

            {/* Trait écho parallèle fin sous les courbes (disparaît dès complétion) */}
            <motion.path
              d="M 14 102 Q 70 118 108 91"
              fill="none"
              stroke="#C59638"
              strokeWidth="1.15"
              strokeLinecap="butt"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: [0, 1, 1], opacity: [0, 0.5, 0] }}
              transition={{
                duration: durationSec * 0.55,
                delay: 0.14,
                times: [0, 0.72, 1],
                ease: DRAW_EASE,
              }}
            />

            {/* Les 3 lignes courbes inférieures du logo : tracé vif de 0 % à 100 % sans points */}
            <motion.path
              d="M 27 95 Q 68 95 92 76"
              fill="none"
              stroke="#555F66"
              strokeWidth="3.0"
              strokeLinecap="butt"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: durationSec * 0.44, delay: 0.1, ease: DRAW_EASE },
                opacity: { duration: 0.05, delay: 0.1 },
              }}
            />

            <motion.path
              d="M 14 97 Q 68 112 106 87"
              fill="none"
              stroke="url(#tgrSwooshGrad)"
              strokeWidth="3.3"
              strokeLinecap="butt"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: durationSec * 0.46, delay: 0.2, ease: DRAW_EASE },
                opacity: { duration: 0.05, delay: 0.2 },
              }}
            />

            <motion.path
              d="M 22 105 Q 72 118 109 94"
              fill="none"
              stroke="url(#tgrSwooshGrad)"
              strokeWidth="2.8"
              strokeLinecap="butt"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{
                pathLength: { duration: durationSec * 0.48, delay: 0.3, ease: DRAW_EASE },
                opacity: { duration: 0.05, delay: 0.3 },
              }}
            />
          </motion.svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
