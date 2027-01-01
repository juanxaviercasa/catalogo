import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Flame,
  Monitor,
  Radio,
  ShieldAlert,
  Sparkles,
  Target,
} from 'lucide-react';
import type { LiveClassBreakdown, LiveMinuteBlock } from '../data/live-breakdowns';

interface LiveBreakdownModalProps {
  item: LiveClassBreakdown | null;
  isDone: boolean;
  onToggleDone: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}

const PHASE_STYLES: Record<
  LiveMinuteBlock['phase'],
  { card: string; badge: string; label: string }
> = {
  hook: {
    card: 'border-amber-300 dark:border-amber-500/40 bg-amber-50/60 dark:bg-amber-950/15',
    badge: 'bg-amber-500 text-zinc-950',
    label: 'Gancho & Retención',
  },
  problem: {
    card: 'border-rose-300 dark:border-rose-500/40 bg-rose-50/50 dark:bg-rose-950/15',
    badge: 'bg-rose-600 text-white',
    label: 'Dolor & Error Común',
  },
  teach: {
    card: 'border-sky-300 dark:border-sky-500/40 bg-sky-50/60 dark:bg-sky-950/15',
    badge: 'bg-sky-600 text-white',
    label: 'Enseñanza Real (Ads)',
  },
  demo: {
    card: 'border-violet-300 dark:border-violet-500/40 bg-violet-50/60 dark:bg-violet-950/15',
    badge: 'bg-violet-600 text-white',
    label: 'Antes/Después & Puente',
  },
  close: {
    card: 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/60 dark:bg-emerald-950/15',
    badge: 'bg-emerald-600 text-white',
    label: 'Cierre + Canales + Q&A',
  },
};

export function LiveBreakdownModal({
  item,
  isDone,
  onToggleDone,
  onPrev,
  onNext,
  onClose,
}: LiveBreakdownModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  function handleCopyOutline() {
    if (!item) return;
    const text = [
      `🔴 ${item.date} · ${item.slotLabel} (${item.time} · ${item.duration})`,
      `TITULAR: ${item.headline}`,
      `OBJETIVO EDUCATIVO (ADS): ${item.adsValueObjective}`,
      `MOSTRAR EN PANTALLA: ${item.screenAssets.join(' | ')}`,
      `GANCHO: ${item.openingHook}`,
      '',
      ...item.timeline.flatMap((block) => [
        `[${block.range}] ${block.title}`,
        `  • Pantalla: ${block.whatToShow}`,
        ...block.talkingPoints.map((p) => `  - ${p}`),
        '',
      ]),
      `FRENTE 3 (SOFTWARE DIRECTO): ${item.directSoftwareOffer}`,
    ].join('\n');
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  return (
    <div className="fixed inset-0 z-50 bg-zinc-50 dark:bg-zinc-950 flex flex-col">
      {/* Sticky Top Control Bar */}
      <header className="shrink-0 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-xs font-extrabold hover:opacity-90 cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Volver al Calendario</span>
          </button>

          <div className="flex items-center gap-1.5 flex-wrap min-w-0">
            <span className="inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-100 dark:bg-rose-500/20 text-rose-800 dark:text-rose-300">
              <Radio className="w-3 h-3" />
              {item.date} · {item.slotLabel}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
              <Clock className="w-3 h-3" />
              {item.time} ({item.duration})
            </span>
            <span className="hidden sm:inline-flex text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-900 dark:text-amber-300">
              {item.phaseTag} → {item.targetWorkshop}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleDone}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              isDone
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white dark:bg-zinc-900 border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-emerald-500'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{isDone ? 'Live Completado' : 'Marcar Realizado'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopyOutline}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-extrabold cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Escaleta copiada' : 'Copiar Escaleta'}</span>
          </button>

          <div className="flex items-center gap-1 border-l border-zinc-200 dark:border-zinc-800 pl-2">
            <button
              type="button"
              disabled={!onPrev}
              onClick={onPrev}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-35 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer disabled:cursor-not-allowed"
              title="Live anterior (←)"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              disabled={!onNext}
              onClick={onNext}
              className="p-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 disabled:opacity-35 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer disabled:cursor-not-allowed"
              title="Siguiente Live (→)"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-5">
        <div className="max-w-6xl mx-auto space-y-5">
          {/* Headline & Context Strip */}
          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4 shadow-xs">
            <div className="space-y-1.5">
              <div className="text-[11px] font-extrabold uppercase tracking-wide text-amber-700 dark:text-amber-400 flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5" />
                <span>Titular SEO para YouTube / Facebook / TikTok Live</span>
              </div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-snug">
                {item.headline}
              </h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/20 border border-sky-200 dark:border-sky-900/50 p-3.5 space-y-1">
                <div className="font-extrabold text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" />
                  <span>Valor Educativo Real (Motor de Ads)</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{item.adsValueObjective}</p>
              </div>

              <div className="rounded-xl bg-violet-50/70 dark:bg-violet-950/20 border border-violet-200 dark:border-violet-900/50 p-3.5 space-y-1">
                <div className="font-extrabold text-violet-800 dark:text-violet-300 flex items-center gap-1.5">
                  <Monitor className="w-3.5 h-3.5" />
                  <span>Qué Tener Abierto en Pantalla</span>
                </div>
                <ul className="space-y-1 text-zinc-700 dark:text-zinc-300">
                  {item.screenAssets.map((a, idx) => (
                    <li key={idx}>• {a}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900/50 p-3.5 space-y-1">
                <div className="font-extrabold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>Regla de Protección del Código</span>
                </div>
                <p className="text-zinc-700 dark:text-zinc-300 leading-relaxed">{item.protectRule}</p>
              </div>
            </div>
          </section>

          {/* Minute-by-Minute 50-55 min Breakdown */}
          <section className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm sm:text-base font-extrabold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>Desglose Ordenado Minuto a Minuto ({item.duration})</span>
              </h2>
              <span className="text-[11px] text-zinc-500 dark:text-zinc-400">
                Usa flechas ← / → para cambiar de transmisión
              </span>
            </div>

            <div className="space-y-3">
              {item.timeline.map((block) => {
                const st = PHASE_STYLES[block.phase];
                return (
                  <article key={block.range} className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${st.card}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold ${st.badge}`}>
                          {block.range}
                        </span>
                        <h3 className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-zinc-50">
                          {block.title}
                        </h3>
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">
                        {st.label}
                      </span>
                    </div>

                    <div className="rounded-xl bg-white/80 dark:bg-zinc-950/60 border border-zinc-200/80 dark:border-zinc-800 px-3.5 py-2.5 text-xs text-zinc-800 dark:text-zinc-200 flex items-start gap-2">
                      <Monitor className="w-4 h-4 text-violet-600 shrink-0 mt-0.5" />
                      <span>
                        <strong>En pantalla:</strong> {block.whatToShow}
                      </span>
                    </div>

                    <ul className="space-y-1.5 text-xs sm:text-[13px] text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {block.talkingPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
