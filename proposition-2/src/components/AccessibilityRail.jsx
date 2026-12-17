import { useEffect, useState } from 'react';
import { Eye, ArrowUp, Type } from 'lucide-react';

// Barre latérale d'accessibilité discrète inspirée d'Idarati.ma (coins nets structurés)
export default function AccessibilityRail() {
  const [scale, setScale] = useState('md');
  const [highContrast, setHighContrast] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove('text-scale-sm', 'text-scale-md', 'text-scale-lg');
    root.classList.add(`text-scale-${scale}`);
  }, [scale]);

  useEffect(() => {
    document.documentElement.classList.toggle('high-contrast', highContrast);
  }, [highContrast]);

  const cycleScale = () => {
    setScale((prev) => (prev === 'md' ? 'lg' : prev === 'lg' ? 'sm' : 'md'));
  };

  return (
    <aside
      aria-label="Outils d’accessibilité"
      className="hidden xl:flex fixed right-4 bottom-6 z-30 flex-col bg-white border border-[#D4DDD8] rounded-md shadow-md overflow-hidden"
    >
      <button
        type="button"
        onClick={cycleScale}
        title="Changer la taille du texte (A- / A / A+)"
        className="p-2.5 text-[#0E4D3B] hover:bg-[#EAF3EF] border-b border-[#E5ECE8] flex flex-col items-center gap-0.5 text-[10px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E4D3B]"
      >
        <Type className="w-4 h-4" aria-hidden="true" />
        <span>{scale === 'lg' ? 'A+' : scale === 'sm' ? 'A-' : 'A'}</span>
      </button>

      <button
        type="button"
        onClick={() => setHighContrast((v) => !v)}
        aria-pressed={highContrast}
        title="Activer ou désactiver le contraste renforcé"
        className={`p-2.5 border-b border-[#E5ECE8] flex flex-col items-center gap-0.5 text-[10px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E4D3B] ${
          highContrast ? 'bg-[#0E4D3B] text-white' : 'text-[#0E4D3B] hover:bg-[#EAF3EF]'
        }`}
      >
        <Eye className="w-4 h-4" aria-hidden="true" />
        <span>Contraste</span>
      </button>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        title="Revenir en haut de la page"
        aria-label="Revenir en haut de la page"
        className="p-2.5 text-[#3B4E47] hover:bg-[#EAF3EF] hover:text-[#0E4D3B] flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0E4D3B]"
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </button>
    </aside>
  );
}
