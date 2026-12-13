import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PAIN_POINTS } from '../data/rterpData';

export function PainVsSolutionSection() {
  return (
    <section className="py-16 sm:py-24 bg-[#0F172A]/60 border-y border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#60A5FA] mb-2">
            A Dor da Bancada vs. Solução RTerp
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Os 3 prejuízos invisíveis que drenam o caixa da sua assistência
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAIN_POINTS.map((item) => (
            <article
              key={item.number}
              className="bg-[#020617] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 tabular-nums">
                  <span>Problema {item.number}</span>
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" aria-hidden="true" />
                </div>

                <div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">
                    {item.painTitle}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.painDescription}</p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-800/90 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#10B981]">
                  <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Com o RTerp</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </div>
                <p className="text-sm font-semibold text-white">{item.solutionTitle}</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {item.solutionDescription}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
