import { useState } from 'react';
import { Check, Copy, Sparkles, Terminal, X } from 'lucide-react';
import { MASTER_LOCAL_FOLDER_PROMPT } from '../data/types';

interface MasterPromptModalProps {
  open: boolean;
  onClose: () => void;
}

export function MasterPromptModal({ open, onClose }: MasterPromptModalProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(MASTER_LOCAL_FOLDER_PROMPT);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-4 sm:p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-start justify-between gap-3 bg-zinc-50 dark:bg-zinc-950">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-violet-700 dark:text-violet-400">
              <Terminal className="w-4 h-4" />
              <span>Prompt Maestro para tus Carpetas Locales en Antigravity</span>
            </div>
            <h3 className="text-lg font-extrabold text-zinc-900 dark:text-zinc-50">
              Auditar, Terminar, Estructurar para Venta (3 Vías) y Subir a GitHub
            </h3>
            <p className="text-xs text-zinc-600 dark:text-zinc-400">
              Copia y pega este prompt en cualquier carpeta local abierta: revisará si falta código, lo completará, armará la estructura de venta y te pedirá el repo si aún no existe en GitHub.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-200/70 dark:hover:bg-zinc-800 cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5">
          <pre className="whitespace-pre-wrap font-mono text-xs sm:text-[13px] leading-relaxed rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 text-zinc-800 dark:text-zinc-200">
            {MASTER_LOCAL_FOLDER_PROMPT}
          </pre>
        </div>

        <div className="p-4 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Alineado a: Ads (Vibe Coding) + Taller/Skool + Venta Directa</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-xs font-bold transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400 dark:text-zinc-950" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Prompt Maestro Copiado' : 'Copiar Prompt Maestro'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
