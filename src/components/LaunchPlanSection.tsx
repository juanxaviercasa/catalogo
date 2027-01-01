import { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Coffee,
  Copy,
  CreditCard,
  DollarSign,
  ExternalLink,
  Flame,
  Globe,
  HelpCircle,
  MessageSquare,
  Mic,
  Radio,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  PlayCircle,
} from 'lucide-react';
import {
  DAILY_LIVE_LOOP,
  DIFFERENTIATORS,
  INTENSIVE_SYLLABI,
  LAUNCH_CALENDAR,
  LAUNCH_META,
  LIVE_CLASS_PHASES,
  LIVE_OBJECTIONS,
  MENTORSHIP_TIERS,
  PEDAGOGICAL_TIMELINE,
  POINT_A_TO_B,
  PRICING_ROWS,
  TIMEZONES,
  type IntensiveSyllabus,
  type LiveObjection,
} from '../data/launch-plan';
import { LIVE_BREAKDOWNS } from '../data/live-breakdowns';
import { LiveBreakdownModal } from './LiveBreakdownModal';

type LaunchTab =
  | 'resumen'
  | 'guion-live'
  | 'calendario'
  | 'silabo'
  | 'mentoria'
  | 'objeciones';

const TABS: { id: LaunchTab; label: string; icon: typeof Flame }[] = [
  { id: 'resumen', label: 'Precios, Horario y Canales', icon: DollarSign },
  { id: 'guion-live', label: 'Guión de Clase en Vivo', icon: Mic },
  { id: 'calendario', label: 'Calendario 1–9 Ene', icon: CalendarDays },
  { id: 'silabo', label: 'Sílabo 3 Intensivos', icon: BookOpen },
  { id: 'mentoria', label: 'Mentoría & Skool', icon: Award },
  { id: 'objeciones', label: 'Objeciones en Vivo (10)', icon: HelpCircle },
];

const BLOCK_STYLES = {
  work: 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900',
  break: 'border-amber-300 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/20',
  qa: 'border-sky-300 dark:border-sky-500/40 bg-sky-50/70 dark:bg-sky-950/20',
  close: 'border-emerald-300 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/20',
};

const BLOCK_BADGE = {
  work: 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950',
  break: 'bg-amber-500 text-zinc-950',
  qa: 'bg-sky-600 text-white',
  close: 'bg-emerald-600 text-white',
};

const SYLLABUS_ACCENT: Record<IntensiveSyllabus['accent'], string> = {
  blue: 'bg-blue-600 text-white border-blue-600',
  violet: 'bg-violet-600 text-white border-violet-600',
  emerald: 'bg-emerald-600 text-white border-emerald-600',
};

export function LaunchPlanSection() {
  const [activeTab, setActiveTab] = useState<LaunchTab>('resumen');
  const [activeSyllabus, setActiveSyllabus] = useState<IntensiveSyllabus['id']>('taller1');
  const [activeLiveKey, setActiveLiveKey] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [objectionFilter, setObjectionFilter] = useState<'all' | LiveObjection['category']>('all');
  const [objectionSearch, setObjectionSearch] = useState('');

  // Canales de pago editables y persistidos en el navegador de Juan
  const [yapeNumber, setYapeNumber] = useState(() => {
    try {
      return localStorage.getItem('jx_yape_number') || LAUNCH_META.yapeNumber;
    } catch {
      return LAUNCH_META.yapeNumber;
    }
  });
  const [bcpAccount, setBcpAccount] = useState(() => {
    try {
      return localStorage.getItem('jx_bcp_account') || '';
    } catch {
      return '';
    }
  });
  const [completedLives, setCompletedLives] = useState<Record<string, boolean>>(() => {
    try {
      const raw = localStorage.getItem('jx_launch_checklist_jan2027');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('jx_yape_number', yapeNumber);
    } catch {
      // ignore storage quota errors
    }
  }, [yapeNumber]);

  useEffect(() => {
    try {
      localStorage.setItem('jx_bcp_account', bcpAccount);
    } catch {
      // ignore storage quota errors
    }
  }, [bcpAccount]);

  useEffect(() => {
    try {
      localStorage.setItem('jx_launch_checklist_jan2027', JSON.stringify(completedLives));
    } catch {
      // ignore storage quota errors
    }
  }, [completedLives]);

  function copyText(id: string, text: string) {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200);
  }

  function toggleCompleted(key: string) {
    setCompletedLives((prev) => ({ ...prev, [key]: !prev[key] }));
  }

  const filteredObjections = useMemo(() => {
    const q = objectionSearch.trim().toLowerCase();
    return LIVE_OBJECTIONS.filter((item) => {
      if (objectionFilter !== 'all' && item.category !== objectionFilter) return false;
      if (q && !`${item.question} ${item.answer}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [objectionFilter, objectionSearch]);

  const currentSyllabus =
    INTENSIVE_SYLLABI.find((s) => s.id === activeSyllabus) ?? INTENSIVE_SYLLABI[0];

  const onScreenBannerText = `🔥 TALLER INTENSIVO DOCENTE (3:00–6:00 PM + Q&A)
💵 Precio En Vivo: $29 USD (Regular $39 USD · Ahorras $10 USD)
🇵🇪 Perú (Yape/Plin): S/ 100 en vivo (Regular S/ 135)
💳 Yape / BCP a nombre de ${LAUNCH_META.accountHolder}: ${yapeNumber || '[Coloca tu número de Yape aquí]'}${bcpAccount ? ` | BCP: ${bcpAccount}` : ''}
📲 Envía tu captura al WhatsApp: ${LAUNCH_META.whatsappNumber} (${LAUNCH_META.whatsappLink})`;

  const totalChecklistCount = LAUNCH_CALENDAR.length * 3;
  const doneChecklistCount = Object.values(completedLives).filter(Boolean).length;

  const liveBreakdownKeys = useMemo(() => Object.keys(LIVE_BREAKDOWNS), []);
  const activeLiveItem = activeLiveKey ? LIVE_BREAKDOWNS[activeLiveKey] ?? null : null;
  const activeLiveIdx = activeLiveKey ? liveBreakdownKeys.indexOf(activeLiveKey) : -1;
  const handlePrevLive =
    activeLiveIdx > 0 ? () => setActiveLiveKey(liveBreakdownKeys[activeLiveIdx - 1]) : undefined;
  const handleNextLive =
    activeLiveIdx >= 0 && activeLiveIdx < liveBreakdownKeys.length - 1
      ? () => setActiveLiveKey(liveBreakdownKeys[activeLiveIdx + 1])
      : undefined;

  return (
    <div className="space-y-6">
      {/* Top Launch Banner */}
      <section className="rounded-2xl border border-amber-300 dark:border-amber-500/35 bg-gradient-to-br from-amber-50 via-white to-orange-50/60 dark:from-amber-950/30 dark:via-zinc-900 dark:to-zinc-900 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-amber-500 text-zinc-950">
              <Rocket className="w-3.5 h-3.5" />
              <span>LANZAMIENTO ENERO 2027 · SALA DE CONTROL EN VIVO</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-50">
              {LAUNCH_META.title}
            </h2>
            <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 max-w-3xl">
              {LAUNCH_META.targetAudience}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 shrink-0">
            <div className="rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-center">
              <div className="text-base font-extrabold font-mono text-emerald-700 dark:text-emerald-400">$29 / $39</div>
              <div className="text-[10px] font-semibold text-zinc-500">En Vivo / Regular</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-center">
              <div className="text-base font-extrabold font-mono text-amber-700 dark:text-amber-400">S/ 100 / 135</div>
              <div className="text-[10px] font-semibold text-zinc-500">Perú (Yape/Plin)</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-center">
              <div className="text-base font-extrabold font-mono text-violet-700 dark:text-violet-400">$79 / S/ 250</div>
              <div className="text-[10px] font-semibold text-zinc-500">Combo (Día 4+)</div>
            </div>
            <div className="rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 px-3 py-2 text-center">
              <div className="text-base font-extrabold font-mono text-sky-700 dark:text-sky-400">3 – 7 PM</div>
              <div className="text-[10px] font-semibold text-zinc-500">7, 8 y 9 Ene (PE)</div>
            </div>
          </div>
        </div>

        {/* Sub-Tabs Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar pt-1 border-t border-amber-200/70 dark:border-zinc-800">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  active
                    ? 'bg-zinc-900 dark:bg-amber-500 text-white dark:text-zinc-950 border-zinc-900 dark:border-amber-500 shadow-xs'
                    : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: PRECIOS, HORARIO Y CANALES */}
      {activeTab === 'resumen' && (
        <div className="space-y-6">
          {/* Separated Payment Channels Card */}
          <section className="rounded-2xl border-2 border-emerald-300 dark:border-emerald-500/40 bg-white dark:bg-zinc-900 p-5 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase text-emerald-700 dark:text-emerald-400">
                  <CreditCard className="w-4 h-4" />
                  <span>Canales Separados en Pantalla (Pago vs. Captura WhatsApp)</span>
                </div>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5">
                  Guarda tu número de Yape/BCP aquí (se guarda en tu navegador) y copia el texto listo para mostrar en pantalla durante el Live.
                </p>
              </div>
              <button
                type="button"
                onClick={() => copyText('banner-pago', onScreenBannerText)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                {copiedId === 'banner-pago' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedId === 'banner-pago' ? 'Banner copiado' : 'Copiar Banner para Pantalla'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-4 space-y-3">
                <div className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100">
                  1. Canal SOLO para recibir el pago (Titular: {LAUNCH_META.accountHolder})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-500 mb-1">Número Yape / Plin</label>
                    <input
                      type="text"
                      value={yapeNumber}
                      onChange={(e) => setYapeNumber(e.target.value)}
                      placeholder="Ej. 9XX XXX XXX"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-zinc-500 mb-1">Cuenta BCP / CCI (opcional)</label>
                    <input
                      type="text"
                      value={bcpAccount}
                      onChange={(e) => setBcpAccount(e.target.value)}
                      placeholder="Ej. 191-XXXXXXX-0-XX"
                      className="w-full px-3 py-2 text-xs font-mono rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 p-4 space-y-2.5">
                <div className="text-xs font-extrabold text-emerald-900 dark:text-emerald-300">
                  2. Canal EXCLUSIVO para capturas y bio de redes sociales
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-base font-extrabold font-mono text-zinc-900 dark:text-zinc-50">
                      {LAUNCH_META.whatsappNumber}
                    </div>
                    <div className="text-[11px] text-zinc-600 dark:text-zinc-400">
                      Link directo para fijar en perfil (TikTok / YouTube / Facebook)
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => copyText('wa-link', LAUNCH_META.whatsappLink)}
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 text-xs font-bold hover:border-emerald-500 cursor-pointer"
                    >
                      {copiedId === 'wa-link' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === 'wa-link' ? 'Copiado' : 'Copiar link'}</span>
                    </button>
                    <a
                      href={LAUNCH_META.whatsappLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500"
                    >
                      <span>Abrir</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Master Pricing Table */}
          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-emerald-600" />
                  <span>Tabla Oficial de Precios (Global USD + Referencia Perú)</span>
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{LAUNCH_META.fxNote}</p>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-100 dark:bg-amber-500/15 text-amber-900 dark:text-amber-300">
                Habla siempre en USD · Soles solo si preguntan desde Perú
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400">
                    <th className="py-2.5 pr-3 font-bold">Oferta</th>
                    <th className="py-2.5 px-3 font-bold">Regular</th>
                    <th className="py-2.5 px-3 font-bold">En Vivo / Beneficio</th>
                    <th className="py-2.5 pl-3 font-bold">Perú (Yape/Plin)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {PRICING_ROWS.map((row) => (
                    <tr
                      key={row.id}
                      className={row.highlight ? 'bg-amber-50/40 dark:bg-amber-500/5' : ''}
                    >
                      <td className="py-3 pr-3">
                        <div className="font-bold text-zinc-900 dark:text-zinc-100">{row.offer}</div>
                        <div className="text-[11px] text-zinc-500 dark:text-zinc-400">{row.savingsNote}</div>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-zinc-600 dark:text-zinc-300 whitespace-nowrap">
                        {row.regularUsd}
                      </td>
                      <td className="py-3 px-3 font-mono font-extrabold text-emerald-700 dark:text-emerald-400 whitespace-nowrap">
                        {row.promoUsd}
                      </td>
                      <td className="py-3 pl-3 font-mono font-bold text-zinc-800 dark:text-zinc-200 whitespace-nowrap">
                        {row.peruRef}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Pedagogical Schedule 3 PM - 7 PM + Timezones */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <section className="lg:col-span-7 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-600" />
                  <span>Estructura Pedagógica (3:00 PM – 7:00 PM Perú)</span>
                </h3>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-sky-100 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300">
                  Jue 7 · Vie 8 · Sáb 9 Ene
                </span>
              </div>

              <div className="space-y-2">
                {PEDAGOGICAL_TIMELINE.map((b) => (
                  <div key={b.time} className={`rounded-xl border p-3 ${BLOCK_STYLES[b.type]}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-[11px] font-mono font-extrabold px-2 py-0.5 rounded-md ${BLOCK_BADGE[b.type]}`}>
                          {b.time}
                        </span>
                        <span className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100 flex items-center gap-1">
                          {b.type === 'break' && <Coffee className="w-3.5 h-3.5 text-amber-600" />}
                          {b.label}
                        </span>
                      </div>
                      <span className="text-[11px] font-mono font-bold text-zinc-500">{b.duration}</span>
                    </div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-300 mt-1.5 leading-relaxed">{b.purpose}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <Globe className="w-4 h-4 text-violet-600" />
                  <span>Equivalencia Internacional</span>
                </h3>
                <div className="space-y-2">
                  {TIMEZONES.map((tz) => (
                    <div
                      key={tz.region}
                      className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between gap-2 font-bold">
                        <span className="text-zinc-900 dark:text-zinc-100">{tz.region}</span>
                        <span className="font-mono text-violet-700 dark:text-violet-400 shrink-0">
                          {tz.workshopTime} ({tz.fullEnd})
                        </span>
                      </div>
                      <p className="text-zinc-600 dark:text-zinc-400">{tz.benefit}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-rose-200 dark:border-rose-900/50 bg-rose-50/60 dark:bg-rose-950/20 p-4 space-y-2">
                <div className="text-xs font-extrabold text-rose-800 dark:text-rose-300 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Política de Grabaciones (7 Días Exactos)</span>
                </div>
                <p className="text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {LAUNCH_META.recordingsPolicy} Destruye la objeción de horario, obliga a ejecutar esa misma semana y protege el contenido que luego inaugurará tu comunidad <strong>Skool</strong>.
                </p>
              </div>
            </section>
          </div>

          {/* Differentiators + Punto A -> Punto B */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" />
                <span>¿Por qué este Intensivo de $29 USD se Siente de S/ 1,000–3,000?</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {DIFFERENTIATORS.map((d) => (
                  <div
                    key={d.title}
                    className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 p-3.5 space-y-1"
                  >
                    <div className="text-xs font-extrabold text-zinc-900 dark:text-zinc-100">{d.title}</div>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">{d.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 space-y-3">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <Target className="w-4 h-4 text-rose-600" />
                <span>Corazón Emocional de Ventas (Punto A → Punto B)</span>
              </h3>
              <div className="space-y-2">
                {POINT_A_TO_B.map((pair, idx) => (
                  <div key={idx} className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                    <div className="rounded-lg bg-rose-50/70 dark:bg-rose-950/20 border border-rose-200/80 dark:border-rose-900/50 p-2.5 text-zinc-800 dark:text-zinc-200">
                      <span className="font-extrabold text-rose-700 dark:text-rose-400">Antes: </span>
                      {pair.before}
                    </div>
                    <div className="rounded-lg bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/50 p-2.5 text-zinc-800 dark:text-zinc-200">
                      <span className="font-extrabold text-emerald-700 dark:text-emerald-400">Después: </span>
                      {pair.after}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      )}

      {/* TAB 2: GUIÓN DE CLASE EN VIVO (50-55 MIN) */}
      {activeTab === 'guion-live' && (
        <div className="space-y-6">
          {/* 3 Daily Fixed Live Loops */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DAILY_LIVE_LOOP.map((loop) => (
              <div
                key={loop.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-zinc-900 dark:text-zinc-50">
                    <Radio className="w-3.5 h-3.5 text-rose-600" />
                    {loop.slot}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-zinc-500">{loop.duration}</span>
                </div>
                <div className="text-xs font-bold text-amber-700 dark:text-amber-400">{loop.time}</div>
                <p className="text-xs text-zinc-600 dark:text-zinc-300 leading-relaxed">{loop.axis}</p>
                <div className="rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-2.5 text-[11px]">
                  <div className="font-extrabold text-zinc-700 dark:text-zinc-200 mb-1">
                    Deriva a: {loop.targetWorkshop}
                  </div>
                  <div className="text-zinc-500 dark:text-zinc-400">
                    <strong>Frente 3:</strong> {loop.directSoftware.join(' · ')}
                  </div>
                </div>
              </div>
            ))}
          </section>

          {/* 4-Phase Copywriting & Time Control */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base sm:text-lg font-extrabold flex items-center gap-2">
                  <Mic className="w-4 h-4 text-rose-600" />
                  <span>Estructura y Copywriting de cada Clase en Vivo (50–55 min)</span>
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">
                  Controla tu tiempo bloque a bloque para enseñar con valor real (Ads), proteger tu código y cerrar en vivo sin extenderte de más.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {LIVE_CLASS_PHASES.map((phase) => (
                <article
                  key={phase.id}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 flex flex-col justify-between gap-4 shadow-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-zinc-900 dark:bg-amber-500 text-white dark:text-zinc-950 font-mono text-xs font-extrabold">
                        {phase.minutes}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(phase.id, phase.teleprompter)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-[11px] font-bold hover:border-amber-500 cursor-pointer"
                      >
                        {copiedId === phase.id ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                        <span>{copiedId === phase.id ? 'Guión copiado' : 'Copiar guión'}</span>
                      </button>
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-extrabold text-zinc-900 dark:text-zinc-50">
                        {phase.title}
                      </h4>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1">{phase.goal}</p>
                    </div>

                    <ul className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                      {phase.checklist.map((c, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-xl bg-amber-50/80 dark:bg-amber-500/10 border border-amber-200 dark:border-amber-500/30 p-3.5 text-xs italic text-zinc-800 dark:text-zinc-200 leading-relaxed">
                    <div className="not-italic font-extrabold text-[11px] uppercase text-amber-800 dark:text-amber-300 mb-1">
                      Teleprompter sugerido
                    </div>
                    {phase.teleprompter}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: CALENDARIO 1-9 ENERO (2 FASES) */}
      {activeTab === 'calendario' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-0.5">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <CalendarDays className="w-4 h-4 text-amber-600" />
                <span>Despliegue en 2 Fases (1–6 Ene) + 3 Intensivos (7–9 Ene)</span>
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                <strong>Días 1–3:</strong> Solo individuales ($29 en vivo / $39 regular) ·{' '}
                <strong>Días 4–6:</strong> Estreno del Combo Trilogía ($79 USD / S/ 250).{' '}
                <strong>Haz clic en cualquier transmisión para abrir su desglose minuto a minuto (50–55 min).</strong>
              </p>
            </div>
            <div className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-xs font-extrabold text-emerald-800 dark:text-emerald-300 font-mono">
              Progreso: {doneChecklistCount} / {totalChecklistCount} bloques
            </div>
          </div>

          <div className="space-y-3">
            {LAUNCH_CALENDAR.map((day) => {
              const phaseStyle =
                day.phase === 'fase1'
                  ? 'bg-sky-100 dark:bg-sky-500/15 text-sky-800 dark:text-sky-300 border-sky-200 dark:border-sky-800'
                  : day.phase === 'fase2'
                    ? 'bg-amber-100 dark:bg-amber-500/15 text-amber-900 dark:text-amber-300 border-amber-300 dark:border-amber-700'
                    : 'bg-rose-100 dark:bg-rose-500/15 text-rose-800 dark:text-rose-300 border-rose-300 dark:border-rose-700';

              const slots = [
                { key: `${day.date}-l1`, label: 'Live 1 · 10:00 AM', text: day.live1 },
                {
                  key: `${day.date}-l2`,
                  label: day.phase === 'intensivo' ? 'INTENSIVO 15:00–19:00' : 'Live 2 · 4:00 PM',
                  text: day.live2,
                },
                { key: `${day.date}-l3`, label: 'Live 3 · 8:30 PM', text: day.live3 },
              ];

              return (
                <div
                  key={day.date}
                  className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 space-y-3 shadow-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">{day.date}</span>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${phaseStyle}`}>
                        {day.phaseLabel}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                      {day.commercialFocus}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {slots.map((s) => {
                      const done = Boolean(completedLives[s.key]);
                      const hasBreakdown = Boolean(LIVE_BREAKDOWNS[s.key]);
                      const intensiveTarget: IntensiveSyllabus['id'] | null =
                        day.phase === 'intensivo' && s.key.endsWith('-l2')
                          ? day.date === 'Jue 7 Ene'
                            ? 'taller1'
                            : day.date === 'Vie 8 Ene'
                              ? 'taller2'
                              : 'taller3'
                          : null;

                      const handleOpenSlot = () => {
                        if (hasBreakdown) {
                          setActiveLiveKey(s.key);
                        } else if (intensiveTarget) {
                          setActiveSyllabus(intensiveTarget);
                          setActiveTab('silabo');
                        }
                      };

                      return (
                        <div
                          key={s.key}
                          onClick={handleOpenSlot}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleOpenSlot();
                            }
                          }}
                          className={`group text-left rounded-xl border p-3.5 flex flex-col justify-between gap-2.5 transition-all cursor-pointer ${
                            done
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/25 border-emerald-400 dark:border-emerald-700'
                              : intensiveTarget
                                ? 'bg-amber-50/70 dark:bg-amber-950/20 border-amber-300 dark:border-amber-600/50 hover:border-amber-500 shadow-xs'
                                : 'bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 hover:border-amber-500 hover:bg-white dark:hover:bg-zinc-900'
                          }`}
                        >
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11px] font-extrabold text-zinc-700 dark:text-zinc-300">
                                {s.label}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleCompleted(s.key);
                                }}
                                title={done ? 'Desmarcar' : 'Marcar como realizado'}
                                className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                                  done
                                    ? 'bg-emerald-600 border-emerald-600 text-white'
                                    : 'border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-emerald-500'
                                }`}
                              >
                                {done && <Check className="w-3 h-3" />}
                              </button>
                            </div>
                            <p
                              className={`text-xs leading-snug ${
                                done ? 'line-through text-zinc-500' : 'text-zinc-800 dark:text-zinc-200'
                              }`}
                            >
                              {s.text}
                            </p>
                          </div>

                          <div className="pt-2 border-t border-zinc-200/70 dark:border-zinc-800/80 flex items-center justify-between text-[11px] font-extrabold">
                            {hasBreakdown ? (
                              <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-400 group-hover:underline">
                                <PlayCircle className="w-3.5 h-3.5" />
                                <span>Abrir clase minuto a minuto</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-rose-700 dark:text-rose-400 group-hover:underline">
                                <BookOpen className="w-3.5 h-3.5" />
                                <span>Abrir sílabo del intensivo</span>
                              </span>
                            )}
                            <span className="font-mono text-[10px] text-zinc-400">
                              {hasBreakdown ? '50–55m' : '4h'}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 4: SÍLABO DE LOS 3 INTENSIVOS */}
      {activeTab === 'silabo' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {INTENSIVE_SYLLABI.map((s) => {
              const active = activeSyllabus === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveSyllabus(s.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-extrabold border transition-all cursor-pointer ${
                    active
                      ? SYLLABUS_ACCENT[s.accent]
                      : 'bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                  }`}
                >
                  {s.badge}
                </button>
              );
            })}
          </div>

          <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 sm:p-6 space-y-5 shadow-xs">
            <div className="space-y-2">
              <div className="text-xs font-extrabold uppercase text-amber-700 dark:text-amber-400">
                {currentSyllabus.day}
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-zinc-900 dark:text-zinc-50">
                {currentSyllabus.title}
              </h3>
              <div className="rounded-xl bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-300 dark:border-emerald-800 p-3.5 text-xs text-emerald-950 dark:text-emerald-200">
                <strong>🎯 Entregable concreto terminado a las 6:00 PM:</strong> {currentSyllabus.deliverable}
              </div>
            </div>

            <div className="space-y-2.5">
              {currentSyllabus.blocks.map((block) => (
                <div key={block.time} className={`rounded-xl border p-3.5 ${BLOCK_STYLES[block.type]}`}>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[11px] font-mono font-extrabold px-2 py-0.5 rounded-md ${BLOCK_BADGE[block.type]}`}>
                      {block.time}
                    </span>
                    <span className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100">
                      {block.title}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-zinc-300 mt-1.5 leading-relaxed">{block.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 5: MENTORÍA GRUPAL & SKOOL */}
      {activeTab === 'mentoria' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {MENTORSHIP_TIERS.map((tier) => (
              <div
                key={tier.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  tier.recommended
                    ? 'border-amber-500 ring-1 ring-amber-500/30 bg-amber-50/40 dark:bg-amber-950/15'
                    : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-zinc-900 dark:text-zinc-50">{tier.name}</span>
                    {tier.recommended && (
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-amber-500 text-zinc-950">
                        Recomendado
                      </span>
                    )}
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-extrabold font-mono text-emerald-700 dark:text-emerald-400">
                      {tier.usd}
                    </span>
                    <span className="text-xs font-mono font-bold text-zinc-500">/ {tier.pen} (Perú)</span>
                  </div>
                  <ul className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300">
                    {tier.includes.map((inc, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-3 border-t border-zinc-200 dark:border-zinc-800 text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                  100% de lo pagado en talleres se descuenta + bono por reservar en vivo
                </div>
              </div>
            ))}
          </div>

          <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-emerald-200 dark:border-emerald-900/50 bg-white dark:bg-zinc-900 p-5 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-extrabold flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>Guión de Cierre (6:30 PM – 7:00 PM)</span>
                </h3>
                <button
                  type="button"
                  onClick={() =>
                    copyText(
                      'mentoria-pitch',
                      'A las 6:00 PM ya saliste con tu proyecto terminado y resolvimos tus dudas en vivo. Ahora, para quienes quieran profundizar durante un mes completo en mi Mentoría Grupal, por haber estado en este taller tienen un descuento exclusivo: les reconozco el 100% de lo que pagaron hoy más un bono especial si me escriben ahora mismo al WhatsApp +51 940 713 709 o yapean su reserva en este momento.'
                    )
                  }
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-bold cursor-pointer hover:border-emerald-500"
                >
                  {copiedId === 'mentoria-pitch' ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedId === 'mentoria-pitch' ? 'Copiado' : 'Copiar guión'}</span>
                </button>
              </div>
              <p className="text-xs italic text-zinc-700 dark:text-zinc-300 bg-emerald-50/70 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-900/50 rounded-xl p-3.5 leading-relaxed">
                «A las 6:00 PM ya saliste con tu proyecto terminado y resolvimos tus dudas en vivo. Ahora, para quienes quieran profundizar durante un mes completo en mi <strong>Mentoría Grupal</strong>, por haber estado en este taller tienen un <strong>descuento exclusivo</strong>: les reconozco el 100% de lo que pagaron hoy más un bono especial si me escriben ahora mismo al WhatsApp <strong>{LAUNCH_META.whatsappNumber}</strong> o yapean su reserva en este momento.»
              </p>
              <div className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1">
                <div>• <strong>Cupos reales:</strong> máximo 10 grupales y 3 VIP para enero.</div>
                <div>• <strong>Facilidad de pago:</strong> 2 cuotas (50% al reservar hoy, 50% semana 2).</div>
              </div>
            </div>

            <div className="rounded-2xl border border-violet-200 dark:border-violet-900/50 bg-white dark:bg-zinc-900 p-5 space-y-3">
              <h3 className="text-base font-extrabold flex items-center gap-2">
                <Users className="w-4 h-4 text-violet-600" />
                <span>Cosecha Estratégica para Inaugurar Skool (Febrero 2027)</span>
              </h3>
              <ul className="space-y-2 text-xs text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <li>
                  <strong>1. Hoy Skool está vacío — y es una ventaja:</strong> grabas los 3 intensivos con docentes reales y preguntas reales.
                </li>
                <li>
                  <strong>2. El 16 de enero vence el acceso de 7 días:</strong> cierras el enlace temporal de las grabaciones de los talleres.
                </li>
                <li>
                  <strong>3. Publicas 9 módulos editados impecables:</strong> los 3 mejores bloques de cada intensivo + casos de éxito de la Mentoría pasan a ser el aula base de tu suscripción mensual en <strong>Skool</strong>.
                </li>
              </ul>
            </div>
          </section>
        </div>
      )}

      {/* TAB 6: BANCO DE 10 OBJECIONES EN VIVO */}
      {activeTab === 'objeciones' && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-col md:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={objectionSearch}
                onChange={(e) => setObjectionSearch(e.target.value)}
                placeholder="Buscar objeción rápida del chat (ej. yape, programar, grabación, certificado, combo)..."
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  ['all', 'Todas (10)'],
                  ['precio', 'Precio / Pago'],
                  ['tecnico', 'Técnicas'],
                  ['horario', 'Horario / Grabación'],
                  ['confianza', 'Confianza / Valor'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setObjectionFilter(id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                    objectionFilter === id
                      ? 'bg-zinc-900 dark:bg-amber-500 text-white dark:text-zinc-950 border-zinc-900 dark:border-amber-500'
                      : 'bg-zinc-50 dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredObjections.map((obj) => (
              <article
                key={obj.id}
                className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4 flex flex-col justify-between gap-3 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-extrabold text-rose-700 dark:text-rose-400">
                      #{obj.id} · {obj.question}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-xl p-3">
                    «{obj.answer}»
                  </p>
                </div>

                <div className="flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() => copyText(`obj-${obj.id}`, obj.answer)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-[11px] font-bold hover:opacity-90 cursor-pointer"
                  >
                    {copiedId === `obj-${obj.id}` ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedId === `obj-${obj.id}` ? 'Respuesta copiada' : 'Copiar para el chat'}</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
      {/* Full-Screen Minute-by-Minute Live Breakdown Viewer */}
      <LiveBreakdownModal
        item={activeLiveItem}
        isDone={activeLiveKey ? Boolean(completedLives[activeLiveKey]) : false}
        onToggleDone={() => {
          if (activeLiveKey) toggleCompleted(activeLiveKey);
        }}
        onPrev={handlePrevLive}
        onNext={handleNextLive}
        onClose={() => setActiveLiveKey(null)}
      />
    </div>
  );
}
