import { useState } from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/rterpData';

export function TestimonialsSection() {
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});

  return (
    <section className="py-16 sm:py-24 bg-[#0F172A]/60 border-y border-slate-800/80">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-semibold text-[#10B981] mb-2">Prova Social Real</p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Quem vive a rotina de bancada recomenda o RTerp
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((item) => {
            const hasFailed = failedAvatars[item.name];
            return (
              <article
                key={item.name}
                className="bg-[#020617] border border-slate-800 rounded-2xl p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-1 text-amber-400" aria-label="5 de 5 estrelas">
                    {[0, 1, 2, 3, 4].map((starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-4 h-4 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <blockquote className="text-sm sm:text-base text-slate-200 leading-relaxed">
                    "{item.quote}"
                  </blockquote>
                </div>

                <div className="pt-4 border-t border-slate-800/80 flex items-center gap-3.5">
                  {!hasFailed ? (
                    <img
                      src={item.avatar}
                      alt={`Foto de ${item.name}, proprietário da ${item.shop}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedAvatars((prev) => ({ ...prev, [item.name]: true }))
                      }
                      className="w-12 h-12 rounded-full object-cover border border-slate-700 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-[#2563EB]/20 border border-[#2563EB]/40 flex items-center justify-center text-sm font-bold text-[#60A5FA] shrink-0">
                      {item.initials}
                    </div>
                  )}

                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">{item.name}</p>
                    <p className="text-xs text-slate-400 truncate">
                      {item.shop} · {item.city}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
