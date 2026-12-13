import {
  Camera,
  DollarSign,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  WifiOff,
} from 'lucide-react';
import { FEATURES } from '../data/rterpData';

const FEATURE_ICONS: Record<string, typeof Camera> = {
  'os-fotos': Camera,
  estoque: PackageCheck,
  'pdv-catalogo': ShoppingBag,
  financeiro: DollarSign,
  offline: WifiOff,
  permissoes: ShieldCheck,
};

export function FeaturesGridSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#020617]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#60A5FA] mb-2">
            Funcionalidades Completas
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Tudo o que sua assistência técnica e loja precisam em um único aplicativo
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] ?? Camera;
            return (
              <article
                key={feature.id}
                className={`rounded-2xl p-6 border transition-colors duration-150 ${
                  feature.highlight
                    ? 'bg-[#0F172A] border-[#2563EB]/40'
                    : 'bg-[#0F172A]/70 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center text-[#60A5FA]">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs text-slate-500 tabular-nums">
                    {feature.number}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
