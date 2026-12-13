import { useState } from 'react';
import {
  Bot,
  CalendarCheck2,
  CheckCheck,
  DatabaseZap,
  MessageCircle,
  PackageSearch,
  QrCode,
  UserCheck,
} from 'lucide-react';
import { AI_CAPABILITIES, CHAT_SCENARIOS, WHATSAPP_LINKS } from '../data/rterpData';

const CAPABILITY_ICONS = [DatabaseZap, PackageSearch, CalendarCheck2, UserCheck];

export function AiAssistantSection() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(CHAT_SCENARIOS[0].id);

  const activeScenario =
    CHAT_SCENARIOS.find((scenario) => scenario.id === selectedScenarioId) ?? CHAT_SCENARIOS[0];

  return (
    <section id="atendente-ia" className="py-16 sm:py-24 bg-[#020617]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Explanation & 4 Superpowers */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <p className="text-sm font-semibold text-[#10B981]">
                Atendente Virtual IA 24h no WhatsApp
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
                Conecte o WhatsApp da sua loja pelo QR Code em menos de 1 minuto
              </h2>
              <p className="text-base text-slate-300 leading-relaxed">
                O lojista conecta o próprio número de WhatsApp da loja pelo QR Code dentro do app
                RTerp. A partir daí, a inteligência artificial lê suas Ordens de Serviço, preços de
                peças e agenda em tempo real para responder seus clientes dia e noite.
              </p>
            </div>

            <div className="flex items-start gap-4 p-4 rounded-xl bg-[#0F172A] border border-slate-800">
              <div className="w-10 h-10 rounded-lg bg-[#2563EB]/15 border border-[#2563EB]/30 flex items-center justify-center shrink-0 text-[#60A5FA]">
                <QrCode className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">
                  Sem trocar de chip nem depender de APIs complexas
                </h3>
                <p className="text-sm text-slate-300 mt-1">
                  Seu cliente continua falando no mesmo número que já conhece, e você acompanha tudo
                  pelo celular ou computador.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {AI_CAPABILITIES.map((capability, idx) => {
                const Icon = CAPABILITY_ICONS[idx % CAPABILITY_ICONS.length];
                return (
                  <div
                    key={capability.title}
                    className="p-5 rounded-xl bg-[#0F172A] border border-slate-800 space-y-2.5"
                  >
                    <div className="w-9 h-9 rounded-lg bg-[#2563EB]/15 text-[#60A5FA] flex items-center justify-center">
                      <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-base font-bold text-white">
                      {capability.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {capability.description}
                    </p>
                  </div>
                );
              })}
            </div>

            <div>
              <a
                href={WHATSAPP_LINKS.plan2}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Testar Atendente IA no meu WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive WhatsApp Chat Simulation */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2 bg-[#0F172A] p-1.5 rounded-xl border border-slate-800">
              {CHAT_SCENARIOS.map((scenario) => {
                const isActive = scenario.id === activeScenario.id;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => setSelectedScenarioId(scenario.id)}
                    className={`flex-1 min-w-[140px] px-3 py-2 text-xs font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap truncate ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                    }`}
                  >
                    {scenario.label}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#0F172A] border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              {/* WhatsApp Header */}
              <div className="bg-[#0B141A] border-b border-slate-800 px-4 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[#2563EB] flex items-center justify-center text-white shrink-0">
                    <Bot className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-white truncate">
                      Assistência Técnica · IA RTerp
                    </p>
                    <p className="text-xs text-[#10B981]">
                      Conectado via QR Code · Resposta automática 24h
                    </p>
                  </div>
                </div>
                <span className="text-[11px] font-mono text-slate-400 whitespace-nowrap shrink-0 tabular-nums">
                  OS + Estoque
                </span>
              </div>

              {/* Chat Canvas */}
              <div className="p-4 sm:p-5 space-y-3.5 bg-[#080F17] min-h-[380px] flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="text-center">
                    <span className="text-[11px] text-slate-400 font-medium">
                      Hoje · Simulação real de atendimento
                    </span>
                  </div>

                  {activeScenario.messages.map((msg) => {
                    const isClient = msg.sender === 'client';
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isClient ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                            isClient
                              ? 'bg-[#005C4B] text-white rounded-tr-sm'
                              : 'bg-[#1E293B] border border-slate-700/80 text-slate-100 rounded-tl-sm'
                          }`}
                        >
                          <p>{msg.text}</p>
                          <div className="mt-1 flex items-center justify-end gap-1 text-[11px] text-slate-300/80 font-mono tabular-nums">
                            <span>{msg.time}</span>
                            {isClient && (
                              <CheckCheck
                                className="w-3.5 h-3.5 text-sky-400 shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Mock Input Bar */}
                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-3 text-xs text-slate-400">
                  <span>Integração direta com banco de OS e estoque da loja</span>
                  <span className="font-mono text-[#10B981] tabular-nums shrink-0">
                    ~2s resposta
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
