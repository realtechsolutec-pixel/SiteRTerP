import { useState } from 'react';
import { Clock, MessageCircle, TrendingUp } from 'lucide-react';
import { WHATSAPP_LINKS } from '../data/rterpData';

export function RoiCalculatorSection() {
  const [messagesPerDay, setMessagesPerDay] = useState(45);
  const [averageTicket, setAverageTicket] = useState(180);

  // ~60% of incoming messages are repetitive queries ("já ficou pronto?", endereço, preços)
  // Average 1.5 min spent per manual reply across 26 working days/month
  const hoursSavedPerMonth = Math.round((messagesPerDay * 0.6 * 1.5 * 26) / 60);

  // Avoiding losing 2 clients per week (~8 clients/month) due to slow replies while at the bench
  const recoveredClientsPerMonth = 8;
  const extraMonthlyRevenue = recoveredClientsPerMonth * averageTicket;
  const planCost = 149.9;
  const roiMultiplier = Math.max(1, Math.round(extraMonthlyRevenue / planCost));

  const formatBRL = (value: number) =>
    value.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
      maximumFractionDigits: 0,
    });

  return (
    <section
      id="calculadora"
      className="py-16 sm:py-24 bg-[#0F172A]/60 border-y border-slate-800/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-sm font-semibold text-[#60A5FA] mb-2">
            Calculadora Interativa de Economia e Lucro
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Quanto você deixa na mesa hoje?
          </h2>
          <p className="mt-3 text-base text-slate-300">
            Arraste os controles abaixo para simular quanto tempo de bancada e faturamento mensal a
            sua loja recupera com a Atendente IA 24h do RTerp.
          </p>
        </div>

        <div className="bg-[#020617] border border-slate-800 rounded-2xl p-6 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Sliders Column */}
            <div className="lg:col-span-6 space-y-8">
              {/* Slider 1 */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="messages-slider"
                    className="text-sm sm:text-base font-semibold text-white"
                  >
                    Mensagens de clientes por dia no WhatsApp
                  </label>
                  <span className="font-mono text-xl sm:text-2xl font-bold text-[#60A5FA] tabular-nums shrink-0">
                    {messagesPerDay}/dia
                  </span>
                </div>
                <input
                  id="messages-slider"
                  type="range"
                  min={10}
                  max={150}
                  step={5}
                  value={messagesPerDay}
                  onChange={(e) => setMessagesPerDay(Number(e.target.value))}
                  className="rterp-slider"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 tabular-nums">
                  <span>10 msgs</span>
                  <span>80 msgs</span>
                  <span>150 msgs</span>
                </div>
              </div>

              {/* Slider 2 */}
              <div className="space-y-3">
                <div className="flex items-baseline justify-between gap-4">
                  <label
                    htmlFor="ticket-slider"
                    className="text-sm sm:text-base font-semibold text-white"
                  >
                    Ticket médio de um conserto ou venda
                  </label>
                  <span className="font-mono text-xl sm:text-2xl font-bold text-[#10B981] tabular-nums shrink-0">
                    {formatBRL(averageTicket)}
                  </span>
                </div>
                <input
                  id="ticket-slider"
                  type="range"
                  min={50}
                  max={500}
                  step={10}
                  value={averageTicket}
                  onChange={(e) => setAverageTicket(Number(e.target.value))}
                  className="rterp-slider"
                />
                <div className="flex justify-between text-xs font-mono text-slate-400 tabular-nums">
                  <span>R$ 50</span>
                  <span>R$ 250</span>
                  <span>R$ 500</span>
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed pt-2 border-t border-slate-800/80">
                Estimativa conservadora considerando perguntas repetitivas respondidas
                automaticamente e apenas 2 clientes por semana salvos da demora no atendimento.
              </p>
            </div>

            {/* Results Column */}
            <div className="lg:col-span-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl bg-[#0F172A] border border-slate-800 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
                    <Clock className="w-4 h-4 text-[#60A5FA] shrink-0" aria-hidden="true" />
                    <span>Tempo livre na bancada</span>
                  </div>
                  <p className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    {hoursSavedPerMonth}h
                  </p>
                  <p className="text-xs text-slate-400">
                    economizadas por mês sem parar para responder "já ficou pronto?"
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#0F172A] border border-[#10B981]/40 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#10B981]">
                    <TrendingUp className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Faturamento extra/mês</span>
                  </div>
                  <p className="font-mono text-3xl sm:text-4xl font-bold text-white tabular-nums">
                    {formatBRL(extraMonthlyRevenue)}
                  </p>
                  <p className="text-xs text-slate-400">
                    recuperados evitando perder só 2 orçamentos por semana
                  </p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#0F172A] border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-sm font-bold text-white">
                    O sistema se paga logo no 1º serviço fechado
                  </p>
                  <p className="text-xs text-slate-300 tabular-nums">
                    Retorno estimado de{' '}
                    <span className="font-semibold text-[#10B981]">{roiMultiplier}x</span> sobre o
                    Plano Completo (R$ 149,90/mês).
                  </p>
                </div>
                <a
                  href={WHATSAPP_LINKS.trial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Garantir 7 Dias Grátis</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
