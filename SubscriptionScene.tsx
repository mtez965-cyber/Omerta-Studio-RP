import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { SUBSCRIPTION_TIERS, formatEur } from '../../data/presentationData';

interface SubscriptionSceneProps {
  totalMonthlyCharges: number;
}

export const SubscriptionScene: React.FC<SubscriptionSceneProps> = ({
  totalMonthlyCharges,
}) => {
  const [subscribers, setSubscribers] = useState(120);
  const [avgSubscriptionPrice, setAvgSubscriptionPrice] = useState(15);
  const [monthlyStoreSales, setMonthlyStoreSales] = useState(850);

  const subscriptionRevenue = subscribers * avgSubscriptionPrice;
  const totalRevenue = subscriptionRevenue + monthlyStoreSales;
  const netResult = totalRevenue - totalMonthlyCharges;
  const isProfitable = netResult >= 0;

  const breakEvenSubscribers =
    avgSubscriptionPrice > 0
      ? Math.max(
          0,
          Math.ceil((totalMonthlyCharges - monthlyStoreSales) / avgSubscriptionPrice)
        )
      : 0;

  const maxBar = Math.max(totalMonthlyCharges, totalRevenue, 1);

  return (
    <div className="animate-scene-enter flex h-full w-full flex-col justify-between gap-6">
      <div className="space-y-2 max-w-3xl">
        <p className="text-xs font-medium text-[#a78bfa]">
          08. Accès mensuel & rentabilité · Modèle récurrent
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Entrée au serveur par abonnement mensuel
        </h2>
        <p className="text-sm leading-relaxed text-[#b4b4bf]">
          L’abonnement mensuel garantit un revenu stable chaque mois pour couvrir les charges
          fixes, tandis que la boutique (voitures, maisons, businesses, scripts) finance la
          croissance et la marge nette.
        </p>
      </div>

      {/* 3 crisp subscription tier cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SUBSCRIPTION_TIERS.map((tier) => (
          <article
            key={tier.id}
            className={`flex flex-col justify-between rounded-xl border p-5 ${
              tier.featured
                ? 'border-[#8b5cf6] bg-[#161322]'
                : 'border-[#262633] bg-[#121218]'
            }`}
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  {tier.name}
                </h3>
                {tier.featured && (
                  <span className="text-xs font-medium text-[#c4b5fd]">Recommandé</span>
                )}
              </div>
              <p className="text-xs text-[#a1a1aa]">{tier.target}</p>
              <div className="flex items-baseline gap-1 pt-1">
                <span className="font-mono text-2xl font-bold text-white tabular-nums">
                  {formatEur(tier.priceEur)}
                </span>
                <span className="text-xs text-[#a1a1aa]">{tier.cadence}</span>
              </div>
            </div>

            <ul className="mt-4 space-y-2 border-t border-[#262633]/80 pt-3.5 text-xs text-[#d4d4d8]">
              {tier.perks.map((perk) => (
                <li key={perk} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#a78bfa]" />
                  <span>{perk}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      {/* Interactive Break-Even Simulator linked directly to ChargesScene */}
      <div className="grid grid-cols-1 gap-6 rounded-xl border border-[#262633] bg-[#121218] p-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-white">
              Simulateur de rentabilité mensuelle
            </h3>
            <span className="text-xs text-[#a1a1aa] tabular-nums">
              Seuil estimé : {breakEvenSubscribers} abonnés
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-subs" className="text-[#b4b4bf]">
                  Abonnés actifs
                </label>
                <span className="font-mono text-white tabular-nums">{subscribers}</span>
              </div>
              <input
                id="sim-subs"
                type="range"
                min={20}
                max={400}
                step={5}
                value={subscribers}
                onChange={(e) => setSubscribers(Number(e.target.value))}
                className="omerta-slider w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-price" className="text-[#b4b4bf]">
                  Prix moyen / mois
                </label>
                <span className="font-mono text-white tabular-nums">
                  {formatEur(avgSubscriptionPrice)}
                </span>
              </div>
              <input
                id="sim-price"
                type="range"
                min={5}
                max={35}
                step={1}
                value={avgSubscriptionPrice}
                onChange={(e) => setAvgSubscriptionPrice(Number(e.target.value))}
                className="omerta-slider w-full"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <label htmlFor="sim-store" className="text-[#b4b4bf]">
                  Ventes boutique
                </label>
                <span className="font-mono text-white tabular-nums">
                  {formatEur(monthlyStoreSales)}
                </span>
              </div>
              <input
                id="sim-store"
                type="range"
                min={0}
                max={4000}
                step={50}
                value={monthlyStoreSales}
                onChange={(e) => setMonthlyStoreSales(Number(e.target.value))}
                className="omerta-slider w-full"
              />
            </div>
          </div>
        </div>

        {/* Live Charges vs Revenue bars + clear net result */}
        <div className="flex flex-col justify-between gap-4 border-t border-[#262633] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
          <div className="space-y-2.5 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between tabular-nums">
                <span className="text-[#a1a1aa]">Charges totales (scène 4)</span>
                <span className="font-mono text-white">{formatEur(totalMonthlyCharges)}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#1e1e2b]">
                <div
                  style={{ width: `${(totalMonthlyCharges / maxBar) * 100}%` }}
                  className="h-2 rounded-full bg-[#525263] transition-all duration-300"
                />
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between tabular-nums">
                <span className="text-[#a1a1aa]">
                  Revenus estimés ({formatEur(subscriptionRevenue)} abo + {formatEur(monthlyStoreSales)} boutique)
                </span>
                <span className="font-mono text-[#ddd6fe]">{formatEur(totalRevenue)}</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#1e1e2b]">
                <div
                  style={{ width: `${(totalRevenue / maxBar) * 100}%` }}
                  className="h-2 rounded-full bg-[#8b5cf6] transition-all duration-300"
                />
              </div>
            </div>
          </div>

          <div className="flex items-baseline justify-between border-t border-[#22222e] pt-3">
            <span className="text-xs font-medium text-[#b4b4bf]">
              {isProfitable ? 'Bénéfice mensuel estimé' : 'Déficit mensuel estimé'}
            </span>
            <span
              className={`font-mono text-xl font-bold tabular-nums ${
                isProfitable ? 'text-emerald-300' : 'text-amber-300'
              }`}
            >
              {isProfitable ? '+' : ''}
              {formatEur(netResult)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
