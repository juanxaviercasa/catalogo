import { useState } from 'react';
import { Check, Copy, Mail, MessageCircle, ShoppingBag, Trash2, X } from 'lucide-react';
import { BRAND_CONFIG, formatPen, type ProductItem } from '../data/catalog';

interface SelectionDrawerProps {
  open: boolean;
  items: ProductItem[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function SelectionDrawer({ open, items, onClose, onRemove, onClear }: SelectionDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((acc, item) => acc + item.pricePen, 0);
  const bundleDiscount = items.length >= 3 ? Math.round(subtotal * 0.15) : 0;
  const total = subtotal - bundleDiscount;

  const summaryMessage = [
    `Hola ${BRAND_CONFIG.author}, armé esta selección de ${items.length} soluciones en tu catálogo (${BRAND_CONFIG.domain}):`,
    ``,
    ...items.map((item, idx) => `${idx + 1}. ${item.name} — ${item.priceLabel}`),
    ``,
    `Subtotal referencial: ${formatPen(subtotal)}`,
    bundleDiscount > 0 ? `Descuento sugerido por pack (15%): -${formatPen(bundleDiscount)}` : '',
    `Total referencial estimado: ${formatPen(total)}`,
    ``,
    `Quisiera coordinar la compra o una demostración rápida.`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = BRAND_CONFIG.whatsappNumber
    ? `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(summaryMessage)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(summaryMessage)}`;

  const mailtoHref = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    `Cotización de ${items.length} soluciones — Catálogo Cabello Salirrosas`,
  )}&body=${encodeURIComponent(summaryMessage)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(summaryMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm" onClick={onClose}>
      <aside
        className="w-full max-w-md bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 h-full flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-amber-500" />
            <div>
              <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-50">
                Mi Cotización ({items.length})
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Arma un paquete a medida para cotizar o presentar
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
              <ShoppingBag className="w-10 h-10 opacity-30" />
              <p className="text-sm font-medium">Aún no seleccionas ninguna aplicación</p>
              <p className="text-xs max-w-xs">
                Pulsa <strong>+ Cotizar</strong> en las apps que te interesen para armar un paquete personalizado con 15% de ahorro desde 3 soluciones.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/60 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{item.delivery}</div>
                  <div className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400 mt-1">
                    {item.priceLabel}
                  </div>
                </div>
                <button
                  onClick={() => onRemove(item.id)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                  aria-label={`Quitar ${item.name}`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-5 border-t border-zinc-200 dark:border-zinc-800 space-y-3 bg-zinc-50 dark:bg-zinc-950/80">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                <span>Subtotal referencial</span>
                <span className="font-mono">{formatPen(subtotal)}</span>
              </div>
              {bundleDiscount > 0 ? (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
                  <span>Ahorro Pack (3+ apps · 15%)</span>
                  <span className="font-mono">-{formatPen(bundleDiscount)}</span>
                </div>
              ) : (
                <div className="text-xs text-amber-600 dark:text-amber-400">
                  Agrega {3 - items.length} más para desbloquear 15% de descuento por paquete.
                </div>
              )}
              <div className="flex justify-between text-base font-bold text-zinc-900 dark:text-zinc-50 pt-1.5 border-t border-zinc-200 dark:border-zinc-800">
                <span>Total estimado</span>
                <span className="font-mono">{formatPen(total)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Enviar Cotización por WhatsApp</span>
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-zinc-900 dark:bg-amber-500 text-white dark:text-zinc-950 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Por Correo</span>
                </a>
                <button
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 text-xs font-semibold hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado' : 'Copiar Lista'}</span>
                </button>
              </div>
            </div>

            <button
              onClick={onClear}
              className="w-full text-center text-xs text-zinc-500 hover:text-rose-500 transition-colors pt-1 cursor-pointer"
            >
              Vaciar selección
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
