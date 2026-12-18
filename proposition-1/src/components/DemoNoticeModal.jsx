import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ArrowLeft } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/tgrData';
import { AR_INSTITUTION_INFO } from '../data/translations';

export default function DemoNoticeModal({ info, onClose, lang = 'fr' }) {
  const isAr = lang === 'ar';
  const instInfo = isAr ? AR_INSTITUTION_INFO : INSTITUTION_INFO;
  const ArrowIcon = isAr ? ArrowLeft : ArrowRight;
  useEffect(() => {
    if (!info) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [info, onClose]);

  return (
    <AnimatePresence>
      {info && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#111111]/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="w-full max-w-lg bg-white rounded-md shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-1 bg-[#C59638]" aria-hidden="true" />
            <div dir={isAr ? 'rtl' : 'ltr'} className="p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#111111]">
                    {info.badge || instInfo.disclaimerShort}
                  </span>
                  <h2
                    id="demo-modal-title"
                    className="text-xl font-bold text-[#111111] mt-1 tracking-tight"
                  >
                    {info.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={isAr ? 'إغلاق النافذة' : 'Fermer la fenêtre'}
                  className="p-2 rounded-md text-[#111111] hover:text-[#0D4A38] hover:bg-[#F7F8F7] transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-sm text-[#3A3A3A] leading-relaxed">{info.description}</p>

              <div className="mt-5 p-4 rounded-md bg-[#F8F9F8] text-xs text-[#4A4A4A] leading-relaxed">
                <strong className="text-[#0D4A38]">
                  {isAr ? 'نموذج غير رسمي: ' : 'Prototype non officiel : '}
                </strong>
                {instInfo.disclaimerFull}
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
                <Link
                  to="/documentation"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-md text-[#111111] hover:text-[#0D4A38] hover:bg-[#F7F8F7] transition-colors"
                >
                  <span>{isAr ? 'تصفح الوثائق' : 'Voir la documentation'}</span>
                  <ArrowIcon className="w-4 h-4" aria-hidden="true" />
                </Link>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.97 }}
                  onClick={onClose}
                  className="px-5 py-2.5 text-sm font-semibold rounded-md bg-[#0D4A38] text-white hover:bg-[#083225] transition-colors"
                >
                  {isAr ? 'حسناً' : 'Compris'}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
