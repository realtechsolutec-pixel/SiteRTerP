import { useEffect, useState } from 'react';
import {
  ArrowDown,
  CheckCircle2,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Wrench,
} from 'lucide-react';
import { DEMO_VIDEO_EMBED_URL, WHATSAPP_LINKS } from '../data/rterpData';

const DEMO_TIMELINE = [
  {
    second: 0,
    tag: '00:04 · Bancada ocupada',
    title: 'Técnico em solda BGA na placa',
    subtitle: 'Cliente manda mensagem no WhatsApp perguntando pela OS #1048.',
    chatRole: 'Cliente',
    chatText: '"Boa tarde! Meu Samsung A54 da OS #1048 já ficou pronto?"',
  },
  {
    second: 14,
    tag: '00:14 · Consulta em tempo real',
    title: 'IA consulta o banco do RTerp',
    subtitle: 'Verifica status da OS #1048, garantia de 90 dias e estoque de película.',
    chatRole: 'Atendente IA',
    chatText:
      '"Pronto para retirada! Troca de tela R$ 420,00. Temos película 3D em estoque por R$ 35,00."',
  },
  {
    second: 28,
    tag: '00:28 · Venda e agendamento',
    title: 'Retirada agendada + adicional fechado',
    subtitle: 'Técnico não parou o reparo e a loja ainda vendeu a película junto.',
    chatRole: 'RTerp Agenda',
    chatText: 'Horário reservado às 16h · Película 3D reservada na OS #1048.',
  },
];

export function HeroDemoSection() {
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (!isPlayingDemo) return;
    const timer = window.setInterval(() => {
      setElapsed((prev) => {
        if (prev >= 40) {
          setIsPlayingDemo(false);
          return 40;
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlayingDemo]);

  const activeStep =
    elapsed >= 28 ? DEMO_TIMELINE[2] : elapsed >= 14 ? DEMO_TIMELINE[1] : DEMO_TIMELINE[0];

  const handleTogglePlay = () => {
    if (elapsed >= 40) {
      setElapsed(0);
      setIsPlayingDemo(true);
      return;
    }
    setIsPlayingDemo((prev) => !prev);
  };

  const handleRestart = () => {
    setElapsed(0);
    setIsPlayingDemo(true);
  };

  return (
    <section id="demonstracao" className="pt-28 pb-16 sm:pt-32 sm:pb-24 bg-[#020617]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <p className="text-xs sm:text-sm font-medium text-[#60A5FA] tracking-wide">
              Assistência &amp; Comércio · Feito por técnico para quem vive a rotina de oficina
            </p>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-tight text-white leading-[1.12]">
              Pare de perder clientes no WhatsApp enquanto trabalha na bancada.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
              O único sistema completo para Assistências Técnicas e Oficinas com Atendente Virtual
              com Inteligência Artificial 24h integrada às suas Ordens de Serviço e Estoque.
              Funciona no Android, no Computador e até sem internet.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <a
                href={WHATSAPP_LINKS.trial}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-sm sm:text-base font-bold text-white bg-[#10B981] hover:bg-[#059669] rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 focus-visible:ring-offset-[#020617]"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Quero Testar 7 Dias Grátis no WhatsApp</span>
              </a>

              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm sm:text-base font-semibold text-slate-100 bg-[#0F172A] hover:bg-slate-800 border border-slate-700 rounded-xl transition-colors duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <span>Ver Planos e Preços</span>
                <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-slate-400">
              <span>Sem fidelidade</span>
              <span aria-hidden="true">·</span>
              <span>App Android + Web</span>
              <span aria-hidden="true">·</span>
              <span>Funciona Offline</span>
              <span aria-hidden="true">·</span>
              <span>Suporte direto no WhatsApp</span>
            </div>
          </div>

          {/* Video / Demo Player Column */}
          <div className="lg:col-span-6">
            <div className="bg-[#0F172A] border border-slate-800 rounded-2xl p-3 sm:p-4">
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-slate-950 border border-slate-800/80">
                {DEMO_VIDEO_EMBED_URL && isPlayingDemo ? (
                  <iframe
                    src={DEMO_VIDEO_EMBED_URL}
                    title="Demonstração RTerp em 40 segundos"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <>
                    {!imageError ? (
                      <img
                        src="/src/assets/images/hero_repair_workbench_1797095135361.jpg"
                        alt="Técnico de assistência técnica trabalhando na bancada com microscópio enquanto o RTerp atende no WhatsApp"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className={`w-full h-full object-cover transition-transform duration-500 ${
                          isPlayingDemo ? 'scale-[1.03] brightness-75' : 'brightness-90'
                        }`}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 to-[#020617] text-slate-400 gap-2 p-6 text-center">
                        <Wrench className="w-8 h-8 text-[#2563EB]" aria-hidden="true" />
                        <p className="text-sm font-medium text-slate-200">
                          Demonstração RTerp: Bancada + Atendente IA
                        </p>
                      </div>
                    )}

                    {/* Scrim for guaranteed 4.5:1 text legibility */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20" />
                  </>
                )}

                {/* Interactive Demo Overlay when not started yet or paused */}
                {!isPlayingDemo && elapsed === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      aria-label="Assistir demonstração de 40 segundos"
                      className="group flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg shadow-blue-950/50 transition-transform duration-150 hover:scale-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#2563EB]/50"
                    >
                      <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-white" aria-hidden="true" />
                    </button>
                    <p className="mt-4 text-xs font-mono text-slate-200 bg-slate-950/80 border border-slate-700/80 px-3 py-1 rounded-md tabular-nums">
                      00:40 · Demonstração interativa
                    </p>
                  </div>
                )}

                {/* Active Interactive Walkthrough Frame */}
                {!DEMO_VIDEO_EMBED_URL && (isPlayingDemo || elapsed > 0) && (
                  <div className="absolute inset-0 flex flex-col justify-between p-4 sm:p-5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-mono text-blue-300 bg-slate-950/85 border border-slate-700 px-2.5 py-1 rounded-md tabular-nums">
                        {activeStep.tag}
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleTogglePlay}
                          aria-label={isPlayingDemo ? 'Pausar demonstração' : 'Retomar demonstração'}
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/85 border border-slate-700 text-white hover:bg-slate-900 transition-colors"
                        >
                          {isPlayingDemo ? (
                            <Pause className="w-4 h-4" />
                          ) : (
                            <Play className="w-4 h-4 ml-0.5" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={handleRestart}
                          aria-label="Reiniciar demonstração"
                          className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-slate-950/85 border border-slate-700 text-white hover:bg-slate-900 transition-colors"
                        >
                          <RotateCcw className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <div className="bg-slate-950/90 border border-slate-700/90 rounded-xl p-3 sm:p-3.5 max-w-md">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs font-semibold text-[#10B981] flex items-center gap-1.5">
                            <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                            {activeStep.chatRole}
                          </span>
                          <span className="text-[11px] font-mono text-slate-400 tabular-nums">
                            {activeStep.title}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-white leading-snug">
                          {activeStep.chatText}
                        </p>
                      </div>

                      {/* Timeline Scrubber */}
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#2563EB] transition-all duration-300"
                            style={{ width: `${Math.min(100, (elapsed / 40) * 100)}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono text-slate-200 tabular-nums">
                          00:{String(elapsed).padStart(2, '0')} / 00:40
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
                <p className="text-xs sm:text-sm text-slate-300 leading-snug">
                  Assista em 40 segundos: cliente perguntando o status da OS e a IA respondendo
                  sozinha
                </p>
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  className="text-xs font-semibold text-[#60A5FA] hover:text-white transition-colors whitespace-nowrap shrink-0 text-left sm:text-right"
                >
                  {isPlayingDemo
                    ? 'Pausar prévia'
                    : elapsed > 0 && elapsed < 40
                    ? 'Continuar prévia'
                    : elapsed >= 40
                    ? 'Assistir novamente'
                    : 'Reproduzir prévia'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
