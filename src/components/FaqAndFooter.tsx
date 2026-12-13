import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { FAQ_ITEMS, NAV_LINKS, WHATSAPP_LINKS } from '../data/rterpData';

export function FaqAndFooter() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <>
      {/* FAQ Section */}
      <section
        id="duvidas"
        className="py-16 sm:py-24 bg-[#0F172A]/60 border-t border-slate-800/80"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-12 space-y-2">
            <p className="text-sm font-semibold text-[#60A5FA]">Perguntas Frequentes</p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
              Tire suas dúvidas antes de começar
            </h2>
          </div>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.question}
                  className="bg-[#020617] border border-slate-800 rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleIndex(idx)}
                    className="w-full px-5 py-4 sm:px-6 sm:py-5 flex items-center justify-between gap-4 text-left hover:bg-slate-900/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <span className="font-display text-sm sm:text-base font-bold text-white">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-150 ${
                        isOpen ? 'rotate-180 text-[#60A5FA]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 sm:px-6 sm:pb-5 pt-1 text-sm text-slate-300 leading-relaxed border-t border-slate-800/60">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dark Footer */}
      <footer className="bg-[#020617] border-t border-slate-800 py-10 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-3">
              <span className="font-display text-lg font-extrabold text-white">RTerp</span>
              <span className="text-xs text-slate-400">Assistência &amp; Comércio</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              RTerp — Gestão Inteligente para Assistências Técnicas. Todos os direitos reservados.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-400">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="text-xs sm:text-sm text-slate-300">
            <span>Comercial WhatsApp: </span>
            <a
              href={WHATSAPP_LINKS.general}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono font-semibold text-[#10B981] hover:underline tabular-nums whitespace-nowrap"
            >
              (74) 99984-4408
            </a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp CTA Button (bottom right, compact height within mobile cap) */}
      <a
        href={WHATSAPP_LINKS.trial}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Falar no WhatsApp e testar o RTerp por 7 dias grátis"
        className="fixed bottom-4 right-4 z-40 inline-flex items-center justify-center gap-2 h-12 w-12 sm:w-auto sm:px-4 rounded-full bg-[#10B981] hover:bg-[#059669] text-white font-semibold text-sm shadow-lg shadow-emerald-950/50 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline whitespace-nowrap">Falar no WhatsApp</span>
      </a>
    </>
  );
}
