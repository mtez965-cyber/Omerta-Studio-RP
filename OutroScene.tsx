import React from 'react';
import { RotateCcw, Maximize } from 'lucide-react';
import { BrandMark } from '../BrandMark';
import { formatEur } from '../../data/presentationData';

interface OutroSceneProps {
  customLogoUrl: string | null;
  totalMonthlyCharges: number;
  onReplay: () => void;
  onToggleFullscreen: () => void;
}

export const OutroScene: React.FC<OutroSceneProps> = ({
  customLogoUrl,
  totalMonthlyCharges,
  onReplay,
  onToggleFullscreen,
}) => {
  return (
    <div className="animate-scene-enter flex h-full w-full flex-col justify-center gap-10">
      <div className="mx-auto flex max-w-3xl flex-col items-center space-y-6 text-center">
        <BrandMark customLogoUrl={customLogoUrl} size="lg" showWordmark={false} />

        <div className="space-y-3">
          <p className="text-xs font-medium text-[#a78bfa]">
            Conclusion · Projet de fin d’études
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Merci de votre attention, Madame Soumaya
          </h2>
          <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[#b4b4bf] sm:text-base">
            OMERTA STUDIO RP allie un univers GTA V Roleplay immersif, une maîtrise claire des
            charges techniques et marketing, et un modèle économique durable combinant ventes
            digitales et abonnements mensuels.
          </p>
        </div>

        <div className="grid w-full grid-cols-1 gap-4 border-y border-[#262633] py-6 text-left sm:grid-cols-3">
          <div>
            <p className="text-xs text-[#a1a1aa]">Concept</p>
            <p className="mt-1 text-sm font-medium text-white">
              Police, Civils, Gangsters & EMS dans une ville persistante.
            </p>
          </div>
          <div>
            <p className="text-xs text-[#a1a1aa]">Charges mensuelles estimées</p>
            <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
              {formatEur(totalMonthlyCharges)} · 6 postes
            </p>
          </div>
          <div>
            <p className="text-xs text-[#a1a1aa]">Modèle économique</p>
            <p className="mt-1 text-sm font-medium text-white">
              Cars, Houses, Businesses, Scripts & abonnements mensuels.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-lg bg-[#7c3aed] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Revoir la vidéo</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex items-center gap-2 rounded-lg border border-[#262633] bg-[#14141c] px-4 py-3 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#8b5cf6] hover:text-white whitespace-nowrap shrink-0"
          >
            <Maximize className="h-4 w-4 text-[#a78bfa]" />
            <span>Plein écran</span>
          </button>
        </div>
      </div>
    </div>
  );
};
