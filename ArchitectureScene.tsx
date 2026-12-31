import React from 'react';
import { Monitor, Server, Database, ShoppingBag, ArrowRight } from 'lucide-react';
import { ARCHITECTURE_LAYERS } from '../../data/presentationData';

const LAYER_ICONS = [Monitor, Server, Database, ShoppingBag];

export const ArchitectureScene: React.FC = () => {
  return (
    <div className="animate-scene-enter flex h-full w-full flex-col justify-between gap-8">
      <div className="space-y-3 max-w-3xl">
        <p className="text-xs font-medium text-[#a78bfa]">
          02. Architecture technique · Cycle de fonctionnement
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Comment fonctionne OMERTA STUDIO RP de bout en bout
        </h2>
        <p className="text-sm leading-relaxed text-[#b4b4bf] sm:text-base">
          Cette chaîne technique explique pourquoi le projet mobilise à la fois une équipe de
          développement, une infrastructure dédiée et un portail web automatisé.
        </p>
      </div>

      {/* Horizontal 4-stage flow */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-4">
        {ARCHITECTURE_LAYERS.map((layer, index) => {
          const Icon = LAYER_ICONS[index];
          return (
            <div
              key={layer.step}
              className="relative flex flex-col justify-between rounded-xl border border-[#262633] bg-[#121218] p-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#a1a1aa] tabular-nums">
                    Étape {layer.step}
                  </span>
                  <Icon className="h-5 w-5 text-[#a78bfa]" />
                </div>

                <h3 className="font-display text-lg font-semibold text-white">
                  {layer.title}
                </h3>

                <p className="text-sm leading-relaxed text-[#c4c4cf]">
                  {layer.detail}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#22222e] pt-3">
                <span className="text-xs text-[#a78bfa]">{layer.metric}</span>
                {index < ARCHITECTURE_LAYERS.length - 1 && (
                  <ArrowRight className="hidden h-4 w-4 text-[#6b7280] lg:block" />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Practical link to PFE academic pillars */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-[#262633] bg-[#121218]/60 p-5 sm:grid-cols-3">
        <div>
          <p className="text-xs text-[#a1a1aa]">Sécurité & disponibilité</p>
          <p className="mt-1 text-sm font-medium text-white">
            Protection anti-DDoS et sauvegardes régulières de la base de données joueurs.
          </p>
        </div>
        <div>
          <p className="text-xs text-[#a1a1aa]">Performance en jeu</p>
          <p className="mt-1 text-sm font-medium text-white">
            Scripts optimisés et modèles 3D allégés pour éviter les ralentissements.
          </p>
        </div>
        <div>
          <p className="text-xs text-[#a1a1aa]">Automatisation commerciale</p>
          <p className="mt-1 text-sm font-medium text-white">
            Livraison instantanée des abonnements et des objets achetés via liaison Discord.
          </p>
        </div>
      </div>
    </div>
  );
};
