import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { BRAND_CONFIG, formatPen, type PackInfo, type ProductItem } from '../data/catalog';

interface ReserveModalProps {
  product: ProductItem | null;
  pack: PackInfo | null;
  onClose: () => void;
}

const MODALITIES = [
  { id: 'acceso', label: 'Acceso / Licencia estándar', note: 'Uso inmediato según precio referencial' },
  { id: 'marca', label: 'Personalizado con mi marca', note: 'Dominio propio, logo y colores de tu negocio' },
  { id: 'pack', label: 'Cotizar dentro de un Pack', note: 'Mejor precio al combinar varias soluciones' },
];

export function ReserveModal({ product, pack, onClose }: ReserveModalProps) {
  const [modality, setModality] = useState('acceso');
  const [buyerName, setBuyerName] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  if (!product && !pack) return null;

  const title = product ? product.name : pack!.bundleName;
  const priceText = product ? product.priceLabel : `${formatPen(pack!.bundlePricePen)} (${pack!.bundleUnit})`;
  const painText = product ? product.pain : pack!.pain;
  const demoUrl = product?.demoUrl;
  const selectedModality = MODALITIES.find((m) => m.id === modality)?.label ?? '';

  const message = [
    `Hola ${BRAND_CONFIG.author}, estoy interesado(a) en reservar / adquirir desde tu catálogo (${BRAND_CONFIG.domain}):`,
    ``,
    `• Producto / Pack: ${title}`,
    `• Precio referencial: ${priceText}`,
    `• Modalidad: ${selectedModality}`,
    buyerName.trim() ? `• Mi nombre: ${buyerName.trim()}` : '',
    notes.trim() ? `• Comentario: ${notes.trim()}` : '',
    ``,
    `¿Me indicas los pasos para activar el acceso o agendar una demo?`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = BRAND_CONFIG.whatsappNumber
    ? `https://wa.me/${BRAND_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`
    : `https://api.whatsapp.com/send?text=${encodeURIComponent(message)}`;

  const mailtoHref = `mailto:${BRAND_CONFIG.email}?subject=${encodeURIComponent(
    `Reserva / Cotización: ${title}`,
  )}&body=${encodeURIComponent(message)}`;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 border-b border-zinc-200 dark:border-zinc-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Reserva / Compra Directa</span>
            </div>
            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 leading-snug">{title}</h3>
            <p className="text-sm font-mono font-semibold text-emerald-600 dark:text-emerald-400">
              {priceText} <span className="font-sans text-xs font-normal text-zinc-500">(referencial en soles PEN)</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
          <div className="rounded-xl bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800 p-3.5 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
            <span className="font-semibold text-zinc-900 dark:text-zinc-100">Problema que resuelve: </span>
            {painText}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Elige modalidad
            </label>
            <div className="grid grid-cols-1 gap-2">
              {MODALITIES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModality(m.id)}
                  className={`text-left px-3.5 py-2.5 rounded-xl border transition-all cursor-pointer ${
                    modality === m.id
                      ? 'border-amber-500 bg-amber-500/10 text-zinc-900 dark:text-zinc-50'
                      : 'border-zinc-200 dark:border-zinc-800 hover:border-zinc-300 dark:hover:border-zinc-700 text-zinc-700 dark:text-zinc-300'
                  }`}
                >
                  <div className="text-sm font-semibold">{m.label}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400">{m.note}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Tu nombre (opcional)
              </label>
              <input
                type="text"
                value={buyerName}
                onChange={(e) => setBuyerName(e.target.value)}
                placeholder="Ej. Carlos Mendoza"
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1">
                Objetivo o duda (opcional)
              </label>
              <input
                type="text"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ej. Para mi academia de mate"
                className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Enviar por WhatsApp</span>
            </a>
            <a
              href={mailtoHref}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-zinc-900 dark:bg-amber-500 hover:bg-zinc-800 dark:hover:bg-amber-400 text-white dark:text-zinc-950 text-sm font-semibold transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>Reservar por Correo</span>
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 font-medium cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Mensaje copiado al portapapeles' : 'Copiar resumen de reserva'}</span>
            </button>
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-semibold hover:underline"
              >
                <span>Probar demo en vivo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="flex items-center gap-2 text-[11px] text-zinc-500 dark:text-zinc-400 pt-2 border-t border-zinc-200 dark:border-zinc-800">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Atención directa con Juan Xavier Cabello · Pago seguro en Perú (Yape, Plin, transferencia o tarjeta).</span>
          </div>
        </div>
      </div>
    </div>
  );
}
