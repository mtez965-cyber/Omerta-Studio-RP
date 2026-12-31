import React from 'react';
import { Shield, Briefcase, Users, HeartPulse } from 'lucide-react';
import { RP_ROLES } from '../../data/presentationData';

const ROLE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  police: Shield,
  civilian: Briefcase,
  gangster: Users,
  ems: HeartPulse,
};

export const ConceptScene: React.FC = () => {
  return (
    <div className="animate-scene-enter flex h-full w-full flex-col justify-between gap-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <div className="space-y-3 lg:col-span-8">
          <p className="text-xs font-medium text-[#a78bfa]">
            01. Concept du projet · Immersion & simulation sociale
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Chaque joueur incarne un personnage dans une ville vivante
          </h2>
        </div>
        <div className="lg:col-span-4">
          <p className="text-sm leading-relaxed text-[#b4b4bf]">
            Sur <span className="text-white font-medium">OMERTA STUDIO RP</span>, les règles
            d’un jeu classique sont remplacées par un véritable jeu de rôle : métier, réputation,
            revenus, propriétés et interactions vocales en temps réel.
          </p>
        </div>
      </div>

      {/* 4 core RP roles */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {RP_ROLES.map((role, index) => {
          const Icon = ROLE_ICONS[role.id] ?? Users;
          return (
            <article
              key={role.id}
              className="flex flex-col justify-between rounded-xl border border-[#262633] bg-[#121218] p-5 transition-colors hover:border-[#3e3e56]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-[#a1a1aa] tabular-nums">
                    0{index + 1}
                  </span>
                  <Icon className="h-5 w-5 text-[#a78bfa]" />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-white">
                    {role.title}
                  </h3>
                  <p className="text-xs text-[#a1a1aa]">{role.subtitle}</p>
                </div>

                <p className="text-sm leading-relaxed text-[#c4c4cf]">
                  {role.description}
                </p>
              </div>

              <div className="mt-5 border-t border-[#22222e] pt-3">
                <p className="text-xs text-[#a78bfa]">{role.examples}</p>
              </div>
            </article>
          );
        })}
      </div>

      {/* Quiet bottom editorial takeaway row */}
      <div className="grid grid-cols-1 gap-4 border-t border-[#262633] pt-5 sm:grid-cols-3">
        <div>
          <p className="text-sm font-semibold text-white">Identité persistante</p>
          <p className="mt-1 text-xs text-[#a1a1aa]">
            Nom, emploi, véhicules, compte bancaire et historique conservés entre chaque session.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Économie interactive</p>
          <p className="mt-1 text-xs text-[#a1a1aa]">
            Les salaires civils, les achats de biens et les braquages alimentent la circulation de monnaie.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Encadrement modéré</p>
          <p className="mt-1 text-xs text-[#a1a1aa]">
            Règlement strict et équipe de modération pour préserver le réalisme du Roleplay.
          </p>
        </div>
      </div>
    </div>
  );
};
