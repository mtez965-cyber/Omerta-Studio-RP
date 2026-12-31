import React from 'react';
import { Maximize2 } from 'lucide-react';
import { StoreShowcase, STORE_SHOWCASES } from '../../data/presentationData';
import { ResilientImage } from '../ResilientImage';

interface StoreShowcaseSceneProps {
  showcase: StoreShowcase;
  isPlaying: boolean;
  onSelectCategory: (id: StoreShowcase['id']) => void;
  onInspectImage: (showcase: StoreShowcase) => void;
}

export const StoreShowcaseScene: React.FC<StoreShowcaseSceneProps> = ({
  showcase,
  isPlaying,
  onSelectCategory,
  onInspectImage,
}) => {
  return (
    <div className="animate-scene-enter flex h-full w-full flex-col justify-between gap-6">
      {/* Top row: chapter title + interactive category switch */}
      <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#a78bfa]">{showcase.kicker}</p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {showcase.title}
          </h2>
        </div>

        {/* Functional category switcher */}
        <div
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#262633] bg-[#121218] p-1"
          role="tablist"
          aria-label="Catégories de la boutique"
        >
          {STORE_SHOWCASES.map((item) => {
            const active = item.id === showcase.id;
            const shortName =
              item.id === 'store-cars'
                ? 'Cars'
                : item.id === 'store-houses'
                  ? 'Houses'
                  : item.id === 'store-businesses'
                    ? 'Businesses'
                    : 'Scripts';
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectCategory(item.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#7c3aed] text-white'
                    : 'text-[#a1a1aa] hover:text-white'
                }`}
              >
                {shortName}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main split: real screenshot (dominant focal anchor) + curated pricing breakdown */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
        <button
          type="button"
          onClick={() => onInspectImage(showcase)}
          aria-label={`Agrandir l'aperçu ${showcase.title}`}
          className="group relative flex min-h-[280px] overflow-hidden rounded-xl border border-[#262633] bg-[#0e0e14] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b5cf6] lg:col-span-8"
        >
          <ResilientImage
            key={showcase.id}
            src={showcase.imagePath}
            alt={showcase.imageAlt}
            fallbackTitle={showcase.title}
            fallbackSubtitle={showcase.summary}
            className={`h-full w-full object-cover object-center transition-transform duration-500 ${
              isPlaying ? 'animate-ken-burns' : 'group-hover:scale-[1.02]'
            }`}
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 py-3">
            <span className="text-xs text-[#e4e4e7]">
              Capture réelle de la boutique OMERTA ROLEPLAY
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0">
              <Maximize2 className="h-3.5 w-3.5 text-[#c4b5fd]" />
              <span>Agrandir</span>
            </span>
          </div>
        </button>

        <div className="flex flex-col justify-between rounded-xl border border-[#262633] bg-[#121218] p-5 lg:col-span-4">
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-2 border-b border-[#22222e] pb-3">
              <div>
                <p className="text-xs text-[#a1a1aa]">Tarification boutique</p>
                <p className="font-mono text-lg font-bold text-white tabular-nums">
                  {showcase.priceRange}
                </p>
              </div>
              <p className="text-xs text-[#a78bfa] tabular-nums">{showcase.catalogCount}</p>
            </div>

            <p className="text-sm leading-relaxed text-[#b4b4bf]">{showcase.summary}</p>

            <div className="space-y-2.5 pt-1">
              <p className="text-xs font-medium text-[#a1a1aa]">Exemples mis en vente</p>
              <ul className="divide-y divide-[#1f1f2b]">
                {showcase.highlights.map((product) => (
                  <li
                    key={product.name}
                    className="flex items-start justify-between gap-3 py-2"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-white">
                        {product.name}
                      </p>
                      <p className="truncate text-xs text-[#9ca3af]">{product.detail}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-medium text-[#ddd6fe] tabular-nums">
                      {product.price}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-4 border-t border-[#22222e] pt-3 text-xs text-[#9ca3af]">
            Paiement en ligne · Attribution automatique sur le serveur
          </p>
        </div>
      </div>
    </div>
  );
};
