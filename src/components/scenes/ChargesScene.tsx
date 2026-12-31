import React from 'react';
import { RotateCcw } from 'lucide-react';
import { CostItem, formatEur } from '../../data/presentationData';

interface ChargesSceneProps {
  costs: CostItem[];
  onChangeCost: (id: string, value: number) => void;
  onResetCosts: () => void;
}

export const ChargesScene: React.FC<ChargesSceneProps> = ({
  costs,
  onChangeCost,
  onResetCosts,
}) => {
  const totalMonthly = costs.reduce((sum, item) => sum + item.monthlyEur, 0);

  const groupedTotals = costs.reduce<Record<string, number>>((acc, item) => {
    acc[item.category] = (acc[item.category] ?? 0) + item.monthlyEur;
    return acc;
  }, {});

  return (
    <div className="animate-scene-enter flex h-full w-full flex-col justify-between gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-medium text-[#a78bfa]">
            03. Les charges du projet · Estimations mensuelles modifiables
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Structure des coûts : équipe, serveurs et visibilité
          </h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-[#a1a1aa]">Total mensuel estimé</p>
            <p className="font-mono text-2xl font-bold text-white tabular-nums">
              {formatEur(totalMonthly)}
            </p>
          </div>
          <button
            type="button"
            onClick={onResetCosts}
            title="Réinitialiser les estimations"
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#262633] bg-[#14141c] px-3 text-xs font-medium text-[#b4b4bf] transition-colors hover:border-[#8b5cf6] hover:text-white whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Réinitialiser</span>
          </button>
        </div>
      </div>

      {/* Category proportion summary bar */}
      <div className="space-y-2">
        <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#1a1a24]">
          {(['Humain', 'Infrastructure', 'Croissance'] as const).map((cat) => {
            const pct = totalMonthly > 0 ? ((groupedTotals[cat] ?? 0) / totalMonthly) * 100 : 0;
            const colorClass =
              cat === 'Humain'
                ? 'bg-[#8b5cf6]'
                : cat === 'Infrastructure'
                  ? 'bg-[#5b21b6]'
                  : 'bg-[#c4b5fd]';
            return (
              <div
                key={cat}
                style={{ width: `${pct}%` }}
                className={`${colorClass} transition-all duration-300`}
              />
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-xs text-[#b4b4bf] tabular-nums">
          <span>
            Équipe technique (Développeurs & Programmeurs) :{' '}
            <strong className="text-white">{formatEur(groupedTotals.Humain ?? 0)}</strong>
          </span>
          <span>
            Infrastructure (Machine & Host) :{' '}
            <strong className="text-white">{formatEur(groupedTotals.Infrastructure ?? 0)}</strong>
          </span>
          <span>
            Design & Publicité :{' '}
            <strong className="text-white">{formatEur(groupedTotals.Croissance ?? 0)}</strong>
          </span>
        </div>
      </div>

      {/* Clean editorial table for all 6 required charges */}
      <div className="overflow-x-auto rounded-xl border border-[#262633] bg-[#121218]">
        <table className="w-full min-w-[640px] border-collapse text-left">
          <thead>
            <tr className="border-b border-[#262633] text-xs text-[#a1a1aa]">
              <th className="px-4 py-3 font-medium">Poste de charge</th>
              <th className="px-4 py-3 font-medium">Catégorie</th>
              <th className="px-4 py-3 font-medium">Rôle dans le projet</th>
              <th className="px-4 py-3 font-medium text-right">Part</th>
              <th className="px-4 py-3 font-medium text-right">Budget / mois (€)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#1e1e29] text-sm">
            {costs.map((item) => {
              const share =
                totalMonthly > 0 ? Math.round((item.monthlyEur / totalMonthly) * 100) : 0;
              return (
                <tr key={item.id} className="transition-colors hover:bg-[#171722]">
                  <td className="px-4 py-3 font-medium text-white whitespace-nowrap">
                    {item.label}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#a78bfa] whitespace-nowrap">
                    {item.category}
                  </td>
                  <td className="px-4 py-3 text-xs text-[#b4b4bf] max-w-md">
                    {item.description}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-xs text-[#a1a1aa] tabular-nums whitespace-nowrap">
                    {share} %
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap">
                    <label className="sr-only" htmlFor={`cost-${item.id}`}>
                      Budget mensuel pour {item.label}
                    </label>
                    <input
                      id={`cost-${item.id}`}
                      type="number"
                      min={0}
                      max={100000}
                      step={10}
                      value={item.monthlyEur}
                      onChange={(e) => {
                        const next = Number(e.target.value);
                        onChangeCost(item.id, Number.isFinite(next) && next >= 0 ? next : 0);
                      }}
                      className="w-24 rounded-md border border-[#2c2c3c] bg-[#0e0e14] px-2.5 py-1.5 text-right font-mono text-sm text-white tabular-nums focus:border-[#8b5cf6] focus:outline-none focus:ring-1 focus:ring-[#8b5cf6]"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="text-xs text-[#9ca3af]">
        Les montants ci-dessus sont des estimations modifiables en direct pour adapter la présentation aux devis exacts (prestataires locaux ou européens).
      </p>
    </div>
  );
};
