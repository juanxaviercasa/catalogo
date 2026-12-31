import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Code2,
  Copy,
  DollarSign,
  ExternalLink,
  Flame,
  Gift,
  Heart,
  Megaphone,
  MonitorPlay,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { BRAND_CONFIG, type PackInfo, type SalesPlaybook } from '../data/catalog';

interface PlaybookModalProps {
  item: SalesPlaybook | null;
  pack: PackInfo | null;
  inLiveQueue: boolean;
  onToggleQueue: (id: string) => void;
  onClose: () => void;
}

export function PlaybookModal({
  item,
  pack,
  inLiveQueue,
  onToggleQueue,
  onClose,
}: PlaybookModalProps) {
  const [viewMode, setViewMode] = useState<'desglose' | 'teleprompter'>('desglose');
  const [copied, setCopied] = useState(false);

  if (!item || !pack) return null;

  const fullScript = [
    `=== GUIÓN DE LIVE (ESTILO HORMOZI): ${item.name} ===`,
    `Línea: ${pack.shortName} | Modelo: ${item.hormoziModelLabel}`,
    `Precio ref. pago: ${item.priceLabel}`,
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
    `5) OFERTA ESTILO ALEX HORMOZI:`,
    `   - LO QUE DAS GRATIS: ${item.giveForFree}`,
    `   - DÓNDE COBRAS: ${item.chargeFor}`,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-3 sm:p-5"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-start justify-between gap-3 bg-zinc-50/80 dark:bg-zinc-950/60">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30">
                {pack.shortName}
              </span>
              <span className="font-semibold px-2.5 py-0.5 rounded-full bg-zinc-200/70 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                {item.hormoziModelLabel}
              </span>
              <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                {item.priceLabel}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 leading-tight">
              {item.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="inline-flex rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-0.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => setViewMode('desglose')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'desglose'
                    ? 'bg-zinc-900 dark:bg-amber-500 text-white dark:text-zinc-950'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Desglose
              </button>
              <button
                type="button"
                onClick={() => setViewMode('teleprompter')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  viewMode === 'teleprompter'
                    ? 'bg-rose-600 text-white'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                <MonitorPlay className="w-3.5 h-3.5" />
                <span>Guión Live</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
              aria-label="Cerrar playbook"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          {viewMode === 'desglose' ? (
            <div className="space-y-5">
              {/* 1. Qué es + Gancho */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <Target className="w-4 h-4 text-zinc-700 dark:text-zinc-300" />
                    <span>De qué trata el proyecto</span>
                  </div>
                  <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    {item.whatItIs}
                  </p>
                </div>

                <div className="rounded-2xl border border-amber-500/35 bg-amber-50/70 dark:bg-amber-500/10 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                    <span>Gancho para abrir el Live (0–15 s)</span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-50 leading-relaxed italic">
                    {item.liveHook}
                  </p>
                </div>
              </div>

              {/* 2. Estrategia Alex Hormozi: Gratis vs Cobras */}
              <div className="rounded-2xl border border-emerald-500/35 bg-gradient-to-br from-emerald-50/80 via-white to-white dark:from-emerald-500/10 dark:via-zinc-900 dark:to-zinc-900 p-4 sm:p-5 space-y-3">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                    <Sparkles className="w-4 h-4" />
                    <span>Estrategia de Venta Estilo Alex Hormozi</span>
                  </div>
                  <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-emerald-600 text-white">
                    Cobro objetivo: {item.priceLabel}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-white dark:bg-zinc-950 p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      <Gift className="w-4 h-4" />
                      <span>1. LO QUE DAS GRATIS (Destruye objeciones)</span>
                    </div>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {item.giveForFree}
                    </p>
                  </div>

                  <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-white dark:bg-zinc-950 p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-amber-700 dark:text-amber-400">
                      <DollarSign className="w-4 h-4" />
                      <span>2. DÓNDE COBRAS (Implementación / Valor)</span>
                    </div>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {item.chargeFor}
                    </p>
                  </div>
                </div>
              </div>

              {/* 3. Problemas concretos que resuelve */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/50 p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-700 dark:text-rose-400">
                  <AlertTriangle className="w-4 h-4" />
                  <span>3 Problemas / Dolores Concretos que Resuelve</span>
                </div>
                <ul className="space-y-2">
                  {item.problems.map((problem, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed"
                    >
                      <span className="shrink-0 w-5 h-5 rounded-full bg-rose-500/15 text-rose-700 dark:text-rose-300 font-mono text-xs font-bold flex items-center justify-center mt-0.5">
                        {idx + 1}
                      </span>
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. Transformación Emocional (Antes -> Después) */}
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 p-4 sm:p-5 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-violet-700 dark:text-violet-400">
                  <Heart className="w-4 h-4" />
                  <span>Transformación Emocional: Cómo se Siente la Persona</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
                  <div className="rounded-xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-4 space-y-1">
                    <div className="text-xs font-bold uppercase text-rose-700 dark:text-rose-400">
                      Antes (Estado de dolor)
                    </div>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {item.beforeFeeling}
                    </p>
                  </div>
                  <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/60 dark:bg-emerald-950/20 p-4 space-y-1">
                    <div className="text-xs font-bold uppercase text-emerald-700 dark:text-emerald-400">
                      Después (Estado soñado)
                    </div>
                    <p className="text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed">
                      {item.afterFeeling}
                    </p>
                  </div>
                </div>
              </div>

              {/* 5. 3 Ángulos de venta */}
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Megaphone className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>3 Ángulos Distintos para Venderlo en Lives y Reels</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {item.angles.map((angle, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-3.5 space-y-1.5"
                    >
                      <div className="text-xs font-bold text-amber-700 dark:text-amber-400">
                        Ángulo {idx + 1}: {angle.label}
                      </div>
                      <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                        {angle.copy}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. CTA exacto */}
              <div className="rounded-xl border border-zinc-900/15 dark:border-zinc-700 bg-zinc-900 dark:bg-zinc-950 text-zinc-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Cierre / CTA sugerido para el Live
                  </div>
                  <p className="text-sm font-medium leading-relaxed">{item.liveCta}</p>
                </div>
                <div className="text-xs font-mono text-emerald-400 shrink-0">
                  WA: {BRAND_CONFIG.whatsappDisplay}
                </div>
              </div>
            </div>
          ) : (
            /* TELEPROMPTER / MODO EN VIVO */
            <div className="space-y-5 max-w-2xl mx-auto py-2">
              <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 px-4 py-2.5 text-xs font-semibold text-rose-800 dark:text-rose-300 flex items-center justify-between">
                <span>MODO EN VIVO — Lee o improvisa siguiendo estos 5 bloques en orden</span>
                <span className="font-mono">{item.priceLabel}</span>
              </div>

              <div className="space-y-4">
                <div className="rounded-2xl border-l-4 border-amber-500 bg-amber-50/70 dark:bg-zinc-950 p-5 space-y-1.5">
                  <div className="text-xs font-extrabold uppercase text-amber-700 dark:text-amber-400">
                    Paso 1 · Abre con el Gancho (0–15 s)
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-50 leading-snug">
                    {item.liveHook}
                  </p>
                </div>

                <div className="rounded-2xl border-l-4 border-rose-500 bg-zinc-50 dark:bg-zinc-950 p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-rose-700 dark:text-rose-400">
                    Paso 2 · Agita el Dolor + Enseña la Demo en Pantalla
                  </div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400">{item.whatItIs}</p>
                  <ul className="space-y-1.5 text-base font-medium text-zinc-900 dark:text-zinc-100 list-disc pl-5">
                    {item.problems.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border-l-4 border-violet-500 bg-zinc-50 dark:bg-zinc-950 p-5 space-y-2">
                  <div className="text-xs font-extrabold uppercase text-violet-700 dark:text-violet-400">
                    Paso 3 · Pinta el Cambio Emocional (Antes → Después)
                  </div>
                  <p className="text-base text-zinc-700 dark:text-zinc-300">
                    <strong>Hoy se sienten:</strong> {item.beforeFeeling}
                  </p>
                  <p className="text-base font-semibold text-zinc-900 dark:text-zinc-50 flex items-start gap-2">
                    <ArrowRight className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <span>
                      <strong>Después de esto:</strong> {item.afterFeeling}
                    </span>
                  </p>
                </div>

                <div className="rounded-2xl border-l-4 border-emerald-500 bg-emerald-50/60 dark:bg-zinc-950 p-5 space-y-2.5">
                  <div className="text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                    Paso 4 · Jugada Alex Hormozi (Gratis → Implementación)
                  </div>
                  <p className="text-base text-zinc-900 dark:text-zinc-100">
                    <strong>🎁 Te doy GRATIS:</strong> {item.giveForFree}
                  </p>
                  <p className="text-base text-zinc-900 dark:text-zinc-100">
                    <strong>💰 Y si quieres que lo hagamos contigo / por ti:</strong> {item.chargeFor}
                  </p>
                </div>

                <div className="rounded-2xl border-l-4 border-zinc-900 dark:border-amber-400 bg-zinc-900 dark:bg-zinc-800 text-white p-5 space-y-1.5">
                  <div className="text-xs font-extrabold uppercase text-amber-400">
                    Paso 5 · Llamado a la Acción (CTA)
                  </div>
                  <p className="text-lg font-bold leading-snug">{item.liveCta}</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2">
            {item.demoUrl && (
              <a
                href={item.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Abrir Demo en Pantalla</span>
              </a>
            )}
            <a
              href={item.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-xs font-semibold text-zinc-700 dark:text-zinc-200 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Ver Repo GitHub</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onToggleQueue(item.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                inLiveQueue
                  ? 'bg-rose-500/15 border-rose-500 text-rose-700 dark:text-rose-300'
                  : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800'
              }`}
            >
              <MonitorPlay className="w-3.5 h-3.5" />
              <span>{inLiveQueue ? 'En mi Live de hoy' : 'Agregar a mi Live de hoy'}</span>
            </button>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-zinc-950" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Guión copiado' : 'Copiar Guión Completo'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
