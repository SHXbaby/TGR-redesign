import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, ShieldAlert, ArrowRight } from 'lucide-react';
import { INSTITUTION } from '../data/tgrData';

export default function DemoNoticeModal({ info, onClose }) {
  useEffect(() => {
    if (!info) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [info, onClose]);

  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B2A20]/60 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="p2-demo-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white border border-[#D4DDD8] rounded-md shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1 bg-[#C9973E]" aria-hidden="true" />
        <div className="p-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-md bg-[#EAF3EF] text-[#0E4D3B] flex items-center justify-center shrink-0">
                <ShieldAlert className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#9A6E1D]">
                  {info.badge || INSTITUTION.disclaimer}
                </span>
                <h2 id="p2-demo-title" className="text-lg font-bold text-[#13221D] mt-0.5">
                  {info.title}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="p-1.5 rounded-md text-[#556962] hover:bg-[#F4F6F5] hover:text-[#13221D]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="mt-4 text-sm text-[#344841] leading-relaxed">{info.description}</p>

          <div className="mt-4 p-3 rounded-md bg-[#F4F6F5] border border-[#DCE4E0] text-xs text-[#4C6159]">
            <strong className="text-[#0E4D3B]">Rappel :</strong> {INSTITUTION.disclaimerDetail}
          </div>

          <div className="mt-5 flex items-center justify-end gap-2.5">
            <Link
              to="/documentation"
              onClick={onClose}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-md border border-[#D4DDD8] text-[#0E4D3B] hover:bg-[#F4F6F5]"
            >
              <span>Documentation</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold rounded-md bg-[#0E4D3B] text-white hover:bg-[#0A3A2C]"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
