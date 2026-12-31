import { useState } from 'react';
import { Check, Copy, ExternalLink, MonitorPlay, Trash2, X } from 'lucide-react';
import { type SalesPlaybook } from '../data/catalog';

interface LiveQueueDrawerProps {
  open: boolean;
  items: SalesPlaybook[];
  onClose: () => void;
  onOpenPlaybook: (item: SalesPlaybook) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function LiveQueueDrawer({
  open,
  items,
  onClose,
  onOpenPlaybook,
  onRemove,
  onClear,
}: LiveQueueDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const escaleta = [
    `=== ESCALETA DE MI LIVE DE HOY (${items.length} OFERTAS) ===`,
    ``,
    ...items.flatMap((it, i) => [
      `--- BLOQUE ${i + 1}: ${it.name} (${it.priceLabel}) ---`,
      `• Gancho: ${it.liveHook}`,
      `• Gratis: ${it.giveForFree}`,
      `• Cobro: ${it.chargeFor}`,
      it.demoUrl ? `• Demo: ${it.demoUrl}` : '',
      `• CTA: ${it.liveCta}`,
      ``,
    ]),
  ]
    .filter(Boolean)
    .join('\n');

  async function handleCopyAll() {
    try {
      await navigator.clipboard.writeText(escaleta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm" onClick={onClose}>
      <aside
        className="w-full max-w-md bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <MonitorPlay className="w-5 h-5 text-rose-600" />
            <div>
              <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-50">
                Escaleta de Mi Live ({items.length})
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Ofertas que vas a presentar en tu transmisión de hoy
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"
            aria-label="Cerrar panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 dark:text-zinc-400 space-y-2 py-12">
              <MonitorPlay className="w-10 h-10 opacity-30" />
              <p className="text-sm font-semibold">Tu escaleta está vacía</p>
              <p className="text-xs max-w-xs">
                Marca <strong>+ Para el Live</strong> en 1 a 3 ofertas antes de encender cámara para tener tus ganchos, demos y cierres a la mano.
              </p>
            </div>
          ) : (
            items.map((item, idx) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase text-rose-600 dark:text-rose-400">
                      Bloque {idx + 1} · {item.priceLabel}
                    </span>
                    <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                      {item.name}
                    </h4>
                  </div>
                  <button
                    onClick={() => onRemove(item.id)}
                    className="p-1 rounded-lg text-zinc-400 hover:text-rose-600 hover:bg-rose-500/10 cursor-pointer"
                    aria-label={`Quitar ${item.name}`}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 italic line-clamp-2">
                  {item.liveHook}
                </p>
                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={() => {
                      onClose();
                      onOpenPlaybook(item);
                    }}
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-zinc-900 dark:bg-amber-500 text-white dark:text-zinc-950 text-xs font-bold cursor-pointer"
                  >
                    Abrir Guión
                  </button>
                  {item.demoUrl && (
                    <a
                      href={item.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    >
                      <span>Demo</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 space-y-2 bg-zinc-50 dark:bg-zinc-950">
            <button
              onClick={handleCopyAll}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400 dark:text-zinc-950" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Escaleta copiada al portapapeles' : 'Copiar Escaleta Completa del Live'}</span>
            </button>
            <button
              onClick={onClear}
              className="w-full text-center text-xs text-zinc-500 hover:text-rose-600 py-1 cursor-pointer"
            >
              Limpiar escaleta
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
