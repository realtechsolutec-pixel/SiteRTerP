import { Check, MessageCircle, Minus } from 'lucide-react';
import { PRICING_PLANS } from '../data/rterpData';

export function PricingSection() {
  return (
    <section id="planos" className="py-16 sm:py-24 bg-[#020617]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <p className="text-sm font-semibold text-[#60A5FA]">Planos Transparentes</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Escolha o plano ideal para o momento da sua oficina
          </h2>
          <p className="text-base text-slate-300">
            Sem taxa de adesão, sem fidelidade e com 7 dias grátis para testar na prática.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <article
              key={plan.id}
              className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-8 ${
                plan.featured
                  ? 'bg-[#0F172A] border-2 border-[#2563EB]'
                  : 'bg-[#0F172A]/60 border border-slate-800'
              }`}
            >
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-[#60A5FA]">
                      {plan.featured ? 'Mais Escolhido' : 'Gestão Completa'}
                    </span>
                    <span className="text-xs font-mono text-slate-400">App + Web</span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {plan.name}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{plan.subtitle}</p>
                </div>

                <div className="pt-2 pb-4 border-b border-slate-800 flex items-baseline gap-1.5">
                  <span className="text-sm font-semibold text-slate-400">R$</span>
                  <span className="font-mono text-4xl sm:text-5xl font-bold text-white tabular-nums">
                    {plan.price}
                  </span>
                  <span className="text-sm text-slate-400">{plan.period}</span>
                </div>

                <ul className="space-y-3">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 text-sm text-slate-200">
                      <Check
                        className={`w-4 h-4 mt-0.5 shrink-0 ${
                          plan.featured ? 'text-[#10B981]' : 'text-[#60A5FA]'
                        }`}
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}

                  {plan.excludedNote && (
                    <li className="flex items-start gap-3 text-sm text-slate-400 pt-1">
                      <Minus className="w-4 h-4 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
                      <span>{plan.excludedNote}</span>
                    </li>
                  )}
                </ul>
              </div>

              <div>
                <a
                  href={plan.ctaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold rounded-xl transition-colors duration-150 whitespace-nowrap ${
                    plan.featured
                      ? 'bg-[#10B981] hover:bg-[#059669] text-white'
                      : 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white'
                  }`}
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{plan.ctaLabel}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
