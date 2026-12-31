import React, { useRef } from 'react';
import { Play, Upload, FileText } from 'lucide-react';
import { BrandMark } from '../BrandMark';
import { ResilientImage } from '../ResilientImage';
import { STORE_ASSETS } from '../../data/presentationData';

interface IntroSceneProps {
  customLogoUrl: string | null;
  onStartVideo: () => void;
  onOpenScript: () => void;
  onUploadLogo: (dataUrl: string) => void;
  totalDurationLabel: string;
}

export const IntroScene: React.FC<IntroSceneProps> = ({
  customLogoUrl,
  onStartVideo,
  onOpenScript,
  onUploadLogo,
  totalDurationLabel,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);

  const handleFile = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadLogo(reader.result);
      }
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  return (
    <div className="animate-scene-enter grid h-full w-full grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
      {/* Left column: editorial presentation lockup */}
      <div className="flex flex-col justify-between gap-8 lg:col-span-6">
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <BrandMark customLogoUrl={customLogoUrl} size="lg" showWordmark={false} />
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#a1a1aa]">
                Projet de fin d’études · GTA V Roleplay (FiveM)
              </p>
              <p className="mt-1 text-sm text-[#c4b5fd]">
                Présenté à Madame Soumaya
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl xl:text-6xl leading-[1.06]">
              OMERTA STUDIO RP
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[#b4b4bf] sm:text-lg">
              Création, architecture des charges et modèle de monétisation d’un serveur
              GTA V Roleplay accessible par abonnement mensuel et boutique digitale.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={onStartVideo}
              className="inline-flex items-center gap-2 rounded-lg bg-[#7c3aed] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#6d28d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#a78bfa] whitespace-nowrap shrink-0"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>Lancer la vidéo</span>
            </button>

            <button
              type="button"
              onClick={onOpenScript}
              className="inline-flex items-center gap-2 rounded-lg border border-[#262633] bg-[#14141c] px-4 py-3 text-sm font-medium text-[#e4e4e7] transition-colors hover:border-[#8b5cf6] hover:text-white whitespace-nowrap shrink-0"
            >
              <FileText className="h-4 w-4 text-[#a78bfa]" />
              <span>Voir le script</span>
            </button>

            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#262633] bg-transparent px-4 py-3 text-sm font-medium text-[#a1a1aa] transition-colors hover:border-[#3f3f52] hover:text-white whitespace-nowrap shrink-0"
            >
              <Upload className="h-4 w-4" />
              <span>{customLogoUrl ? 'Changer le logo' : 'Ajouter le logo'}</span>
            </button>
          </div>
        </div>

        {/* Clean unboxed summary metadata strip */}
        <div className="grid grid-cols-2 gap-6 border-t border-[#262633] pt-5 sm:grid-cols-4">
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">10</p>
            <p className="text-xs text-[#a1a1aa]">Séquences</p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">6</p>
            <p className="text-xs text-[#a1a1aa]">Postes de charges</p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">4 + 1</p>
            <p className="text-xs text-[#a1a1aa]">Sources de revenus</p>
          </div>
          <div>
            <p className="font-mono text-lg font-semibold text-white tabular-nums">
              {totalDurationLabel}
            </p>
            <p className="text-xs text-[#a1a1aa]">Durée totale</p>
          </div>
        </div>
      </div>

      {/* Right column: crisp 2x2 showcase of the 4 authentic user-provided store visuals */}
      <div className="grid grid-cols-2 gap-3 lg:col-span-6 lg:h-full">
        <figure className="group relative overflow-hidden rounded-xl border border-[#262633] bg-[#121218]">
          <ResilientImage
            src={STORE_ASSETS.cars}
            alt="Aperçu catalogue voitures Omerta Roleplay"
            fallbackTitle="Voitures"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5">
            <figcaption className="text-xs font-medium text-white">Cars & Vehicles</figcaption>
          </div>
        </figure>

        <figure className="group relative overflow-hidden rounded-xl border border-[#262633] bg-[#121218]">
          <ResilientImage
            src={STORE_ASSETS.houses}
            alt="Aperçu catalogue maisons et MLOs Omerta Roleplay"
            fallbackTitle="Maisons & MLOs"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5">
            <figcaption className="text-xs font-medium text-white">Houses & MLOs</figcaption>
          </div>
        </figure>

        <figure className="group relative overflow-hidden rounded-xl border border-[#262633] bg-[#121218]">
          <ResilientImage
            src={STORE_ASSETS.businesses}
            alt="Aperçu catalogue businesses Omerta Roleplay"
            fallbackTitle="Businesses"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5">
            <figcaption className="text-xs font-medium text-white">Businesses</figcaption>
          </div>
        </figure>

        <figure className="group relative overflow-hidden rounded-xl border border-[#262633] bg-[#121218]">
          <ResilientImage
            src={STORE_ASSETS.scripts}
            alt="Aperçu catalogue scripts Omerta Roleplay"
            fallbackTitle="Scripts & Plugins"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5">
            <figcaption className="text-xs font-medium text-white">Scripts & Plugins</figcaption>
          </div>
        </figure>
      </div>
    </div>
  );
};
