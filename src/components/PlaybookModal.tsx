import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Copy,
  DollarSign,
  ExternalLink,
  Flame,
  GraduationCap,
  Heart,
  Megaphone,
  MonitorPlay,
  Sparkles,
  Target,
  Tv,
} from 'lucide-react';
import { BRAND_CONFIG, type PackInfo, type SalesPlaybook } from '../data/catalog';

interface PlaybookModalProps {
  item: SalesPlaybook | null;
  pack: PackInfo | null;
  inLiveQueue: boolean;
  onToggleQueue: (id: string) => void;
  onPrev?: () => void;
  onNext?: () => void;
  onClose: () => void;
}

export function PlaybookModal({
  item,
  pack,
  inLiveQueue,
  onToggleQueue,
  onPrev,
  onNext,
  onClose,
}: PlaybookModalProps) {
  const [viewMode, setViewMode] = useState<'desglose' | 'teleprompter'>('desglose');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!item) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item || !pack) return null;

  const via1Content = `Muestra «${item.name}» ya terminado en cámara y comenta la lógica general o enfoque de prompt con IA/Vibe Coding para retener vistas (Ads) — SIN regalar el código ni el paso a paso completo. Enfoque demo: ${item.giveForFree}`;
  const via2Skool = `${pack.skoolAngle} (Taller pago fijo de días/semanas o suscripción Skool con acceso privado para clonar).`;
  const via3Direct = item.chargeFor;

  const fullScript = [
    `=== GUIÓN DE LIVE (3 VÍAS · VIBE CODING): ${item.name} ===`,
    `Línea: ${pack.shortName} | Venta Directa ref.: ${item.priceLabel}`,
    item.demoUrl ? `Demo en vivo: ${item.demoUrl}` : '',
    ``,
    `1) GANCHO (0-15 s):`,
    item.liveHook,
    ``,
    `2) DE QUÉ TRATA (10 s):`,
    item.whatItIs,
    ``,
    `3) PROBLEMAS QUE RESUELVE:`,
    ...item.problems.map((p, i) => `   - ${i + 1}. ${p}`),
    ``,
    `4) TRANSFORMACIÓN EMOCIONAL:`,
    `   - ANTES: ${item.beforeFeeling}`,
    `   - DESPUÉS: ${item.afterFeeling}`,
    ``,
    `5) TUS 3 VÍAS DE MONETIZACIÓN:`,
    `   - VÍA 1 (Contenido / Ads · Vibe Coding): ${via1Content}`,
    `   - VÍA 2 (Taller / Comunidad Skool): ${via2Skool}`,
    `   - VÍA 3 (Venta Directa del Software): ${via3Direct}`,
    ``,
    `6) 3 ÁNGULOS DE VENTA:`,
    ...item.angles.map((a, i) => `   - Ángulo ${i + 1} (${a.label}): ${a.copy}`),
    ``,
    `7) CTA DE CIERRE:`,
    `${item.liveCta} (WhatsApp: ${BRAND_CONFIG.whatsappDisplay})`,
  ]
    .filter(Boolean)
    .join('\n');

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullScript);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col overflow-hidden"
      role="dialog"
      aria-modal="true"
    >
      {/* Full-Screen Top Command Bar */}
      <header className="shrink-0 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-3 sm:px-5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Menú principal</span>
          </button>

          {(onPrev || onNext) && (
            <div className="hidden sm:inline-flex items-center rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-950 p-0.5 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                disabled={!onPrev}
                className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
                title="Proyecto anterior (←)"
                aria-label="Proyecto anterior"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!onNext}
                className="p-1.5 rounded-lg text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 disabled:opacity-30 cursor-pointer"
                title="Proyecto siguiente (→)"
                aria-label="Proyecto siguiente"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

          <div className="min-w-0 flex items-center gap-2 flex-wrap">
            <h1 className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-zinc-50 truncate">
              {item.name}
            </h1>
            <span className="hidden md:inline-flex text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
              {pack.shortName}
            </span>
            <span className="text-xs font-mono font-extrabold text-emerald-700 dark:text-emerald-400">
              {item.priceLabel}
            </span>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-700 bg-zinc-100/80 dark:bg-zinc-950 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setViewMode('desglose')}
              className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'desglose'
                  ? 'bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-50 shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              Tablero 3 Vías
            </button>
            <button
              type="button"
              onClick={() => setViewMode('teleprompter')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                viewMode === 'teleprompter'
                  ? 'bg-rose-600 text-white shadow-xs'
                  : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
              }`}
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>Guión Live</span>
            </button>
          </div>

          {item.demoUrl && (
            <a
              href={item.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Demo</span>
            </a>
          )}

          <a
            href={item.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200"
            title="Abrir repositorio en GitHub"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="hidden xl:inline">Repo</span>
          </a>

          <button
            type="button"
            onClick={() => onToggleQueue(item.id)}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
              inLiveQueue
                ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300'
                : 'border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800'
            }`}
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{inLiveQueue ? 'En Live' : '+ Live'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copiado' : 'Copiar'}</span>
          </button>
        </div>
      </header>

      {/* Full-Screen Bento Content */}
      <div className="flex-1 overflow-y-auto lg:overflow-hidden p-3 sm:p-4 lg:p-4">
        {viewMode === 'desglose' ? (
          <div className="max-w-[1600px] mx-auto lg:h-full grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] gap-3">
            {/* ROW 1: Qué es + Nota Estado (5 cols) + Gancho 0-15s (7 cols) */}
            <section className="lg:col-span-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex flex-col justify-center gap-1.5 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Target className="w-3.5 h-3.5 text-zinc-700 dark:text-zinc-300" />
                  <span>De qué trata el proyecto</span>
                </div>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 truncate">
                  Vibe Coding · 3 Vías
                </span>
              </div>
              <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                {item.whatItIs}
              </p>
              {item.readinessWarning && (
                <div
                  className={`rounded-xl border px-2.5 py-1.5 text-[11px] leading-snug ${
                    item.readinessWarning.status === 'incompleto'
                      ? 'bg-rose-50 dark:bg-rose-950/30 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                      : item.readinessWarning.status === 'falta-pulir'
                        ? 'bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800 text-amber-900 dark:text-amber-200'
                        : item.readinessWarning.status === 'listo'
                          ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
                          : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200'
                  }`}
                >
                  <span className="font-extrabold inline-flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    {item.readinessWarning.label}:
                  </span>{' '}
                  {item.readinessWarning.missing} <strong>→ {item.readinessWarning.howToContinue}</strong>
                </div>
              )}
            </section>

            <section className="lg:col-span-7 rounded-2xl border border-amber-400/60 dark:border-amber-500/40 bg-amber-50/90 dark:bg-amber-500/10 p-3.5 flex flex-col justify-center gap-1.5 shadow-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                <Flame className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>Gancho de Apertura para el Live (0–15 s)</span>
              </div>
              <p className="text-base sm:text-lg font-bold text-zinc-900 dark:text-zinc-50 leading-snug italic">
                {item.liveHook}
              </p>
            </section>

            {/* ROW 2: Problemas (3 cols) + Estrategia 3 Vías (6 cols) + Transformación Emocional (3 cols) */}
            <section className="lg:col-span-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex flex-col justify-between gap-2 shadow-xs">
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>3 Problemas que Resuelve</span>
                </div>
                <ul className="space-y-2">
                  {item.problems.map((problem, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs text-zinc-800 dark:text-zinc-200 leading-snug"
                    >
                      <span className="shrink-0 w-4 h-4 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 font-mono text-[10px] font-bold flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-1 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>

            <section className="lg:col-span-6 rounded-2xl border border-emerald-500/40 bg-gradient-to-b from-emerald-50/60 to-white dark:from-emerald-500/10 dark:to-zinc-900 p-3.5 flex flex-col gap-2 shadow-xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Tus 3 Vías de Monetización (Vibe Coding · Skool · Software)</span>
                </div>
                <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-600 text-white shrink-0">
                  Vía 3: {item.priceLabel}
                </span>
              </div>

              <div className="flex-1 grid grid-rows-3 gap-2">
                <div className="rounded-xl border border-sky-200 dark:border-sky-900/60 bg-white dark:bg-zinc-950 px-3 py-2 flex flex-col justify-center gap-0.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-sky-700 dark:text-sky-400">
                    <Tv className="w-3.5 h-3.5" />
                    <span>Vía 1 · Escaparate Live & Ads (Muestras el resultado, NO regalas el código)</span>
                  </div>
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-snug">{via1Content}</p>
                </div>

                <div className="rounded-xl border border-violet-200 dark:border-violet-900/60 bg-white dark:bg-zinc-950 px-3 py-2 flex flex-col justify-center gap-0.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-violet-700 dark:text-violet-400">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Vía 2 · Taller Fijo / Comunidad Skool (Paso a paso + Acceso a clonar)</span>
                  </div>
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-snug">{via2Skool}</p>
                </div>

                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-zinc-950 px-3 py-2 flex flex-col justify-center gap-0.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                    <DollarSign className="w-3.5 h-3.5" />
                    <span>Vía 3 · Venta Directa del Software (Listo para Implementar)</span>
                  </div>
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-snug">{via3Direct}</p>
                </div>
              </div>
            </section>

            <section className="lg:col-span-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 flex flex-col gap-2 shadow-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                <Heart className="w-3.5 h-3.5" />
                <span>Transformación Emocional</span>
              </div>

              <div className="flex-1 grid grid-rows-2 gap-2">
                <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/70 dark:bg-rose-950/20 p-2.5 flex flex-col justify-center gap-0.5">
                  <div className="text-[10px] font-extrabold uppercase text-rose-700 dark:text-rose-400">
                    Antes (Dolor hoy)
                  </div>
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-snug">
                    {item.beforeFeeling}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/70 dark:bg-emerald-950/20 p-2.5 flex flex-col justify-center gap-0.5">
                  <div className="text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                    Después (Resultado)
                  </div>
                  <p className="text-xs text-zinc-800 dark:text-zinc-200 leading-snug">
                    {item.afterFeeling}
                  </p>
                </div>
              </div>
            </section>

            {/* ROW 3: 3 Ángulos de Venta (9 cols) + CTA Cierre (3 cols) */}
            <section className="lg:col-span-9 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-3.5 space-y-2 shadow-xs">
              <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                <Megaphone className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                <span>3 Ángulos de Venta para Rotar en Lives y Reels</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                {item.angles.map((angle, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-2.5 space-y-0.5"
                  >
                    <div className="text-xs font-extrabold text-amber-700 dark:text-amber-400">
                      Ángulo {idx + 1}: {angle.label}
                    </div>
                    <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug">
                      {angle.copy}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-3 rounded-2xl bg-zinc-900 dark:bg-zinc-800 text-white p-3.5 flex flex-col justify-between gap-2 shadow-xs">
              <div className="space-y-1">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                  CTA de Cierre (Skool / Compra)
                </div>
                <p className="text-xs font-semibold leading-snug">{item.liveCta}</p>
              </div>
              <div className="text-xs font-mono font-bold text-emerald-400 pt-1.5 border-t border-white/10">
                WA: {BRAND_CONFIG.whatsappDisplay}
              </div>
            </section>
          </div>
        ) : (
          /* FULL-SCREEN GUIÓN LIVE (TELEPROMPTER) — 5 bloques 3 Vías sin scroll */
          <div className="max-w-[1500px] mx-auto lg:h-full grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_1fr_auto] gap-3">
            {/* Step 1 */}
            <div className="lg:col-span-12 rounded-2xl border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-1">
                Paso 1 · Gancho de Apertura (0–15 s · Vía 1 Retención & Ads)
              </div>
              <p className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-snug">
                {item.liveHook}
              </p>
            </div>

            {/* Step 2 */}
            <div className="lg:col-span-4 rounded-2xl border-l-4 border-rose-500 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-center gap-2.5">
              <div className="text-xs font-extrabold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                Paso 2 · Agita el Dolor + Muestra la App Terminada (Sin regalar el paso a paso)
              </div>
              <ul className="space-y-2 text-sm sm:text-base font-semibold text-zinc-900 dark:text-zinc-100 list-disc pl-5">
                {item.problems.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>

            {/* Step 3 */}
            <div className="lg:col-span-4 rounded-2xl border-l-4 border-violet-500 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 flex flex-col justify-center gap-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                Paso 3 · Transformación (Antes → Después)
              </div>
              <p className="text-sm sm:text-base text-zinc-700 dark:text-zinc-300 leading-snug">
                <strong>Hoy sufren:</strong> {item.beforeFeeling}
              </p>
              <p className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-50 flex items-start gap-2 leading-snug">
                <ArrowRight className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>Después sienten:</strong> {item.afterFeeling}
                </span>
              </p>
            </div>

            {/* Step 4: Doble salida Vía 2 (Skool) + Vía 3 (Venta Directa) */}
            <div className="lg:col-span-4 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50/60 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/30 p-4 flex flex-col justify-center gap-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                Paso 4 · Doble Salida (Vía 2 Skool · Vía 3 Software)
              </div>
              <p className="text-sm text-zinc-900 dark:text-zinc-100 leading-snug">
                <strong>🎓 Vía 2 (Taller / Skool):</strong> {via2Skool}
              </p>
              <p className="text-sm font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                <strong>💰 Vía 3 (Software Listo · {item.priceLabel}):</strong> {via3Direct}
              </p>
            </div>

            {/* Step 5 */}
            <div className="lg:col-span-12 rounded-2xl bg-zinc-900 dark:bg-zinc-800 text-white p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-amber-400 mb-1">
                  Paso 5 · Llamado a la Acción (Taller Skool o Compra Directa)
                </div>
                <p className="text-lg sm:text-xl font-extrabold leading-snug">{item.liveCta}</p>
              </div>
              <div className="text-sm font-mono font-bold text-emerald-400 shrink-0">
                WhatsApp: {BRAND_CONFIG.whatsappDisplay}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
