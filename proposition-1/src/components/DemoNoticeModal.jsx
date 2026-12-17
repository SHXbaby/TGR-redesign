import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Info, ArrowRight } from 'lucide-react';
import { INSTITUTION_INFO } from '../data/tgrData';

export default function DemoNoticeModal({ info, onClose }) {
  useEffect(() => {
    if (!info) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [info, onClose]);

  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F2537]/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="demo-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#DCD9D0] rounded shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 bg-[#B8532A]" aria-hidden="true" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded bg-[#FDF2EC] border border-[#F2D3C2] flex items-center justify-center text-[#B8532A] shrink-0">
                <Info className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#B8532A]">
                  {info.badge || INSTITUTION_INFO.disclaimerShort}
                </span>
                <h2
                  id="demo-modal-title"
                  className="font-editorial text-lg font-bold text-[#0F2537]"
                >
                  {info.title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
              className="p-1.5 rounded text-[#5B6770] hover:bg-[#F3F1EC] hover:text-[#0F2537] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8532A]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-4 text-sm text-[#364152] leading-relaxed">{info.description}</p>

          <div className="mt-4 p-3.5 rounded bg-[#FAF9F6] border border-[#E5E2DA] text-xs text-[#52606D] leading-relaxed">
            <strong className="text-[#0F2537]">Note de confidentialité :</strong>{' '}
            {INSTITUTION_INFO.disclaimerFull}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <Link
              to="/documentation"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded border border-[#DCD9D0] text-[#0F2537] hover:bg-[#FAF9F6]"
            >
              <span>Voir la documentation</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium rounded bg-[#0F2537] text-white hover:bg-[#193A55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B8532A]"
            >
              Compris
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
